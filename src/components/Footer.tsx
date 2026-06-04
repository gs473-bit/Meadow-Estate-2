import { Leaf } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

export function Footer() {
  const { navigate } = useNavigation();

  return (
    <footer className="bg-soil text-cream px-6 py-20 lg:px-12 w-full mt-auto overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <Leaf className="w-8 h-8 mb-8 text-cream/60" strokeWidth={0.5} />
        <h2 className="font-serif text-5xl md:text-6xl lg:text-8xl italic text-center mb-16 lg:mb-24 opacity-90 tracking-wide text-cream/90">
          The Leela Kovalam
        </h2>

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 mb-20">
          <div className="flex flex-col gap-5 items-center md:items-start text-xs tracking-[0.2em] uppercase text-cream/70 font-medium">
            <h4 className="text-gold mb-3 opacity-90">Quick Links</h4>
            <button
              onClick={() => navigate("#rooms")}
              className="hover:text-cream transition-colors"
            >
              Rooms & Suites
            </button>
            <button
              onClick={() => navigate("#dining")}
              className="hover:text-cream transition-colors"
            >
              Dining
            </button>
            <button
              onClick={() => navigate("#experiences")}
              className="hover:text-cream transition-colors"
            >
              Experiences
            </button>
            <button
              onClick={() => navigate("#gallery")}
              className="hover:text-cream transition-colors"
            >
              Gallery
            </button>
          </div>

          <div className="flex flex-col gap-5 items-center text-xs tracking-[0.1em] text-center text-cream/70">
            <h4 className="text-gold mb-3 uppercase tracking-[0.2em] font-medium opacity-90">
              Contact
            </h4>
            <p>Beach Road, Kovalam</p>
            <p>+91 471 305 1234</p>
            <p className="hover:text-cream cursor-pointer transition-colors">
              reservations@theleela.com
            </p>
            <button className="italic font-serif lowercase tracking-normal text-lg text-cream/80 hover:text-cream mt-2 transition-colors">
              Get Directions
            </button>
          </div>

          <div className="flex flex-col items-center md:items-end gap-5 text-sm md:text-right w-full">
            <h4 className="text-gold uppercase text-xs tracking-[0.2em] font-medium mb-3 opacity-90 w-full text-center md:text-right">
              Join the Circle
            </h4>
            <div className="relative w-full max-w-xs group mt-2">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-0 border-b border-cream/30 py-3 text-cream placeholder:text-cream/30 focus:outline-none focus:ring-0 focus:border-gold transition-colors text-xs tracking-[0.2em]"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-cream/50 hover:text-gold uppercase text-xs tracking-widest font-medium transition-colors">
                Submit
              </button>
            </div>
          </div>
        </div>

        <div className="w-full border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 z-40 relative">
          <div className="flex items-center gap-4 text-cream/50 font-sans text-[10px] tracking-widest flex-wrap justify-center">
            <span>A RAVIZ HOTEL</span>
            <span className="w-1 h-1 bg-cream/20 rounded-full" />
            <span>KERALA HERITAGE</span>
            <span className="w-1 h-1 bg-cream/20 rounded-full" />
            <span>KOVALAM, INDIA</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full border border-cream/20 flex items-center justify-center text-cream cursor-pointer hover:bg-cream/10 transition-colors">
                <span className="text-[10px] uppercase font-sans">IG</span>
              </div>
              <div className="w-8 h-8 rounded-full border border-cream/20 flex items-center justify-center text-cream cursor-pointer hover:bg-cream/10 transition-colors">
                <span className="text-[10px] uppercase font-sans">FB</span>
              </div>
            </div>
            <div className="hidden md:block h-4 w-px bg-cream/20" />
            <p className="text-gold font-serif italic text-sm">Experience Tranquility</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
