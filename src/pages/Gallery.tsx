import React, { useState, useRef, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { IMAGES, VIDEOS, getImageUrl } from "../lib/constants";
import { Image } from "../components/Image";
import { Reveal } from "../components/Reveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_ITEMS = [
  {
    id: 1,
    src: IMAGES.coralPool,
    category: "Pool",
    span: "col-span-1 row-span-2",
  },
  {
    id: 2,
    src: IMAGES.junglePool,
    category: "Rooms",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    src: IMAGES.volcanoPool,
    category: "Nature",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    src: IMAGES.resortPool,
    category: "Dining",
    span: "col-span-1 row-span-2",
  },
  {
    id: 5,
    src: IMAGES.junglePool,
    category: "Nature",
    span: "col-span-2 row-span-2",
  },
  {
    id: 6,
    src: IMAGES.coralPool,
    category: "Rooms",
    span: "col-span-1 row-span-1",
  },
  {
    id: 7,
    src: IMAGES.volcanoPool,
    category: "Pool",
    span: "col-span-1 row-span-2",
  },
  {
    id: 8,
    src: IMAGES.resortPool,
    category: "Rooms",
    span: "col-span-1 row-span-1",
  },
  {
    id: 9,
    src: IMAGES.junglePool,
    category: "Dining",
    span: "col-span-1 row-span-2",
  },
  {
    id: 10,
    src: IMAGES.coralPool,
    category: "Nature",
    span: "col-span-1 row-span-1",
  },
  {
    id: 11,
    src: IMAGES.volcanoPool,
    category: "Pool",
    span: "col-span-2 row-span-2",
  },
  {
    id: 12,
    src: IMAGES.resortPool,
    category: "Dining",
    span: "col-span-1 row-span-1",
  },
];

const FILTERS = ["All", "Rooms", "Pool", "Dining", "Nature"];

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  
  const gridRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Clip-path stagger reveal
      if (gridRef.current) {
        gsap.set(imageRefs.current, { clipPath: "inset(100% 0 0 0)" });
        gsap.to(imageRefs.current, {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.5,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            once: true
          }
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!gridRef.current) return;
    const { clientX, clientY } = e;
    
    // Magnetic shift for each image relative to mouse
    imageRefs.current.forEach(el => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // center of element
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      
      const distX = clientX - cx;
      const distY = clientY - cy;
      
      // Calculate small shift proportional to distance
      // Max shift: 15px.
      const shiftX = (distX / window.innerWidth) * 20;
      const shiftY = (distY / window.innerHeight) * 20;

      gsap.to(el.querySelector('img'), {
        x: shiftX,
        y: shiftY,
        duration: 0.6,
        ease: "power2.out"
      });
    });
  };

  const handleMouseLeave = () => {
    // Reset magnetic shift
    imageRefs.current.forEach(el => {
      if (!el) return;
      gsap.to(el.querySelector('img'), {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.3)"
      });
    });
  };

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
          <source src={VIDEOS.galleryHero} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-soil/40" />
        <div className="relative z-10 text-center px-6 mt-20">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[90px] text-cream tracking-tight mb-8 drop-shadow-lg">
            Kovalam in Every Light
          </h1>
          <div className="flex flex-wrap justify-center gap-6 mt-16 border-b border-cream/20 max-w-3xl mx-auto pb-4">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`font-sans text-[10px] tracking-[0.2em] uppercase font-bold transition-colors relative ${
                  filter === f
                    ? "text-gold"
                    : "text-cream/60 hover:text-cream/90"
                }`}
              >
                {f}
                {filter === f && (
                  <span className="absolute -bottom-4 left-0 w-full h-[2px] bg-gold animate-[scaleIn_0.3s_ease-out]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MASONRY GRID */}
      <section className="px-6 lg:px-12 max-w-[1600px] mx-auto pb-32 mt-12 bg-cream">
        <div 
          ref={gridRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[150px] md:auto-rows-[250px]"
        >
          {GALLERY_ITEMS.map((item, i) => {
            const isVisible = filter === "All" || item.category === filter;
            return (
              <div
                key={item.id}
                ref={el => { if (el) imageRefs.current[i] = el }}
                className={`${item.span} relative overflow-hidden group cursor-pointer bg-stone/20`}
                style={{
                  transition: "opacity 0.6s, transform 0.6s",
                  opacity: isVisible ? 1 : 0.1,
                  filter: isVisible ? "none" : "grayscale(80%) blur(2px)",
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                onClick={() => setLightboxIndex(i)}
              >
                <Image
                  src={item.src}
                  alt={item.category}
                  className="scale-110"
                  style={{
                    willChange: "transform"
                  }}
                />
                <div className="absolute inset-0 bg-soil/0 group-hover:bg-soil/20 transition-colors duration-500 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center animate-[fadeIn_0.5s_cubic-bezier(0.2,0.8,0.2,1)]">
          <button
            className="absolute top-4 right-4 md:top-8 md:right-8 text-white/50 hover:text-white p-2 transition-colors z-10"
            onClick={() => setLightboxIndex(null)}
          >
            <X className="w-6 h-6 md:w-8 md:h-8" strokeWidth={1} />
          </button>

          <button
            className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2 md:p-4 transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                  GALLERY_ITEMS.length,
              );
            }}
          >
            <ChevronLeft className="w-8 h-8 md:w-12 md:h-12" strokeWidth={1} />
          </button>

          <button
            className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2 md:p-4 transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
            }}
          >
            <ChevronRight className="w-8 h-8 md:w-12 md:h-12" strokeWidth={1} />
          </button>

          <div className="relative w-full max-w-5xl h-[80vh] flex items-center justify-center px-12 md:px-24">
            <div className="w-full h-full relative" style={{ animation: 'scaleIn 0.7s cubic-bezier(0.2,1.2,0.3,1)' }}>
              <Image
                key={lightboxIndex}
                src={GALLERY_ITEMS[lightboxIndex].src}
                alt="Gallery Fullscreen"
                className="max-w-full max-h-full object-contain mx-auto my-auto shadow-2xl"
              />
            </div>
            <div className="absolute bottom-0 text-center w-full transform translate-y-12 animate-[fadeIn_1s_ease-out]">
              <span className="text-white/70 text-[10px] tracking-[0.3em] uppercase">
                {GALLERY_ITEMS[lightboxIndex].category} Collection
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
