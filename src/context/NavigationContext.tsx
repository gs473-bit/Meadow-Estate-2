import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export type TransitionPhase = "idle" | "covering" | "uncovering";

interface NavContextType {
  currentRoute: string;
  targetRoute: string;
  phase: TransitionPhase;
  navigate: (route: string) => void;
}

const NavContext = createContext<NavContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [currentRoute, setCurrentRoute] = useState(
    window.location.hash || "#home",
  );
  const [targetRoute, setTargetRoute] = useState(currentRoute);
  const [phase, setPhase] = useState<TransitionPhase>("idle");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || "#home";
      if (hash !== currentRoute && phase === "idle") {
        navigate(hash);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRoute, phase]);

  const navigate = (route: string) => {
    if (phase !== "idle" || route === currentRoute) {
      if (route === currentRoute) window.location.hash = route; // Sync hash if clicked same link
      return;
    }
    setTargetRoute(route);
    setPhase("covering");

    // Transition timing matching the 600ms spec, plus a small buffer
    setTimeout(() => {
      setCurrentRoute(route);
      window.location.hash = route;
      window.scrollTo(0, 0);
      setPhase("uncovering");

      setTimeout(() => {
        setPhase("idle");
      }, 700);
    }, 700);
  };

  return (
    <NavContext.Provider value={{ currentRoute, targetRoute, phase, navigate }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavContext);
  if (!context)
    throw new Error("useNavigation must be used within NavigationProvider");
  return context;
}
