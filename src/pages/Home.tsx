import { useEffect, useRef } from "react";
import { ArrowRight, Star, Heart, Leaf } from "lucide-react";
import { IMAGES, VIDEOS, getImageUrl } from "../lib/constants";
import { Image } from "../components/Image";
import { useNavigation } from "../context/NavigationContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CinematicHero } from "../components/CinematicHero";
import { EstateMap } from "../components/EstateMap";
import { HorizontalChapters } from "../components/HorizontalChapters";

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const { navigate } = useNavigation();

  // Refs for Section 2
  const introSectionRef = useRef<HTMLElement>(null);
  const introImgRef = useRef<HTMLImageElement>(null);
  const introOverlayRef = useRef<HTMLDivElement>(null);
  const introHeadlineRef = useRef<HTMLHeadingElement>(null);

  // Refs for Section 5
  const parallaxRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // SECTION 2: CINEMATIC INTRO
      if (introSectionRef.current) {
        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: introSectionRef.current,
            start: "top center",
            end: "center center",
            scrub: 1,
          }
        });

        introTl.fromTo(introImgRef.current, { scale: 1.3 }, { scale: 1, duration: 1 }, 0);
        introTl.fromTo(introOverlayRef.current, { opacity: 0.8 }, { opacity: 0.2, duration: 1 }, 0);

        // Word by word headline
        const words = introHeadlineRef.current?.querySelectorAll('span');
        if (words) {
          gsap.fromTo(words, 
            { y: 100, opacity: 0 },
            { 
              y: 0, 
              opacity: 1, 
              duration: 1, 
              stagger: 0.1, 
              ease: "power3.out",
              scrollTrigger: {
                trigger: introSectionRef.current,
                start: "top 60%",
              }
            }
          );
        }
      }

      // SECTION 5: PARALLAX DEPTH LAYERS
      if (parallaxRef.current) {
        gsap.to(".layer-1", {
          yPercent: 30,
          ease: "none",
          scrollTrigger: { trigger: parallaxRef.current, start: "top bottom", end: "bottom top", scrub: true }
        });
        gsap.to(".layer-2", {
          yPercent: 15,
          ease: "none",
          scrollTrigger: { trigger: parallaxRef.current, start: "top bottom", end: "bottom top", scrub: true }
        });
        gsap.to(".layer-3", {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: parallaxRef.current, start: "top bottom", end: "bottom top", scrub: true }
        });
        // Text layer moves slightly opposite to give depth but stays readable
        gsap.fromTo(".layer-front", 
          { yPercent: 15 },
          {
            yPercent: -15,
            ease: "none",
            scrollTrigger: { trigger: parallaxRef.current, start: "top bottom", end: "bottom top", scrub: true }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full bg-cream min-h-screen pb-0 overflow-hidden">
      <CinematicHero />

      {/* SECTION 2: CINEMATIC INTRO SEQUENCE */}
      <section data-section="Overview" ref={introSectionRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 z-0">
             <Image ref={introImgRef} src={IMAGES.exterior} isHero className="scale-150 transform origin-center" alt="Estate" />
          </div>
          <div ref={introOverlayRef} className="absolute inset-0 bg-black opacity-80" />
        </div>
        
        <div className="relative z-10 max-w-5xl px-8 flex flex-col items-center text-center">
          <h2 ref={introHeadlineRef} className="font-serif text-5xl md:text-7xl lg:text-[100px] text-cream leading-[1.1] mb-8 overflow-hidden gap-x-4 flex flex-wrap justify-center">
            {["Where", "the", "sky", "meets", "the", "sea."].map((word, i) => (
              <span key={i} className="inline-block translate-y-[100px] opacity-0 pb-2">{word}</span>
            ))}
          </h2>
          <p className="font-sans text-sm md:text-base tracking-[0.2em] uppercase text-cream/70 max-w-2xl leading-loose">
            India's only cliff-top beach resort. A panoramic embrace of the Arabian Sea and true Kerala heritage.
          </p>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE ESTATE MAP */}
      <EstateMap />

      {/* SECTION 4: HORIZONTAL SCROLL EXPERIENCE */}
      <HorizontalChapters />

      {/* SECTION 5: PARALLAX DEPTH LAYERS */}
      <section data-section="Legacy" ref={parallaxRef} className="h-[150vh] relative bg-[#1c2c26] overflow-hidden">
         {/* Background Layer */}
         <div className="layer-1 absolute inset-0 w-full h-[120%] -top-[10%]">
           <div className="absolute inset-0 z-0">
             <Image src={IMAGES.farm} className="opacity-30 grayscale" />
           </div>
         </div>
         
         {/* Mid Layer */}
         <div className="layer-2 absolute inset-0 w-full h-[110%] -top-[5%] flex items-end">
           <div className="w-full h-1/2 bg-gradient-to-t from-soil to-transparent" />
         </div>

         {/* Foliage Foreground overlay simulated */}
         <div className="layer-3 absolute inset-0 w-full h-[120%] bg-soil/20 mix-blend-multiply" />

         {/* Text Layer */}
         <div className="layer-front absolute inset-0 flex items-center justify-center pointer-events-none px-4">
            <h2 className="font-serif text-6xl md:text-[150px] text-cream text-center leading-[0.8] drop-shadow-2xl mix-blend-overlay opacity-90">
              ESCAPE TO<br/>THE KOVALAM
            </h2>
         </div>
      </section>

    </div>
  );
}
