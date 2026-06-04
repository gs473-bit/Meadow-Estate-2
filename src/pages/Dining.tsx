import { useEffect, useRef } from "react";
import { IMAGES, VIDEOS, getImageUrl } from "../lib/constants";
import { Image } from "../components/Image";
import { useNavigation } from "../context/NavigationContext";
import { Reveal } from "../components/Reveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Dining() {
  const { navigate } = useNavigation();
  const macroTextRef = useRef<HTMLDivElement>(null);
  const bgContainerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Zoom into text "FARM TO TABLE"
      if (macroTextRef.current) {
        gsap.fromTo(macroTextRef.current,
          { scale: 1 },
          {
            scale: 5,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: macroTextRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            }
          }
        );
      }

      // 2. Background image crossfades based on scroll
      if (bgContainerRef.current && imagesRef.current.length > 0) {
        const sections = [0.33, 0.66, 1.0]; // Progress markers for fading
        
        gsap.to(bgContainerRef.current, {
          scrollTrigger: {
            trigger: bgContainerRef.current.parentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              const p = self.progress;
              // Img 0 is base (always visible unless covered)
              // Img 1 faded in when p > 0.33
              if (imagesRef.current[1]) {
                gsap.set(imagesRef.current[1], { opacity: gsap.utils.clamp(0, 1, (p - 0.2) * 4) });
              }
              // Img 2 faded in when p > 0.66
              if (imagesRef.current[2]) {
                gsap.set(imagesRef.current[2], { opacity: gsap.utils.clamp(0, 1, (p - 0.6) * 4) });
              }
            }
          }
        });
      }

      // 3. Menu items stagger from right
      if (menuContainerRef.current) {
        gsap.fromTo(menuContainerRef.current.children,
          { x: 100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: menuContainerRef.current,
              start: "top 70%",
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full bg-cream min-h-screen">
      {/* HEADER */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={VIDEOS.diningHero} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-soil/40" />
        <div className="relative z-10 text-center px-6 mt-20">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[90px] text-cream tracking-tight mb-8">
            From Our Farm,
            <br />
            To Your Table
          </h1>
          <p className="font-serif italic text-2xl md:text-4xl text-cream/80 max-w-4xl mx-auto leading-relaxed drop-shadow-md">
            "We grow it. We harvest it. We cook it at sunrise."
          </p>
        </div>
      </section>

      {/* GIANT SCROLL MORPH TEXT & MENUS */}
      <section className="relative w-full py-24 md:py-48 bg-soil overflow-hidden">
        {/* Background Images Crossfade container */}
        <div ref={bgContainerRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
           <div className="absolute inset-0 z-0">
             <Image 
                ref={el => { if (el) imagesRef.current[0] = el }} 
                src={IMAGES.dining} 
                className="mix-blend-overlay" 
             />
           </div>
           <div className="absolute inset-0 z-0 opacity-0" ref={el => { if (el) imagesRef.current[1] = el as any }}>
             <Image 
                src={IMAGES.spa} 
                className="mix-blend-overlay" 
             />
           </div>
           <div className="absolute inset-0 z-0 opacity-0" ref={el => { if (el) imagesRef.current[2] = el as any }}>
             <Image 
                src={IMAGES.gallery1} 
                className="mix-blend-overlay" 
             />
           </div>
           <div className="absolute inset-0 bg-gradient-to-b from-soil via-transparent to-soil opacity-80" />
        </div>

        {/* Morph Text Layer */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-soft-light overflow-hidden">
           <div ref={macroTextRef} className="font-serif text-[15vw] leading-none whitespace-nowrap text-cream opacity-20 origin-center text-center">
             THE TERRACE
           </div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-cream">
           <div className="text-center mb-16 md:mb-24">
             <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-gold">The Experience</span>
             <h2 className="font-serif text-5xl md:text-6xl mt-4">Culinary Excellence.</h2>
           </div>

           <div ref={menuContainerRef} className="flex flex-col gap-16 md:gap-24 relative">
             <div className="flex flex-col md:flex-row justify-between gap-8 border-t border-cream/20 pt-8">
               <div className="md:w-1/3">
                 <h3 className="font-serif text-3xl text-gold mb-2">The Terrace</h3>
                 <span className="font-sans text-[10px] uppercase tracking-widest text-cream/50">All Day Dining • 7:00 AM</span>
               </div>
               <div className="md:w-2/3">
                 <p className="font-sans font-light text-cream/80 text-lg leading-relaxed">
                   Multi-cuisine breakfast perched on the cliff-top. Coastal breezes and panoramic views of the Arabian Sea.
                 </p>
               </div>
             </div>

             <div className="flex flex-col md:flex-row justify-between gap-8 border-t border-cream/20 pt-8">
               <div className="md:w-1/3">
                 <h3 className="font-serif text-3xl text-gold mb-2">Tides</h3>
                 <span className="font-sans text-[10px] uppercase tracking-widest text-cream/50">Lunch & Dinner • 1:00 PM</span>
               </div>
               <div className="md:w-2/3 flex flex-col gap-8">
                 <p className="font-sans font-light text-cream/80 text-lg leading-relaxed">
                   Pan-Asian beachside restaurant featuring the freshest catch of the day by the Kovalam shoreline.
                 </p>
                 <div className="flex flex-col gap-4">
                   <div className="flex justify-between items-baseline">
                     <span className="font-serif text-xl border-b border-cream/20 flex-grow mr-4 pb-1">Kerala Meen Curry</span>
                   </div>
                   <span className="font-sans text-xs italic text-cream/50">traditional local spices, fresh catch, coconut cream</span>
                 </div>
               </div>
             </div>

             <div className="flex flex-col md:flex-row justify-between gap-8 border-t border-cream/20 pt-8">
               <div className="md:w-1/3">
                 <h3 className="font-serif text-3xl text-gold mb-2">The Sky Bar</h3>
                 <span className="font-sans text-[10px] uppercase tracking-widest text-cream/50">Sundowners • 5:00 PM</span>
               </div>
               <div className="md:w-2/3 flex flex-col gap-8">
                 <p className="font-sans font-light text-cream/80 text-lg leading-relaxed">
                   Open-air lounge at the edge of the cliff. Signature cocktails curated to accompany the majestic Kovalam sunset.
                 </p>
                 <div className="flex flex-col gap-4">
                   <div className="flex justify-between items-baseline">
                     <span className="font-serif text-xl border-b border-cream/20 flex-grow mr-4 pb-1">Malabar Spice Sunset</span>
                   </div>
                   <span className="font-sans text-xs italic text-cream/50">infused gin, cardamom, fresh tropical citrus</span>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* RESERVATION */}
      <section className="py-24 md:py-32 bg-cream text-soil flex justify-center items-center">
         <Reveal className="w-full max-w-xl px-6 text-center">
            <h3 className="font-serif text-4xl text-soil mb-10">
              Request a Table
            </h3>
            <form className="flex flex-col gap-8 text-left">
              <div className="grid grid-cols-2 gap-8">
                <input
                  type="text"
                  placeholder="Date"
                  className="bg-transparent border-0 border-b border-soil/20 py-3 focus:ring-0 focus:border-soil placeholder:text-soil/40 text-soil text-sm font-light uppercase tracking-widest px-0 outline-none"
                />
                <input
                  type="text"
                  placeholder="Party Size"
                  className="bg-transparent border-0 border-b border-soil/20 py-3 focus:ring-0 focus:border-soil placeholder:text-soil/40 text-soil text-sm font-light uppercase tracking-widest px-0 outline-none"
                />
              </div>
              <textarea
                placeholder="Special Requests (Allergies, Occasions)"
                rows={3}
                className="bg-transparent border-0 border-b border-soil/20 py-3 focus:ring-0 focus:border-soil placeholder:text-soil/40 text-soil text-sm font-light uppercase tracking-widest px-0 resize-none outline-none"
              />

              <button
                type="button"
                className="mt-4 bg-soil text-gold py-4 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-gold hover:text-soil transition-colors"
              >
                Submit Request
              </button>
            </form>
         </Reveal>
      </section>
    </div>
  );
}
