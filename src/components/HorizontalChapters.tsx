import React, { useRef, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';
import { Image } from './Image';
import { IMAGES } from '../lib/constants';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const LeafParticles = ({ active }: { active: boolean }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 150;
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    return new Array(count).fill(0).map(() => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        -5 + Math.random() * 2, // start near bottom
        (Math.random() - 0.5) * 2
      ),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.15,
        (Math.random() * 0.2) + 0.1, // moving up
        (Math.random() - 0.5) * 0.15
      ),
      rotation: new THREE.Vector3(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      ),
      rotVelocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.2
      ),
      scale: Math.random() * 0.5 + 0.5
    }));
  }, [count]);

  useFrame(() => {
    if (!meshRef.current) return;
    
    let isMoving = false;
    particles.forEach((p, i) => {
      if (active) {
        p.position.add(p.velocity);
        p.velocity.y -= 0.002; // gravity
        p.rotation.add(p.rotVelocity);
        
        // respawn at bottom if fallen
        if (p.position.y < -6) {
          p.position.set((Math.random() - 0.5) * 2, -5, (Math.random() - 0.5) * 2);
          p.velocity.set((Math.random() - 0.5) * 0.15, (Math.random() * 0.2) + 0.1, (Math.random() - 0.5) * 0.15);
        }
        isMoving = true;
      } else {
         // fade out / fall down quickly if not active
         if (p.position.y > -6) {
            p.position.y -= 0.2;
            p.rotation.add(p.rotVelocity);
            isMoving = true;
         }
      }
      
      dummy.position.copy(p.position);
      dummy.rotation.set(p.rotation.x, p.rotation.y, p.rotation.z);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    if (isMoving) {
        meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  // A simple diamond/leaf shape
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.2);
    s.quadraticCurveTo(0.1, 0.1, 0.1, 0);
    s.quadraticCurveTo(0.1, -0.1, 0, -0.2);
    s.quadraticCurveTo(-0.1, -0.1, -0.1, 0);
    s.quadraticCurveTo(-0.1, 0.1, 0, 0.2);
    return s;
  }, []);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <shapeGeometry args={[shape]} />
      <meshBasicMaterial color="#8FAF7E" side={THREE.DoubleSide} transparent opacity={0.6} />
    </instancedMesh>
  );
}

function ConfettiCanvas({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <LeafParticles active={isHovered} />
      </Canvas>
    </div>
  );
}

export function HorizontalChapters() {
  const sectionsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const chapters = [
    { id: '01', title: 'The Land' },
    { id: '02', title: 'The Water' },
    { id: '03', title: 'The Table' },
    { id: '04', title: 'The Escape' }
  ];

  useGSAP(() => {
    if (!sectionsRef.current || !containerRef.current) return;
    
    let sections = gsap.utils.toArray<HTMLElement>('.h-chapter');
    
    // Main horizontal scroll timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: true,
        snap: 1 / (sections.length - 1),
        end: () => `+=${containerRef.current!.offsetWidth * 2}`, // slow scrub
        onUpdate: (self) => {
           // Calculate active chapter (0 to 3)
           const index = Math.min(3, Math.floor(self.progress * sections.length));
           if (index !== activeChapter) {
               setActiveChapter(index);
           }
           
           // Update progress lines
           const segmentProgress = (self.progress * sections.length) % 1;
           const actualIndex = Math.min(3, Math.floor(self.progress * sections.length));

           for (let i = 0; i < 4; i++) {
               const el = document.getElementById(`progress-fill-${i}`);
               if (el) {
                   if (i < actualIndex) el.style.height = '100%';
                   else if (i === actualIndex) el.style.height = `${segmentProgress * 100}%`;
                   else el.style.height = '0%';
                   
                   // Edge case for end of scroll
                   if (self.progress > 0.99) {
                       el.style.height = '100%';
                   }
               }
           }
        }
      }
    });

    tl.to(sectionsRef.current, {
      xPercent: -100 * (sections.length - 1) / sections.length,
      ease: 'none'
    }, 0);
    
    // Chapter 1 Entry: zoom image
    gsap.fromTo('.ch1-bg', 
      { scale: 1.2 }, 
      { scale: 1, ease: 'none', scrollTrigger: {
         trigger: containerRef.current,
         start: 'top top',
         end: () => `+=${containerRef.current!.offsetWidth * 0.5}`,
         scrub: true
      }}
    );

    // Chapter 2 Entry: content slides in from bottom
    tl.fromTo('.ch2-content', 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, ease: 'power2.out', duration: 0.5 / (sections.length - 1) },
      (1 / (sections.length - 1)) - (0.2 / (sections.length - 1))
    );

    // Chapter 3: dish icons appearing
    const dishes = gsap.utils.toArray<HTMLElement>('.ch3-dish');
    dishes.forEach((dish, index) => {
        tl.fromTo(dish,
           { scale: 0, opacity: 0, rotation: -90 },
           { scale: 1, opacity: 1, rotation: 0, ease: 'back.out(1.7)', duration: 0.1 / (sections.length - 1) },
           (2 / (sections.length - 1)) - (0.3 / (sections.length - 1)) + (index * 0.05)
        );
    });

  }, { scope: containerRef });

  return (
    <section data-section="Vistas" ref={containerRef} className="h-screen w-full bg-black overflow-hidden relative text-cream">
      
      {/* Chapter Progress Indicator */}
      <div className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 z-50 flex items-center gap-4 pointer-events-none">
          {/* Label */}
          <div 
            className="text-gold font-sans text-xs tracking-widest uppercase opacity-80 whitespace-nowrap hidden md:block rotate-180"
            style={{ writingMode: 'vertical-rl' }}
          >
              {chapters[activeChapter]?.id} — {chapters[activeChapter]?.title}
          </div>
          {/* 4 Lines */}
          <div className="flex gap-2 h-[100px] md:h-[150px]">
             {chapters.map((_, index) => (
                <div key={index} className="w-[2px] h-full bg-cream/20 relative overflow-hidden">
                   <div 
                      className="absolute top-0 left-0 w-full bg-gold max-h-full transition-all duration-75" 
                      id={`progress-fill-${index}`}
                   ></div>
                </div>
             ))}
          </div>
      </div>

      <div ref={sectionsRef} className="h-full w-[400%] flex relative">
        
        {/* CHAPTER 1 */}
        <div className="h-chapter w-[25%] h-full relative flex-shrink-0 flex items-center bg-soil overflow-hidden">
           <div className="absolute inset-0 z-0">
             <Image src={IMAGES.junglePool} alt="Jungle" className="ch1-bg opacity-50 mix-blend-luminosity" />
           </div>
           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent pointer-events-none z-0" />
           
           <div className="absolute top-12 left-6 md:top-24 md:left-24 text-gold font-serif text-[20vw] leading-none opacity-20 pointer-events-none z-0">
             01
           </div>
           
           <div className="relative z-10 px-6 md:px-24 w-full flex flex-col md:flex-row items-center justify-between">
              <div className="max-w-xl">
                 <h2 className="text-5xl md:text-8xl font-serif text-cream drop-shadow-xl mb-8 leading-tight">Born from<br/>Forty Acres</h2>
                 <p className="font-sans text-sm md:text-lg text-cream/90 drop-shadow-lg leading-relaxed font-light">
                   Rooted in the lush hills of Kerala, the estate embraces the wild contours of the land. Our architecture steps gently around ancient palms and spice groves, honoring what came before.
                 </p>
              </div>

              {/* Decorative Wheat SVG */}
              <div className="hidden md:block w-32 h-[500px] opacity-40">
                  <svg viewBox="0 0 100 400" className="w-full h-full stroke-gold drop-shadow-lg" fill="none">
                      <path d="M50 400 Q40 200 60 0" strokeWidth="1" />
                      <path d="M50 350 Q30 320 50 300" strokeWidth="1" />
                      <path d="M52 300 Q70 270 55 250" strokeWidth="1" />
                      <path d="M55 230 Q35 200 58 180" strokeWidth="1" />
                      <path d="M58 150 Q80 120 60 100" strokeWidth="1" />
                  </svg>
              </div>
           </div>
        </div>

        {/* CHAPTER 2 */}
        <div className="h-chapter w-[25%] h-full relative flex-shrink-0 flex items-center bg-[#1a2c3a] overflow-hidden">
           <div className="wipe-layer absolute inset-0 w-full h-full pointer-events-none z-0">
             <Image src={IMAGES.coralPool} alt="Cliff Pool" className="opacity-50" />
             <div className="absolute inset-0 bg-black/50 pointer-events-none z-0" />
           </div>

           <div className="absolute top-12 left-6 md:top-24 md:left-24 text-gold/30 font-serif text-[20vw] leading-none pointer-events-none z-0 mix-blend-overlay">
             02
           </div>

           <div className="ch2-content relative z-10 px-8 md:px-24 w-full flex justify-center">
              <div className="max-w-xl text-center">
                 <h2 className="text-4xl md:text-7xl font-serif text-cream drop-shadow-xl mb-8 leading-tight">Where Earth<br/>Meets Sky</h2>
                 <p className="font-sans tracking-[0.3em] text-xs md:text-sm text-gold drop-shadow-md uppercase mb-8">
                   Infinity Edge | Coral Below | Sky Above
                 </p>
                 <p className="font-sans text-sm md:text-base text-cream/90 drop-shadow-lg leading-relaxed font-light">
                   Suspended above the Arabian Sea, our iconic cliff-top pool merges with the horizon. Float in pure tranquility as the ocean breeze carries the scent of salt and blooming jasmine.
                 </p>
              </div>
           </div>
        </div>

        {/* CHAPTER 3 */}
        <div className="h-chapter w-[25%] h-full relative flex-shrink-0 flex items-center bg-soil overflow-hidden">
           <div className="wipe-layer absolute inset-0 w-full h-full pointer-events-none z-0">
              <Image src={IMAGES.dining} alt="Dining" className="opacity-30 grayscale sepia mix-blend-overlay" />
              <div className="absolute inset-0 bg-black/50 pointer-events-none z-0" />
           </div>

           <div className="absolute top-12 left-6 md:top-24 md:left-24 text-gold/20 font-serif text-[20vw] leading-none pointer-events-none z-0">
             03
           </div>

           <div className="relative z-10 px-6 md:px-24 w-full text-center">
              <h2 className="text-5xl md:text-8xl font-serif text-cream drop-shadow-xl mb-16">Grown Here.<br/>Cooked Here.</h2>
              <div className="flex justify-center gap-8 md:gap-16">
                 {[1,2,3].map((item) => (
                    <div key={item} className="ch3-dish w-24 h-24 md:w-32 md:h-32 rounded-full border border-gold/30 border-dashed flex items-center justify-center p-2 bg-black/20 backdrop-blur-sm">
                       <div className="w-full h-full bg-cream/10 rounded-full flex items-center justify-center">
                          <svg width="40%" height="40%" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gold" strokeWidth="1">
                             <circle cx="12" cy="12" r="10"></circle>
                             <path d="M12 2a10 10 0 0 1 10 10"></path>
                          </svg>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* CHAPTER 4 */}
        <div className="h-chapter w-[25%] h-full relative flex-shrink-0 flex items-center justify-center bg-[#0d1210] overflow-hidden group">
           <div className="wipe-layer absolute inset-0 w-full h-full pointer-events-none z-0">
              {/* Dark subtle gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80" />
           </div>

           <div className="absolute top-12 left-6 md:top-24 md:left-24 text-gold/10 font-serif text-[20vw] leading-none pointer-events-none z-0">
             04
           </div>

           <ConfettiCanvas isHovered={isHovered} />

           <div className="relative z-10 text-center flex flex-col items-center">
              <h2 className="text-5xl md:text-[8vw] font-serif text-cream drop-shadow-2xl mb-12 leading-none whitespace-nowrap">Your Story Begins Here</h2>
              <div 
                className="flex flex-col md:flex-row gap-6 relative"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                 <button className="px-12 py-4 border border-cream text-cream font-sans tracking-widest text-xs uppercase cursor-none hover:bg-cream hover:text-black transition-colors duration-500 backface-hidden">
                    Explore Rooms
                 </button>
                 <button className="px-12 py-4 bg-gold text-[#0d1210] font-sans tracking-widest text-xs uppercase cursor-none hover:bg-white transition-colors duration-500 backface-hidden">
                    Book Your Stay
                 </button>
              </div>
           </div>
        </div>
        
      </div>
    </section>
  );
}
