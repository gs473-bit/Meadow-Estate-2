import { useNavigation, TransitionPhase } from "../context/NavigationContext";

export function TransitionOverlay() {
  const { phase, targetRoute } = useNavigation();

  if (phase === "idle") return null;

  const isCovering = phase === "covering";

  // The base full screen covering class
  const getBaseClass = (zIndex: string) =>
    `fixed inset-0 ${zIndex} flex items-center justify-center overflow-hidden pointer-events-auto`;

  return (
    <>
      {/* Rooms - Door */}
      <div
        className={`${getBaseClass("z-[101]")} bg-bark`}
        style={{
          transition: "all 0.7s cubic-bezier(0.85, 0, 0.15, 1)",
          transformStyle: "preserve-3d",
          transformOrigin: "left center",
          transform:
            targetRoute === "#rooms"
              ? isCovering
                ? "perspective(2000px) rotateY(0deg)"
                : "perspective(2000px) rotateY(90deg)"
              : "perspective(2000px) rotateY(-90deg)",
          opacity: targetRoute === "#rooms" ? (isCovering ? 1 : 0) : 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.01 0.4' numOctaves='2' result='n' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.2'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Dining - Cloche */}
      <div
        className={`${getBaseClass("z-[102]")} bg-cream`}
        style={{
          transition: "all 0.7s cubic-bezier(0.7, 0, 0.3, 1)",
          transform:
            targetRoute === "#dining"
              ? isCovering
                ? "scale(1)"
                : "translateY(-100%) scale(1)"
              : "scale(0)",
          borderRadius: targetRoute === "#dining" && isCovering ? "0%" : "50%",
          opacity: targetRoute === "#dining" ? 1 : 0,
        }}
      />

      {/* Gallery - Shatter Grid */}
      <div
        className={`${getBaseClass("z-[103]")} flex-wrap`}
        style={{
          opacity: targetRoute === "#gallery" ? 1 : 0,
          transition: "opacity 0.1s",
          visibility: targetRoute === "#gallery" ? "visible" : "hidden",
        }}
      >
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="w-1/4 h-1/4 bg-stone/90 backdrop-blur-xl"
            style={{
              transition: "all 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
              transitionDelay: `${isCovering ? ((i % 4) + Math.floor(i / 4)) * 30 : 0}ms`,
              transform: isCovering
                ? "scale(1) translate(0,0) rotate(0deg)"
                : `scale(0.2) translate(${((i % 4) - 1.5) * 200}px, ${(Math.floor(i / 4) - 1.5) * 200}px) rotate(${Math.random() * 90 - 45}deg)`,
              opacity: isCovering ? 1 : 0,
            }}
          />
        ))}
      </div>

      {/* Experiences - Vine Wipe */}
      <div
        className={`${getBaseClass("z-[104]")} bg-moss`}
        style={{
          transition: "clip-path 0.7s cubic-bezier(0.7, 0, 0.3, 1)",
          clipPath:
            targetRoute === "#experiences"
              ? isCovering
                ? "circle(150% at 0% 100%)"
                : "circle(0% at 100% 0%)"
              : "circle(0% at 0% 100%)",
          opacity: targetRoute === "#experiences" ? 1 : 0,
        }}
      />

      {/* Booking - Brush Sweep */}
      <div
        className={`${getBaseClass("z-[105]")} bg-gold`}
        style={{
          transition: "all 0.6s cubic-bezier(0.8, 0, 0.2, 1)",
          transform:
            targetRoute === "#booking"
              ? isCovering
                ? "translateX(0) skewX(0deg)"
                : "translateX(100%) skewX(-10deg)"
              : "translateX(-100%) skewX(10deg)",
          opacity: targetRoute === "#booking" ? 1 : 0,
        }}
      />

      {/* Fallback/Home - Wheat Wipe */}
      <div
        className={`${getBaseClass("z-[106]")} bg-mist`}
        style={{
          transition: "all 0.6s cubic-bezier(0.8, 0, 0.2, 1)",
          transform: ![
            "#rooms",
            "#dining",
            "#gallery",
            "#experiences",
            "#booking",
          ].includes(targetRoute)
            ? isCovering
              ? "translate(0, 0)"
              : "translate(100%, -100%)"
            : "translate(-100%, 100%)",
          opacity: ![
            "#rooms",
            "#dining",
            "#gallery",
            "#experiences",
            "#booking",
          ].includes(targetRoute)
            ? 1
            : 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' result='n' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E")`,
        }}
      />
    </>
  );
}
