import { useState, useEffect } from "react";
import { Menu, X, Leaf, Globe, ChevronDown } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";
import { useSection } from "../context/SectionContext";

export function Navigation() {
  const { currentRoute, navigate } = useNavigation();
  const { activeSection } = useSection();
  const [scrolled, setScrolled] = useState(false);
  const [heroHidden, setHeroHidden] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isHome = window.location.hash === '#home' || window.location.hash === '';
      const inHeroSection = isHome && window.scrollY < window.innerHeight * 4.5; 
      
      setScrolled(!inHeroSection && window.scrollY > 50);

      const heroThreshold = window.innerHeight * 2.4; 
      setHeroHidden(isHome && window.scrollY < heroThreshold);
    };
    
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentRoute]);

  const sectionColors: Record<string, string> = {
    "Welcome": "rgba(0, 0, 0, 0.1)", // dark
    "Overview": "rgba(0, 0, 0, 0.1)", // image
    "Grounds": "rgba(44, 26, 14, 0.1)", // soil
    "Vistas": "rgba(245, 237, 217, 0.1)", // cream
    "Legacy": "rgba(28, 44, 38, 0.1)", // #1c2c26
  };

  const currentBgColor = sectionColors[activeSection] || "rgba(245, 237, 217, 0.85)";

  const darkSections = ["Welcome", "Overview", "Grounds", "Legacy"];
  const isDarkBg = !scrolled ? (currentRoute === "#home" || currentRoute === "") : darkSections.includes(activeSection);
  
  const getLinkClasses = (path: string) => {
    const base = "relative px-2 py-1 text-xs tracking-widest uppercase font-bold transition-colors font-sans";
    const isActive = currentRoute === path || (path === "#home" && currentRoute === "");
    const activeColor = isDarkBg ? "text-cream" : "text-soil";
    const inactiveColor = isDarkBg ? "text-cream/60 hover:text-cream" : "text-soil/60 hover:text-soil/70";

    return `${base} ${isActive ? activeColor : inactiveColor} 
      after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-px after:bg-gold after:origin-left after:transition-transform after:duration-500
      ${isActive ? "after:scale-x-100" : "after:scale-x-0"}
    `;
  };

  const navItems = [
    { label: "Home", path: "#home" },
    { label: "Rooms", path: "#rooms" },
    { label: "Dining", path: "#dining" },
    { label: "Gallery", path: "#gallery" },
    { label: "Experiences", path: "#experiences" },
  ];

  return (
    <>
      <nav
        style={scrolled ? { backgroundColor: currentBgColor, backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(44, 26, 14, 0.05)' } : {}}
        className={`fixed top-0 w-full z-40 transition-all duration-700 border-b border-transparent ${
          heroHidden ? "opacity-0 pointer-events-none -translate-y-full" : "opacity-100 translate-y-0"
        } ${
          scrolled
            ? "py-4 shadow-sm"
            : "bg-transparent py-6 md:py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          {/* Brand Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => navigate("#home")}
          >
            <div className="w-8 h-8 bg-moss rounded-full flex items-center justify-center">
              <Leaf
                className="w-5 h-5 text-cream group-hover:text-gold transition-colors"
                strokeWidth={1.5}
              />
            </div>
            <span className={`font-serif text-xl md:text-2xl tracking-[0.15em] uppercase font-semibold group-hover:opacity-80 transition-opacity whitespace-nowrap ${isDarkBg ? "text-cream" : "text-soil"}`}>
              The Leela Kovalam
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-12">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={getLinkClasses(item.path)}
              >
                {item.label}
              </button>
            ))}

            <div className={`flex items-center gap-2 transition-colors relative ml-2 ${isDarkBg ? "text-cream/60 hover:text-cream" : "text-soil/60 hover:text-soil"}`}>
              <Globe className="w-4 h-4" strokeWidth={1.5} />
              <select className={`bg-transparent text-xs tracking-widest uppercase font-bold outline-none cursor-pointer appearance-none pr-4 font-sans focus:ring-0 ${isDarkBg ? "[&>option]:text-soil" : ""}`}>
                <option value="en">ENG</option>
                <option value="hi">HIN</option>
                <option value="fr">FRA</option>
                <option value="de">DEU</option>
              </select>
              <ChevronDown className="w-3 h-3 absolute right-0 pointer-events-none" strokeWidth={2} />
            </div>

            <button
              onClick={() => navigate("#booking")}
              className={`ml-4 px-6 py-3 text-xs tracking-widest uppercase font-bold transition-all hover:-translate-y-0.5 relative overflow-hidden group rounded-sm shimmer-btn font-sans ${isDarkBg ? "bg-cream text-soil shadow-cream/20" : "bg-gold text-soil shadow-gold/20"}`}
            >
              <span className="relative z-10 block">Book Your Stay</span>
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 -mr-2 ${isDarkBg ? "text-cream" : "text-soil"}`}
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" strokeWidth={1} />
          </button>
        </div>
      </nav>

      {/* Mobile Screen */}
      <div
        className={`fixed inset-0 nav-blur z-50 flex flex-col justify-center transition-transform duration-700 cubic-bezier(0.7,0,0.3,1) ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="absolute top-8 right-6 text-soil p-2"
          onClick={() => setMobileMenuOpen(false)}
        >
          <X className="w-8 h-8" strokeWidth={1} />
        </button>

        <div className="flex flex-col gap-6 text-center font-serif text-4xl">
          {[...navItems, { label: "Book Now", path: "#booking" }].map(
            (item, i) => (
              <button
                key={item.path}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTimeout(() => navigate(item.path), 300);
                }}
                className={`hover:text-moss hover:italic transition-all duration-300 ${
                  currentRoute === item.path ? "italic text-moss" : "text-soil"
                }`}
                style={{
                  transitionDelay: mobileMenuOpen ? `${i * 50}ms` : "0ms",
                }}
              >
                {item.label}
              </button>
            ),
          )}
          
          <div 
            className="flex items-center justify-center gap-2 mt-8 text-soil/60 font-sans text-sm animate-[fadeIn_0.5s_ease-out]"
            style={{ transitionDelay: mobileMenuOpen ? "300ms" : "0ms" }}
          >
            <Globe className="w-5 h-5" strokeWidth={1.5} />
            <select className="bg-transparent tracking-widest uppercase font-bold outline-none cursor-pointer appearance-none pr-4 focus:ring-0 text-center">
              <option value="en">English (ENG)</option>
              <option value="hi">Hindi (HIN)</option>
              <option value="fr">French (FRA)</option>
              <option value="de">German (DEU)</option>
            </select>
            <ChevronDown className="w-4 h-4 -ml-4 pointer-events-none" strokeWidth={2} />
          </div>
        </div>
      </div>
    </>
  );
}
