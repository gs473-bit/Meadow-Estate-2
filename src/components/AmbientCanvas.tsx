import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useLenis } from 'lenis/react';

export function AmbientCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!mountRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera Setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 50;

    // Renderer Setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // Particles Setup
    const particleCount = 60;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const phases = new Float32Array(particleCount); // For sine wave offset
    const speeds = new Float32Array(particleCount);
    
    const colorGold = new THREE.Color('#C9A84C');
    const colorSage = new THREE.Color('#8FAF7E');

    for (let i = 0; i < particleCount; i++) {
       // Random positions in a wide area
       positions[i * 3] = (Math.random() - 0.5) * 200; // x
       positions[i * 3 + 1] = (Math.random() - 0.5) * 100; // y
       positions[i * 3 + 2] = (Math.random() - 0.5) * 50; // z
       
       // Colors: randomly gold or sage
       const isGold = Math.random() > 0.5;
       const c = isGold ? colorGold : colorSage;
       colors[i * 3] = c.r;
       colors[i * 3 + 1] = c.g;
       colors[i * 3 + 2] = c.b;

       phases[i] = Math.random() * Math.PI * 2;
       speeds[i] = 0.05 + Math.random() * 0.05;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    // Better material: soft circular particles
    const canvas = document.createElement('canvas');
    canvas.width = 32; canvas.height = 32;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
    const map = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      map: map,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Mouse Tracking
    const mouse = new THREE.Vector2();
    let targetMouse = new THREE.Vector2();
    const windowHalf = new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2);

    const onPointerMove = (event: PointerEvent) => {
       // WebGL coordinates: -1 to 1 based on screen
       targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
       targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
       
       // Actual pixel coordinates for distance checks later
       mouse.x = event.clientX - windowHalf.x;
       mouse.y = -(event.clientY - windowHalf.y);
    };

    window.addEventListener('pointermove', onPointerMove);

    // Resize Handler
    const onWindowResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      windowHalf.set(window.innerWidth / 2, window.innerHeight / 2);
    };
    window.addEventListener('resize', onWindowResize);

    // Scroll Integration
    let scrollVelocityY = 0;
    let lastScrollY = window.scrollY;

    const onScroll = () => {
       const dy = window.scrollY - lastScrollY;
       scrollVelocityY = dy * 0.1; // adjust multiplier as needed
       lastScrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll);

    // Animation Loop
    let time = 0;
    let animationFrameId: number;
    
    const animate = () => {
      time += 0.01;
      
      // Decay scroll velocity
      scrollVelocityY *= 0.95;

      const posAttribute = geometry.attributes.position;
      const positionsArray = posAttribute.array;

      for (let i = 0; i < particleCount; i++) {
        let x = positionsArray[i * 3];
        let y = positionsArray[i * 3 + 1];
        let z = positionsArray[i * 3 + 2];
        
        // Upward drift
        y += speeds[i];
        
        // Scroll influence
        y += scrollVelocityY * 0.1;

        // Reset if too high
        if (y > 60) {
            y = -60;
            x = (Math.random() - 0.5) * 200;
        }

        // Horizontal sine wave motion
        x += Math.sin(time * 2 + phases[i]) * 0.05;

        // Mouse proximity pull (approximate screen to world space mapping)
        // Camera is at z=50, FOV 75. 
        // We can do a simple distance check in projected space
        const pVector = new THREE.Vector3(x, y, z);
        pVector.project(camera); // maps to -1 to 1

        const dx = pVector.x - targetMouse.x;
        const dy = pVector.y - targetMouse.y;
        const distSq = dx*dx + dy*dy;

        // If close to cursor (roughly ~120px equivalent radius in normalize coords is maybe checking distSq < 0.05)
        if (distSq < 0.05) {
            // Pull factor
            x -= dx * 0.5;
            y -= dy * 0.5;
        }

        positionsArray[i * 3] = x;
        positionsArray[i * 3 + 1] = y;
        positionsArray[i * 3 + 2] = z;
      }
      
      posAttribute.needsUpdate = true;
      
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', onWindowResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationFrameId);
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none z-[-1]" />;
}
