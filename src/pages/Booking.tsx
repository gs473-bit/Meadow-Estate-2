import { useState, useRef, useEffect } from "react";
import { IMAGES, VIDEOS } from "../lib/constants";
import { useNavigation } from "../context/NavigationContext";
import { Reveal } from "../components/Reveal";
import { MapPin, Phone, Mail, Minus, Plus } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Booking() {
  const [guests, setGuests] = useState(2);
  const containerRef = useRef<HTMLDivElement>(null);
  const splitLeftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Desktop: pin and reveal side-by-side
      if (containerRef.current && splitLeftRef.current && formRef.current) {
        gsap.set(splitLeftRef.current, { width: "100%", zIndex: 50 });
        gsap.set(formRef.current, { opacity: 0, x: 50 });
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=100%", 
            scrub: true,
            pin: true
          }
        });

        tl.to(splitLeftRef.current, {
          width: "41.666667%",
          duration: 1,
          ease: "power2.inOut"
        }, 0)
        .to(formRef.current, {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: "power2.out"
        }, 0.5);
      }
    });

    mm.add("(max-width: 767px)", () => {
      // Mobile: stack vertically, no pinning
      if (splitLeftRef.current && formRef.current) {
        gsap.set(splitLeftRef.current, { width: "100%", height: "60vh" });
        gsap.set(formRef.current, { opacity: 1, x: 0 });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-cream min-h-screen md:h-screen md:overflow-hidden flex flex-col md:flex-row">
      {/* LEFT HALF (Full width initially) */}
      <div 
        ref={splitLeftRef} 
        className="relative w-full h-[60vh] md:h-screen flex flex-col justify-end p-8 lg:p-16 overflow-hidden flex-shrink-0"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={VIDEOS.bookingHero} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-soil/95 via-soil/50 to-soil/20" />

        <div className="relative z-10 text-cream h-full flex flex-col pt-24 pb-8">
          <h1 className="font-serif text-5xl lg:text-7xl mb-auto tracking-tight drop-shadow-xl">
            Your Escape <br />
            Awaits.
          </h1>

          <div className="flex flex-col gap-6 font-sans font-light text-sm text-cream/90">
            <div className="flex items-center gap-4">
              <Phone className="w-4 h-4 text-gold" strokeWidth={1.5} />
              <span>
                +91 98765 43210{" "}
                <span className="opacity-50 ml-2 italic text-xs">
                  (We reply within 2 hours)
                </span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="w-4 h-4 text-gold" strokeWidth={1.5} />
              <span>reservations@theleela.com</span>
            </div>

            <div className="mt-8 border-t border-cream/20 pt-8">
              <div className="flex items-start gap-4 mb-4">
                <MapPin
                  className="w-4 h-4 text-gold shrink-0 mt-1"
                  strokeWidth={1.5}
                />
                <div className="flex flex-col gap-2">
                  <p className="font-medium tracking-wide">The Leela Kovalam, A Raviz Hotel</p>
                  <p className="text-cream/70 text-xs leading-relaxed">
                    Nearest airport: Trivandrum (TRV)
                    <br />
                    30-min scenic drive | Chauffeur transfers available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT HALF - FORM */}
      <div className="w-full flex-1 h-screen bg-cream px-6 py-24 md:py-32 lg:px-24 flex items-center justify-center relative nav-blur overflow-y-auto">
        <div ref={formRef} className="w-full max-w-xl pb-32">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-px bg-gold" />
              <h2 className="text-[10px] uppercase tracking-[0.3em] font-medium text-soil">
                Reservation Enquiry
              </h2>
            </div>

            <form
              className="flex flex-col gap-8"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group/input">
                  <input
                    type="text"
                    id="fname"
                    required
                    className="peer w-full bg-transparent border-0 border-b border-stone py-3 focus:ring-0 focus:border-soil text-soil text-xs font-medium px-0 transition-colors pt-6 outline-none"
                    placeholder=" "
                  />
                  <label htmlFor="fname" className="absolute left-0 top-6 text-soil/40 text-xs font-sans tracking-[0.1em] uppercase transition-all peer-focus:-translate-y-4 peer-focus:text-[9px] peer-valid:-translate-y-4 peer-valid:text-[9px] pointer-events-none">
                    Full Name
                  </label>
                </div>
                
                <div className="relative group/input">
                  <input
                    type="email"
                    id="femail"
                    required
                    className="peer w-full bg-transparent border-0 border-b border-stone py-3 focus:ring-0 focus:border-soil text-soil text-xs font-medium px-0 transition-colors pt-6 outline-none"
                    placeholder=" "
                  />
                  <label htmlFor="femail" className="absolute left-0 top-6 text-soil/40 text-xs font-sans tracking-[0.1em] uppercase transition-all peer-focus:-translate-y-4 peer-focus:text-[9px] peer-valid:-translate-y-4 peer-valid:text-[9px] pointer-events-none">
                    Email Address
                  </label>
                </div>
              </div>

              {/* Phone */}
              <div className="relative group/input mt-4">
                <input
                  type="tel"
                  id="fphone"
                  required
                  className="peer w-full bg-transparent border-0 border-b border-stone py-3 focus:ring-0 focus:border-soil text-soil text-xs font-medium px-0 transition-colors pt-6 outline-none"
                  placeholder=" "
                />
                <label htmlFor="fphone" className="absolute left-0 top-6 text-soil/40 text-xs font-sans tracking-[0.1em] uppercase transition-all peer-focus:-translate-y-4 peer-focus:text-[9px] peer-valid:-translate-y-4 peer-valid:text-[9px] pointer-events-none">
                  Phone Number
                </label>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[9px] uppercase tracking-widest text-soil/50 font-medium">
                    Check-In
                  </label>
                  <input
                    type="date"
                    className="bg-transparent border-0 border-b border-stone py-2 focus:ring-0 focus:border-soil text-soil text-sm px-0 transition-colors cursor-pointer outline-none"
                  />
                </div>
                <div className="flex flex-col gap-2 relative">
                  <label className="text-[9px] uppercase tracking-widest text-soil/50 font-medium">
                    Check-Out
                  </label>
                  <input
                    type="date"
                    className="bg-transparent border-0 border-b border-stone py-2 focus:ring-0 focus:border-soil text-soil text-sm px-0 transition-colors cursor-pointer outline-none"
                  />
                </div>
              </div>

              {/* Room & Guests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end mt-4">
                <select className="w-full bg-transparent border-0 border-b border-stone py-3 focus:ring-0 focus:border-soil text-soil text-xs font-medium uppercase tracking-[0.1em] px-0 transition-colors cursor-pointer outline-none">
                  <option value="" disabled selected className="text-soil/50">
                    ROOM PREFERENCE
                  </option>
                  <option value="premier-sea-view">Premier Sea View</option>
                  <option value="club-room">The Club Room</option>
                  <option value="club-suite">The Club Suite</option>
                  <option value="surprise">Surprise Me</option>
                </select>

                <div className="flex items-center justify-between border-b border-stone py-2">
                  <span className="text-xs font-medium uppercase tracking-[0.1em] text-soil/60">
                    GUESTS
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="text-soil/50 hover:text-soil p-1"
                    >
                      <Minus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <span className="text-soil w-4 text-center font-serif text-lg">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests(guests + 1)}
                      className="text-soil/50 hover:text-soil p-1"
                    >
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div className="relative group/input mt-8">
                <textarea
                  id="freq"
                  rows={1}
                  required
                  className="peer w-full bg-transparent border-0 border-b border-stone py-3 focus:ring-0 focus:border-soil text-soil text-xs font-medium px-0 transition-colors pt-6 resize-none outline-none"
                  placeholder=" "
                />
                <label htmlFor="freq" className="absolute left-0 top-6 text-soil/40 text-xs font-sans tracking-[0.1em] uppercase transition-all peer-focus:-translate-y-4 peer-focus:text-[9px] peer-valid:-translate-y-4 peer-valid:text-[9px] pointer-events-none">
                  Special Requests (Dietary, Arrivals, Etc)
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full mt-4 bg-gold text-soil py-5 text-xs font-bold tracking-[0.2em] uppercase transition-all shadow-xl shadow-gold/20 hover:shadow-gold/40 relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Confirm My Stay
                </span>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmer_1.5s_infinite] z-0" />
              </button>
            </form>
        </div>
      </div>
    </div>
  );
}
