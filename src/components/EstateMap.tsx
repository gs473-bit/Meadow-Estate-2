import React, { useState, useRef } from "react";
import { gsap } from "gsap";
import { X as CloseIcon } from "lucide-react";
import { IMAGES, getImageUrl as getConstImage } from "../lib/constants";
import { Image } from "./Image";

interface Hotspot {
  id: string;
  x: number;
  y: number;
  label: string;
  color: string;
}

const HOTSPOTS: Hotspot[] = [
  { id: 'pool', x: 35, y: 45, label: 'THE POOL', color: '#1E3A8A' },
  { id: 'villas', x: 65, y: 35, label: 'THE VILLAS', color: '#4A5C3A' },
  { id: 'farm', x: 75, y: 65, label: 'THE FARM', color: '#4A5C3A' },
  { id: 'dining', x: 50, y: 60, label: 'THE DINING HALL', color: '#F5EDD9' },
  { id: 'spa', x: 25, y: 75, label: 'THE SPA', color: '#8FAF7E' }
];

export function EstateMap() {
  const [activeZone, setActiveZone] = useState<string | null>(null);
  
  const poolWarpRef = useRef<HTMLDivElement>(null);
  const villaDoorContainerRef = useRef<HTMLDivElement>(null);
  const villaDoorRef = useRef<HTMLDivElement>(null);
  const farmGrowthRef = useRef<HTMLDivElement>(null);
  const diningPlateRef = useRef<HTMLDivElement>(null);
  const diningBgRef = useRef<HTMLImageElement>(null);
  const spaRipplesRef = useRef<HTMLDivElement>(null);
  const contentPanelRef = useRef<HTMLDivElement>(null);

  const clickCoords = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  const handleHotspotClick = (e: React.MouseEvent, zoneId: string) => {
    clickCoords.current = { x: e.clientX, y: e.clientY };
    setActiveZone(zoneId);
    triggerTransitionIn(zoneId, clickCoords.current);
  };

  const closePanel = () => {
    if (!activeZone) return;
    triggerTransitionOut(activeZone, clickCoords.current, () => {
      setActiveZone(null);
    });
  };

  const triggerTransitionIn = (zoneId: string, coords: { x: number, y: number }) => {
    gsap.set(contentPanelRef.current, { opacity: 1, pointerEvents: 'auto', zIndex: 100 });
    gsap.set('.panel-content', { opacity: 0 });
    gsap.set('.panel-content > *', { y: 30, opacity: 0 });

    const complete = () => revealContent();

    if (zoneId === 'pool' && poolWarpRef.current) {
      gsap.set(poolWarpRef.current, { 
        clipPath: `circle(0% at ${coords.x}px ${coords.y}px)`, 
        opacity: 1, 
        pointerEvents: 'auto',
        zIndex: 50
      });
      gsap.to(poolWarpRef.current, { 
        clipPath: `circle(150% at ${coords.x}px ${coords.y}px)`, 
        duration: 0.7, 
        ease: 'power2.inOut',
        onComplete: complete
      });
    }
    else if (zoneId === 'villas' && villaDoorRef.current && villaDoorContainerRef.current) {
      gsap.set(villaDoorContainerRef.current, { opacity: 1, zIndex: 50, pointerEvents: 'auto' });
      gsap.fromTo(villaDoorRef.current, 
        { rotateY: 90 }, 
        { rotateY: 0, duration: 0.7, ease: 'power2.inOut', onComplete: complete }
      );
    }
    else if (zoneId === 'farm' && farmGrowthRef.current) {
        gsap.set(farmGrowthRef.current, { 
            opacity: 1, 
            clipPath: 'circle(0% at 50% 100%)',
            zIndex: 50,
            pointerEvents: 'auto'
        });
        gsap.to(farmGrowthRef.current, {
            clipPath: 'circle(150% at 50% 100%)',
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: complete
        });
    }
    else if (zoneId === 'dining' && diningPlateRef.current && diningBgRef.current) {
        gsap.set(diningBgRef.current, { opacity: 0, zIndex: 51, pointerEvents: 'auto' });
        gsap.set(diningPlateRef.current, {
            opacity: 1,
            scale: 0,
            borderRadius: '50%',
            zIndex: 50,
            pointerEvents: 'auto'
        });
        gsap.to(diningPlateRef.current, {
            scale: 20,
            borderRadius: '0%',
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete: () => {
               if (diningBgRef.current) gsap.to(diningBgRef.current, { opacity: 1, duration: 0.3 });
               complete();
            }
        });
    }
    else if (zoneId === 'spa' && spaRipplesRef.current) {
        gsap.set(spaRipplesRef.current, { opacity: 1, zIndex: 50, pointerEvents: 'auto' });
        const ripples = spaRipplesRef.current.querySelectorAll('.ripple-layer');
        gsap.set(ripples, {
            clipPath: `circle(0% at ${coords.x}px ${coords.y}px)`
        });
        
        gsap.to(ripples, {
            clipPath: `circle(150% at ${coords.x}px ${coords.y}px)`,
            duration: 0.8,
            ease: 'power2.inOut',
            stagger: 0.1,
            onComplete: complete
        });
    }
  };

  const triggerTransitionOut = (zoneId: string, coords: { x: number, y: number }, onComplete: () => void) => {
    gsap.to('.panel-content', { opacity: 0, duration: 0.3 });

    setTimeout(() => {
        gsap.set(contentPanelRef.current, { opacity: 0, pointerEvents: 'none', zIndex: -1 });

        if (zoneId === 'pool' && poolWarpRef.current) {
          gsap.to(poolWarpRef.current, { 
            clipPath: `circle(0% at ${coords.x}px ${coords.y}px)`, 
            duration: 0.7, 
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set(poolWarpRef.current, { opacity: 0, pointerEvents: 'none', zIndex: -1 });
              onComplete();
            }
          });
        }
        else if (zoneId === 'villas' && villaDoorRef.current && villaDoorContainerRef.current) {
           gsap.to(villaDoorRef.current, {
               rotateY: 90,
               duration: 0.7,
               ease: 'power2.inOut',
               onComplete: () => {
                  gsap.set(villaDoorContainerRef.current, { opacity: 0, pointerEvents: 'none', zIndex: -1 });
                  onComplete();
               }
           });
        }
        else if (zoneId === 'farm' && farmGrowthRef.current) {
            gsap.to(farmGrowthRef.current, {
                clipPath: 'circle(0% at 50% 100%)',
                duration: 0.8,
                ease: 'power2.inOut',
                onComplete: () => {
                  gsap.set(farmGrowthRef.current, { opacity: 0, pointerEvents: 'none', zIndex: -1 });
                  onComplete();
                }
            });
        }
        else if (zoneId === 'dining' && diningPlateRef.current && diningBgRef.current) {
            gsap.to(diningBgRef.current, { opacity: 0, duration: 0.3, onComplete: () => {
                gsap.to(diningPlateRef.current, {
                    scale: 0,
                    borderRadius: '50%',
                    duration: 0.8,
                    ease: 'power2.inOut',
                    onComplete: () => {
                       gsap.set(diningPlateRef.current, { opacity: 0, pointerEvents: 'none', zIndex: -1 });
                       gsap.set(diningBgRef.current, { opacity: 0, pointerEvents: 'none', zIndex: -1 });
                       onComplete();
                    }
                });
            }});
        }
        else if (zoneId === 'spa' && spaRipplesRef.current) {
            const ripples = spaRipplesRef.current.querySelectorAll('.ripple-layer');
            gsap.to(ripples, {
                clipPath: `circle(0% at ${coords.x}px ${coords.y}px)`,
                duration: 0.8,
                ease: 'power2.inOut',
                stagger: -0.1,
                onComplete: () => {
                   gsap.set(spaRipplesRef.current, { opacity: 0, pointerEvents: 'none', zIndex: -1 });
                   onComplete();
                }
            });
        }
    }, 300);
  };

  const revealContent = () => {
      gsap.to('.panel-content', { opacity: 1, duration: 0.4 });
      gsap.to('.panel-content > *', { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out', delay: 0.1 });
  };

  // Safe fallback for images
  const getImageUrl = (zoneId: string) => {
     if (zoneId === 'villas') return IMAGES.rooms;
     if (zoneId === 'pool') return IMAGES.infinityPool;
     if (zoneId === 'dining') return IMAGES.dining;
     if (zoneId === 'spa') return IMAGES.spa;
     if (zoneId === 'farm') return IMAGES.farm;
     return IMAGES.exterior;
  };

  const contentComponents = () => {
    switch(activeZone) {
      case 'pool': return <h2 className="text-5xl md:text-8xl font-serif">The Sapphire Pool</h2>;
      case 'villas': return <h2 className="text-5xl md:text-8xl font-serif">Oceanfront Villas</h2>;
      case 'farm': return <h2 className="text-5xl md:text-8xl font-serif">The Organic Farm</h2>;
      case 'dining': return <h2 className="text-5xl md:text-8xl font-serif max-w-4xl">Culinary Excellence</h2>;
      case 'spa': return <h2 className="text-5xl md:text-8xl font-serif">Ayurvedic Spa</h2>;
      default: return null;
    }
  };

  return (
    <section data-section="Grounds" className="relative w-full h-screen bg-[#1A2412] overflow-hidden md:min-h-[800px]">
        {/* Background Base */}
        <div className="absolute inset-0 z-0">
          <Image src={IMAGES.exterior} alt="Estate Aerial" className="opacity-30 mix-blend-overlay grayscale" />
        </div>

        {/* SVG Drawing Layer */}
        <div className="absolute inset-0 z-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M 30 40 Q 40 30 50 50 T 30 60 Z" fill="transparent" stroke="#C9A84C" strokeWidth="0.1" opacity="0.4"/>
               <path d="M 60 25 Q 75 35 65 50 T 50 35 Z" fill="transparent" stroke="#C9A84C" strokeWidth="0.1" opacity="0.4"/>
               <path d="M 70 60 Q 80 50 90 70 T 75 80 Z" fill="transparent" stroke="#C9A84C" strokeWidth="0.1" opacity="0.4"/>
               <path d="M 45 60 Q 55 50 65 70 T 50 75 Z" fill="transparent" stroke="#C9A84C" strokeWidth="0.1" opacity="0.4"/>
               <path d="M 20 70 Q 30 60 40 80 T 25 90 Z" fill="transparent" stroke="#C9A84C" strokeWidth="0.1" opacity="0.4"/>
            </svg>
        </div>

        {/* Hotspots */}
        {HOTSPOTS.map((hotspot) => (
            <div 
              key={hotspot.id} 
              className="absolute z-20 flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 group cursor-none"
              style={{ top: `${hotspot.y}%`, left: `${hotspot.x}%` }}
              onClick={(e) => handleHotspotClick(e, hotspot.id)}
            >
               <div className="relative w-5 h-5 rounded-full text-gold bg-gold hotspot-pulse"></div>
               <div className="absolute top-8 font-sans text-[10px] md:text-xs tracking-widest text-cream uppercase font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-max bg-black/40 px-3 py-1 rounded backdrop-blur-md">
                  {hotspot.label}
               </div>
            </div>
        ))}

        <div className="absolute bottom-12 w-full text-center z-10 pointer-events-none px-4">
           <h2 className="font-serif text-3xl md:text-5xl text-cream tracking-widest uppercase">The Estate Map</h2>
           <p className="font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase text-gold mt-4">Discover the Grounds</p>
        </div>

        {/* 1. POOL Warp Overlay */}
        <div ref={poolWarpRef} className="fixed inset-0 z-[-1] opacity-0 pointer-events-none" style={{ backgroundColor: '#1E3A8A' }}>
           <div className="absolute inset-0">
             <Image src={getImageUrl('pool')} alt="Pool" className="mix-blend-overlay opacity-60" />
           </div>
        </div>

        {/* 2. VILLAS Door Overlay - Need 3D wrapper */}
        <div ref={villaDoorContainerRef} className="fixed inset-0 z-[-1] opacity-0 pointer-events-none preserve-3d" style={{ perspective: '2000px' }}>
           <div ref={villaDoorRef} className="w-full h-full absolute inset-0 transform origin-left preserve-3d" style={{ backgroundColor: '#4A5C3A' }}>
              <div className="absolute inset-0">
                <Image src={getImageUrl('villas')} className="mix-blend-overlay opacity-60" />
              </div>
           </div>
        </div>

        {/* 3. FARM Growth Overlay */}
        <div ref={farmGrowthRef} className="fixed inset-0 z-[-1] opacity-0 pointer-events-none" style={{ backgroundColor: '#4A5C3A' }}>
             <div className="absolute inset-0">
               <Image src={getImageUrl('farm')} className="mix-blend-overlay opacity-50" />
             </div>
        </div>

        {/* 4. DINING Plate Overlay */}
        <div className="fixed inset-0 z-[50] pointer-events-none flex items-center justify-center">
             <div ref={diningPlateRef} className="w-[10vh] h-[10vh] border-0 opacity-0 pointer-events-none origin-center" style={{ backgroundColor: '#F5EDD9' }}></div> 
        </div>
        <div ref={diningBgRef} className="fixed inset-0 opacity-0 pointer-events-none z-[-1]">
           <Image src={getImageUrl('dining')} className="mix-blend-overlay" />
        </div>

        {/* 5. SPA Water Ripple Overlay */}
        <div ref={spaRipplesRef} className="fixed inset-0 z-[-1] opacity-0 pointer-events-none">
            <div className="ripple-layer absolute inset-0 bg-[#354f46]"></div>
            <div className="ripple-layer absolute inset-0 bg-[#65887a]"></div>
            <div className="ripple-layer absolute inset-0 bg-[#8FAF7E]"></div>
            <div className="ripple-layer absolute inset-0">
               <Image src={getImageUrl('spa')} className="mix-blend-overlay opacity-50 pointer-events-none" />
            </div>
        </div>

        {/* Universal Content Panel */}
        <div ref={contentPanelRef} className="fixed inset-0 z-[-1] opacity-0 pointer-events-none flex flex-col justify-center items-center p-6">
            <button 
              onClick={closePanel}
              className={`absolute top-6 left-6 md:top-12 md:left-12 border transition-all rounded-full p-4 flex items-center justify-center z-[150] cursor-none ${activeZone === 'dining' ? 'border-soil/20 hover:bg-soil hover:text-cream text-soil' : 'border-cream/30 hover:bg-cream hover:text-black text-cream'}`}
            >
                <CloseIcon size={24} />
            </button>
            <div className={`panel-content text-center px-4 max-w-4xl w-full flex flex-col items-center justify-center ${activeZone === 'dining' ? 'text-soil' : 'text-cream'}`}>
                <p className="tracking-[0.4em] uppercase text-xs mb-8">{HOTSPOTS.find(h => h.id === activeZone)?.label}</p>
                {contentComponents()}
                <p className="mt-12 text-sm md:text-lg opacity-80 leading-relaxed font-sans font-light">
                   Discover an oasis of calm. Every detail is curated for your ultimate relaxation and immersion into nature setting the standard for luxury living.
                </p>
                <div className="mt-16 flex gap-6">
                   <button className="uppercase tracking-widest text-xs border border-current px-8 py-4 hover:border-opacity-100 hover:bg-current hover:text-white transition-all cursor-none font-bold">
                       Explore Details
                   </button>
                </div>
            </div>
        </div>
    </section>
  );
}
