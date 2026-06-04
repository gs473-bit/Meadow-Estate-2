import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const LeafSVG = () => (
  <svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2 C14 2, 26 8, 26 20 C26 28, 20 34, 14 34 C8 34, 2 28, 2 20 C2 8, 14 2, 14 2Z" 
          className="leaf-fill"
          fill="#C9A84C" 
          fillOpacity="0.9"
          stroke="#F5EDD9" 
          strokeWidth="0.8"/>
    <path d="M14 34 C14 34, 14 18, 14 4" 
          stroke="#F5EDD9" 
          strokeWidth="0.8" 
          strokeLinecap="round"
          opacity="0.7"/>
    <path d="M14 14 C14 14, 8 12, 5 10" stroke="#F5EDD9" strokeWidth="0.5" strokeLinecap="round" opacity="0.5"/>
    <path d="M14 19 C14 19, 7 17, 4 15" stroke="#F5EDD9" strokeWidth="0.5" strokeLinecap="round" opacity="0.5"/>
    <path d="M14 24 C14 24, 8 23, 5 22" stroke="#F5EDD9" strokeWidth="0.5" strokeLinecap="round" opacity="0.5"/>
    <path d="M14 14 C14 14, 20 12, 23 10" stroke="#F5EDD9" strokeWidth="0.5" strokeLinecap="round" opacity="0.5"/>
    <path d="M14 19 C14 19, 21 17, 24 15" stroke="#F5EDD9" strokeWidth="0.5" strokeLinecap="round" opacity="0.5"/>
    <path d="M14 24 C14 24, 20 23, 23 22" stroke="#F5EDD9" strokeWidth="0.5" strokeLinecap="round" opacity="0.5"/>
    <circle cx="14" cy="4" r="1.5" fill="#F5EDD9" opacity="0.6"/>
  </svg>
);

const isTouchDevice = () => window.matchMedia('(hover: none) and (pointer: coarse)').matches;

export default function LeafCursor() {
  const leafRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const isTouch = useRef(isTouchDevice());
  const rotateAnimRef = useRef<gsap.core.Tween | null>(null);
  const pulseAnimRef = useRef<gsap.core.Tween | null>(null);
  const idleAnimRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (isTouch.current) {
      document.body.style.setProperty('cursor', 'auto', 'important');
      
      const handleTouch = (e: TouchEvent) => {
        const touch = e.touches[0] || e.changedTouches[0];
        if (!touch) return;
        const ripple = document.createElement('div');
        ripple.innerHTML = `
          <svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2 C14 2, 26 8, 26 20 C26 28, 20 34, 14 34 C8 34, 2 28, 2 20 C2 8, 14 2, 14 2Z" 
                  fill="#C9A84C" stroke="#F5EDD9" stroke-width="0.8"/>
          </svg>
        `;
        Object.assign(ripple.style, {
          position: 'fixed',
          top: `${touch.clientY - 18}px`,
          left: `${touch.clientX - 14}px`,
          pointerEvents: 'none',
          zIndex: '999999',
          transformOrigin: 'center center',
        });
        document.body.appendChild(ripple);
        
        gsap.fromTo(ripple, 
          { scale: 0.5, opacity: 1 }, 
          { scale: 1.5, opacity: 0, duration: 0.6, ease: "power2.out", onComplete: () => ripple.remove() }
        );
      };
      
      window.addEventListener('touchstart', handleTouch, { passive: true });
      return () => window.removeEventListener('touchstart', handleTouch);
    }

    // Inject cursor:none
    const style = document.createElement('style');
    style.innerHTML = `* { cursor: none !important; }`;
    document.head.appendChild(style);

    let leafX = window.innerWidth / 2;
    let leafY = window.innerHeight / 2;
    let auraX = leafX - 24;
    let auraY = leafY - 24;
    let targetX = leafX - 24;
    let targetY = leafY - 24;
    let isIdle = false;
    let idleTimer: ReturnType<typeof setTimeout>;

    const renderAura = () => {
      auraX += (targetX - auraX) * 0.08;
      auraY += (targetY - auraY) * 0.08;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate(${auraX}px, ${auraY}px)`;
      }
      requestAnimationFrame(renderAura);
    };
    renderAura();

    const resetIdle = () => {
      clearTimeout(idleTimer);
      if (isIdle) {
        isIdle = false;
        if (idleAnimRef.current) idleAnimRef.current.kill();
        if (leafRef.current) gsap.to(leafRef.current, { y: 0, rotation: gsap.getProperty(leafRef.current, 'rotation') as number, duration: 0.3 });
      }
      idleTimer = setTimeout(() => {
        isIdle = true;
        if (leafRef.current) {
          idleAnimRef.current = gsap.to(leafRef.current, {
            y: "+=6",
            rotation: "+=8",
            duration: 2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1
          });
        }
      }, 4000);
    };
    resetIdle();

    const handleMouseMove = (e: MouseEvent) => {
      resetIdle();
      leafX = e.clientX;
      leafY = e.clientY;
      targetX = leafX - 24;
      targetY = leafY - 24;

      if (leafRef.current) {
        leafRef.current.style.transform = `translate(${leafX - 14}px, ${leafY - 2}px)`;
        // Ensure opacity is 1 if it faded out
        if (leafRef.current.style.opacity === '0') {
          gsap.to([leafRef.current, auraRef.current], { opacity: 1, duration: 0.3 });
        }
      }

      // Context aware
      const target = e.target as HTMLElement;
      let hoveredElement = target.closest('a, button, img, video') as HTMLElement;
      
      const leafFill = leafRef.current?.querySelector('.leaf-fill') as SVGElement;

      // Kill previous continuous animations
      if (rotateAnimRef.current) { rotateAnimRef.current.kill(); rotateAnimRef.current = null; }
      if (pulseAnimRef.current) { pulseAnimRef.current.kill(); pulseAnimRef.current = null; }

      if (hoveredElement && textRef.current && leafRef.current && auraRef.current && leafFill) {
        const tag = hoveredElement.tagName.toLowerCase();
        
        if (tag === 'button' || target.closest('.cta')) {
          gsap.to(leafRef.current, { scale: 1.4, rotation: -15, duration: 0.3, ease: "back.out(2)" });
          gsap.to(leafFill, { fill: '#F5EDD9', duration: 0.3 });
          gsap.to(auraRef.current, { width: 80, height: 80, x: -16, y: -16, opacity: 1, duration: 0.3 }); // adjust offset for size? center changes!
          // target offset should be updated but simplest is just size it
          textRef.current.textContent = '';
          textRef.current.style.opacity = '0';
        } else if (tag === 'img') {
          gsap.to(leafRef.current, { scale: 1, duration: 0.3 });
          gsap.to(leafFill, { fill: '#C9A84C', duration: 0.3 });
          gsap.to(auraRef.current, { width: 96, height: 96, opacity: 0.8, duration: 0.3 });
          rotateAnimRef.current = gsap.to(leafRef.current, { rotation: "+=360", duration: 3, repeat: -1, ease: 'none' });
          textRef.current.textContent = 'EXPLORE';
          textRef.current.style.opacity = '1';
        } else if (tag === 'a') {
          gsap.to(leafRef.current, { scale: 0.7, rotation: 90, duration: 0.2 });
          gsap.to(leafFill, { fill: '#C9A84C', duration: 0.3 });
          gsap.to(auraRef.current, { width: 48, height: 48, opacity: 1, duration: 0.2 });
          textRef.current.textContent = '';
          textRef.current.style.opacity = '0';
        } else if (tag === 'video') {
          gsap.to(leafRef.current, { rotation: 0, duration: 0.3 });
          gsap.to(leafFill, { fill: '#C9A84C', duration: 0.3 });
          gsap.to(auraRef.current, { width: 64, height: 64, opacity: 0.8, duration: 0.3 });
          pulseAnimRef.current = gsap.to(leafRef.current, { scale: 1.2, duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          textRef.current.textContent = 'WATCH';
          textRef.current.style.opacity = '1';
        }
      } else if (leafRef.current && leafFill && auraRef.current && textRef.current) {
        // Reset to normal
        gsap.to(leafRef.current, { scale: 1, rotation: 0, duration: 0.3 });
        gsap.to(leafFill, { fill: '#C9A84C', duration: 0.3 });
        gsap.to(auraRef.current, { width: 48, height: 48, opacity: 1, duration: 0.3 });
        textRef.current.textContent = '';
        textRef.current.style.opacity = '0';
      }
    };

    const handleMouseLeave = () => {
      if (leafRef.current) leafRef.current.style.opacity = '0';
      if (auraRef.current) auraRef.current.style.opacity = '0';
    };

    const handleClick = () => {
      if (leafRef.current) {
        gsap.fromTo(leafRef.current, 
          { scaleX: 0.7, scaleY: 1.3 },
          { scaleX: 1, scaleY: 1, duration: 0.15, ease: "power2.out", clearProps: "scaleX,scaleY" }
        );
      }
      if (auraRef.current) {
        const ripple = document.createElement('div');
        Object.assign(ripple.style, {
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          border: '1px solid #C9A84C',
          pointerEvents: 'none'
        });
        auraRef.current.appendChild(ripple);
        gsap.to(ripple, { scale: 2, opacity: 0, duration: 0.6, ease: "power2.out", onComplete: () => ripple.remove() });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    return () => {
      style.remove();
      clearTimeout(idleTimer);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  if (isTouch.current) return null;

  return (
    <>
      <div
        ref={auraRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '48px', height: '48px',
          background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)',
          border: '1px solid rgba(201,168,76,0.3)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: 'translate(-100px, -100px)' // hidden initially
        }}
        className="flex items-center justify-center transform-origin-center will-change-transform"
      />
      <div
        ref={leafRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          pointerEvents: 'none',
          zIndex: 99999,
          transformOrigin: 'top center',
          willChange: 'transform'
        }}
        className="flex flex-col items-center fill-mode-forwards"
      >
        <LeafSVG />
        <span
          ref={textRef}
          style={{ fontFamily: '"Cormorant Garamond", serif', opacity: 0, transition: 'opacity 0.2s' }}
          className="text-[10px] text-cream mt-2 tracking-widest absolute top-full"
        ></span>
      </div>
    </>
  );
}
