import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Image } from "./Image";
import { IMAGES } from "../lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function CinematicHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 767px), (prefers-reduced-motion: reduce)",
      },
      (context) => {
        let { isDesktop } = context.conditions as any;

        if (isDesktop) {
          // Normalize timeline duration to 100 for easy percentage calculation
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "+=300%",
              pin: true,
              scrub: 1,
              onUpdate: (self) => {
                if (videoRef.current) {
                  gsap.set(videoRef.current, { y: self.progress * 150 });
                }
                if (progressRef.current) {
                  progressRef.current.style.width = `${self.progress * 100}%`;
                }
              },
            },
          });

          // Reset initial states for desktop scrub
          gsap.set(overlayRef.current, { opacity: 0.6 });
          gsap.set(".hero-letter", { y: 120, opacity: 0 });
          gsap.set(subtitleRef.current, { opacity: 0 });
          gsap.set(statsRef.current, { opacity: 0 });
          gsap.set(".stat-pill", { y: 50 });

          // 0-15%: Black overlay fades from 0.6 to 0 opacity
          tl.to(overlayRef.current, { opacity: 0, duration: 15 }, 0);
          
          // 15-35%: "THE MEADOW ESTATE"
          tl.to(".hero-letter", { y: 0, opacity: 1, stagger: 0.5, ease: "power4.out", duration: 20 }, 15);

          // 35-55%: Subtitle fades in
          tl.to(subtitleRef.current, { opacity: 1, duration: 20 }, 35);

          // 55-75%: Both fade out simultaneously
          tl.to([titleRef.current, subtitleRef.current], { opacity: 0, duration: 20 }, 55);

          // 75-100%: Three stat pills slide up
          tl.to(statsRef.current, { opacity: 1, duration: 5 }, 75);
          tl.to(".stat-pill", { y: 0, duration: 20, stagger: 2, ease: "power3.out" }, 75);
          
          // Pad to 100
          tl.to({}, { duration: 5 });
        } else {
          // Fallback for mobile or reduced motion
          gsap.set(overlayRef.current, { opacity: 0.3 });
          gsap.set(".hero-letter", { y: 0, opacity: 1 });
          gsap.set(subtitleRef.current, { opacity: 1 });
          gsap.set(statsRef.current, { opacity: 1 });
          gsap.set(".stat-pill", { y: 0 });
        }
      }
    );

    return () => mm.revert();
  }, { scope: containerRef });

  const titleText = "THE MEADOW ESTATE";

  return (
    <section ref={containerRef} data-section="Welcome" className="relative w-full h-screen overflow-hidden bg-black z-30">
      <div className="absolute inset-0 z-0">
        <Image
          ref={videoRef}
          src={IMAGES.hero}
          isHero
          className="w-full h-full object-cover scale-110"
        />
      </div>

      {/* Black overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-black pointer-events-none" />

      {/* Title */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div ref={titleRef} className="overflow-hidden flex">
          {titleText.split("").map((char, index) => (
            <span
              key={index}
              className="hero-letter font-serif text-[clamp(2rem,6vw,6rem)] text-cream"
              style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : "normal" }}
            >
              {char}
            </span>
          ))}
        </div>
        
        {/* Subtitle */}
        <div ref={subtitleRef} className="mt-8 font-sans tracking-[0.2em] text-sm md:text-base uppercase text-gold">
          Where the Wild Things Rest
        </div>
      </div>

      {/* Stat Pills */}
      <div
        ref={statsRef}
        className="absolute bottom-24 left-0 w-full flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 pointer-events-none px-6"
      >
        <div className="stat-pill overflow-hidden">
          <div className="border border-cream/20 bg-black/40 backdrop-blur-md px-6 py-3 rounded-full text-cream tracking-widest text-xs uppercase font-bold">
            12 Villas
          </div>
        </div>
        <div className="stat-pill overflow-hidden">
          <div className="border border-cream/20 bg-black/40 backdrop-blur-md px-6 py-3 rounded-full text-cream tracking-widest text-xs uppercase font-bold">
            40 Acres
          </div>
        </div>
        <div className="stat-pill overflow-hidden">
          <div className="border border-cream/20 bg-black/40 backdrop-blur-md px-6 py-3 rounded-full text-cream tracking-widest text-xs uppercase font-bold">
            Farm-to-Table
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 hidden md:block z-[40]">
        <div
          ref={progressRef}
          className="h-full bg-gold"
          style={{ width: "0%", transition: "none" }}
        />
      </div>
    </section>
  );
}
