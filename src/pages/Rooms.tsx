import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { IMAGES, VIDEOS, getImageUrl } from "../lib/constants";
import { Image } from "../components/Image";
import { useNavigation } from "../context/NavigationContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROOMS = [
  {
    id: "premier-sea-view",
    title: "Premier Sea View",
    image: IMAGES.rooms,
    amenities: [
      "Arabian Sea views",
      "Private balcony",
      "Walk-in shower",
      "Traditional Kerala decor",
      "King size bed",
      "Complimentary Wi-Fi",
    ],
    price: "₹18,500",
  },
  {
    id: "club-room",
    title: "The Club Room",
    image: IMAGES.exterior,
    amenities: [
      "Oceanfront views",
      "Exclusive Lounge access",
      "Butler service",
      "Private sundeck",
      "Sunset high-tea",
      "Signature amenities",
    ],
    price: "₹26,000",
  },
  {
    id: "club-suite",
    title: "The Club Suite",
    image: IMAGES.farm,
    amenities: [
      "Panoramic cliff views",
      "Separate living area",
      "Private pool access",
      "Personalized butler",
      "Deep soaking tub",
      "Premium minibar",
    ],
    price: "₹45,000",
  },
];

export function Rooms() {
  const { navigate } = useNavigation();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Room cards stagger reveal
      if (cardsRef.current) {
        gsap.fromTo(cardsRef.current.children, 
          { y: 120, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1.2, 
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
            }
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const handleBookClick = (e: React.MouseEvent) => {
    // Gold ink sweep transition simulated via native TransitionOverlay (or we can add a custom logic here)
    const overlay = document.createElement("div");
    overlay.className = "fixed inset-0 z-[99999] pointer-events-none rounded-full origin-center";
    overlay.style.backgroundColor = "var(--gold)";
    overlay.style.transform = "scale(0)";
    overlay.style.transition = "transform 0.8s cubic-bezier(0.7,0,0.3,1), border-radius 0.6s ease-in";
    
    // Position at click
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    overlay.style.left = `${rect.left + rect.width / 2}px`;
    overlay.style.top = `${rect.top + rect.height / 2}px`;
    overlay.style.width = "10px";
    overlay.style.height = "10px";
    
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.style.transform = "scale(400)";
      overlay.style.borderRadius = "0";
      
      setTimeout(() => {
        navigate("#booking");
        
        setTimeout(() => {
          overlay.style.opacity = "0";
          setTimeout(() => {
            overlay.remove();
          }, 300);
        }, 500); // Wait for route switch
        
      }, 700);
    });
  };

  return (
    <div className="w-full bg-cream min-h-screen pb-48">
      {/* HEADER */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster={IMAGES.hero}
        >
          <source src={VIDEOS.roomsHero} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-soil/40" />
        <div className="relative z-10 text-center px-6 mt-20">
          <h1 ref={titleRef} className="font-serif text-5xl md:text-7xl lg:text-[90px] text-cream tracking-tight mb-6 drop-shadow-lg">
            Where Rest Becomes Ritual
          </h1>
          <div className="w-px h-16 bg-cream mx-auto opacity-50" />
        </div>
      </section>

      {/* ROOM CARDS (3D FLIP) */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 mt-32">
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-[1000px]">
          {ROOMS.map((room) => (
            <div
              key={room.id}
              className="relative w-full aspect-[3/4] group select-none"
              style={{ perspective: "1500px" }}
            >
              {/* Inner wrapper for 3D flip */}
              <div 
                className="w-full h-full relative transition-transform duration-[1s] ease-[cubic-bezier(0.2,0.8,0.2,1)] preserve-3d group-hover:rotate-y-180"
              >
                {/* FRONT FACE */}
                <div className="absolute inset-0 backface-hidden w-full h-full bg-surface-variant z-0">
                  <Image src={room.image} alt={room.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-soil/90 via-soil/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-10 left-8 z-10">
                    <h2 className="font-serif text-3xl text-cream mb-2">{room.title}</h2>
                    <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold">Explore →</p>
                  </div>
                </div>

                {/* BACK FACE */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 w-full h-full bg-soil p-10 flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 blur-[80px] rounded-full mix-blend-screen" />
                  
                  <div>
                    <h2 className="font-serif text-3xl text-gold mb-8">{room.title}</h2>
                    <ul className="flex flex-col gap-4 mb-8">
                      {room.amenities.map((item, i) => (
                        <li key={i} className="font-sans text-cream/80 text-sm tracking-wide flex items-center gap-3">
                           <div className="w-1 h-1 bg-gold rounded-full" />
                           {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-cream/10 pt-6">
                    <div className="font-serif text-3xl text-cream mb-6">
                      {room.price} <span className="text-sm font-sans tracking-widest uppercase text-cream/40">/ night</span>
                    </div>
                    <button 
                      onClick={handleBookClick}
                      className="w-full py-4 bg-gold text-soil uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-cream transition-colors flex items-center justify-center gap-2 group/btn"
                    >
                      Book This Room <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
