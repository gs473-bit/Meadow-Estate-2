import { useRef, useEffect } from "react";
import { NavigationProvider, useNavigation } from "./context/NavigationContext";
import { SectionProvider, useSection } from "./context/SectionContext";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { TransitionOverlay } from "./components/TransitionOverlay";
import { AmbientCanvas } from "./components/AmbientCanvas";
import { AmbientNarrator } from "./components/AmbientNarrator";
import LeafCursor from "./components/LeafCursor";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Pages
import { Home } from "./pages/Home";
import { Rooms } from "./pages/Rooms";
import { Dining } from "./pages/Dining";
import { Gallery } from "./pages/Gallery";
import { Experiences } from "./pages/Experiences";
import { Booking } from "./pages/Booking";

function useMagneticElements() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const magnetics = document.querySelectorAll('button, a');
      magnetics.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);
        
        if (distance < 80) {
          const tx = (e.clientX - centerX) * 0.3;
          const ty = (e.clientY - centerY) * 0.3;
          gsap.to(el, { x: tx, y: ty, duration: 0.3, ease: "power2.out" });
        } else {
          gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        }
      });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
}

function MainContent() {
  const { currentRoute } = useNavigation();

  useEffect(() => {
    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const tl = gsap.timeline();
    tl.to("#global-loader-logo", {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      delay: 1.5,
      ease: "power2.inOut"
    })
    .to("#global-loader", {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        document.getElementById("global-loader")?.remove();
      }
    }, "-=0.4");

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    gsap.to("#scroll-progress", {
      scaleY: 1,
      transformOrigin: "top center",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.1,
      },
    });

    setTimeout(() => {
      ScrollTrigger.refresh();
      window.scrollTo(0, 0);
    }, 800);
  }, [currentRoute]);

  const renderPage = () => {
    switch (currentRoute) {
      case "#rooms":
        return <Rooms />;
      case "#dining":
        return <Dining />;
      case "#gallery":
        return <Gallery />;
      case "#experiences":
        return <Experiences />;
      case "#booking":
        return <Booking />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <AmbientCanvas />
      <div
        id="global-loader"
        className="fixed inset-0 z-[10000] bg-black flex items-center justify-center pointer-events-none"
      >
        <div id="global-loader-logo" className="w-16 h-16 rounded-full border border-cream/20 flex flex-col gap-2 items-center justify-center text-cream font-serif text-[10px] tracking-[0.3em]">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2L12 22M12 2C8 6 6 10 6 12C6 14 8 16 12 18M12 2C16 6 18 10 18 12C18 14 16 16 12 18M12 22C8 18 6 14 6 12C6 10 8 8 12 6M12 22C16 18 18 14 18 12C18 10 16 8 12 6"/></svg>
           THE LEELA
        </div>
      </div>
      <div className="grain-overlay" />
      <div
        id="scroll-progress"
        className="fixed left-0 top-0 w-1 h-screen bg-gold z-[9000] scale-y-0"
      />
      <Navigation />
      <TransitionOverlay />
      <main className="flex-grow">{renderPage()}</main>
      <Footer />
    </div>
  );
}

function SectionIndicator() {
  const { activeSection } = useSection();
  return (
    <div className={`fixed bottom-8 left-8 z-[9000] transition-opacity duration-1000 ${activeSection ? 'opacity-100' : 'opacity-0'}`}>
      <span className="font-sans text-[10px] tracking-widest uppercase text-gold mix-blend-difference">{activeSection}</span>
    </div>
  );
}

export default function App() {
  useMagneticElements();
  return (
    <NavigationProvider>
      <SectionProvider>
        <LeafCursor />
        <SectionIndicator />
        <MainContent />
        <AmbientNarrator />
      </SectionProvider>
    </NavigationProvider>
  );
}
