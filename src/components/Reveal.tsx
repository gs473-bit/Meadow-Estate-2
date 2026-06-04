import { useEffect, useRef, ReactNode, Key } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  threshold?: number;
  key?: Key;
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  threshold = 0.1,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add("opacity-100", "translate-x-0", "translate-y-0");
            el.classList.remove(
              "opacity-0",
              "translate-y-12",
              "-translate-y-12",
              "translate-x-12",
              "-translate-x-12",
              "scale-95",
            );
          }, delay);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -50px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, threshold]);

  const getInitialTransform = () => {
    switch (direction) {
      case "up":
        return "translate-y-12";
      case "down":
        return "-translate-y-12";
      case "left":
        return "translate-x-12";
      case "right":
        return "-translate-x-12";
      case "none":
        return "scale-95";
    }
  };

  return (
    <div
      ref={ref}
      className={`opacity-0 ${getInitialTransform()} transition-all duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${className}`}
    >
      {children}
    </div>
  );
}
