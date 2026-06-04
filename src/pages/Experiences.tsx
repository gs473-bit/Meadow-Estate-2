import { IMAGES, VIDEOS, getImageUrl } from "../lib/constants";
import { Image } from "../components/Image";
import { useNavigation } from "../context/NavigationContext";
import { Reveal } from "../components/Reveal";

const EXPERIENCES = [
  {
    title: "Morning Farm Walk",
    duration: "2 hrs",
    desc: "Join our head gardener before the dew lifts. Tour the working farmland to see where your meals begin.",
    img: IMAGES.farm,
    span: "md:col-span-2 md:row-span-2", // large
  },
  {
    title: "Infinity Pool & Sundowner",
    duration: "1.5 hrs",
    desc: "Uninterrupted valley views at golden hour with signature botanical cocktails.",
    img: IMAGES.infinityPool,
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Cooking Masterclass",
    duration: "3 hrs",
    desc: "A hands-on farm-to-table session covering ancient earthen oven techniques.",
    img: IMAGES.dining,
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Valley Hiking Trail",
    duration: "4 hrs",
    desc: "An 8km guided trail traversing dense jungle canopy leading to a hidden waterfall.",
    img: IMAGES.exterior,
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Yoga at Sunrise",
    duration: "1 hr",
    desc: "Find stillness in our open-air bamboo pavilion overlooking the mist-filled valley.",
    img: IMAGES.spa,
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Bonfire Nights",
    duration: "2 hrs",
    desc: "Acoustic melodies, gourmet s'mores, and stargazing in the zero-light-pollution reserve.",
    img: IMAGES.gallery2,
    span: "md:col-span-2 md:row-span-2", // large
  },
];

export function Experiences() {
  const { navigate } = useNavigation();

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
          <source src={VIDEOS.experiencesHero} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-soil/40" />
        <Reveal className="relative z-10 text-center px-6 mt-20">
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-cream/80 mb-4 block font-medium drop-shadow-md">
            Immersive
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[90px] text-cream tracking-tight drop-shadow-lg">
            Live the Land
          </h1>
        </Reveal>
      </section>

      {/* BENTO GRID */}
      <section className="px-6 lg:px-12 max-w-[1400px] mx-auto pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-4">
          {EXPERIENCES.map((exp, i) => (
            <Reveal key={i} delay={i * 50} className={`${exp.span} h-full`}>
              <div className="relative w-full h-full overflow-hidden group border border-stone/20">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={exp.img}
                    alt={exp.title}
                    className="transform scale-100 group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                  />
                </div>

                {/* Always-on Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-soil/90 via-soil/10 to-transparent opacity-80" />

                {/* Title & Badge (Always visible) */}
                <div className="absolute top-6 right-6 px-3 py-1 bg-cream/10 backdrop-blur-md text-cream text-[10px] tracking-widest uppercase font-medium border border-cream/20">
                  {exp.duration}
                </div>
                <div className="absolute bottom-6 left-6 right-6 transition-transform duration-500 transform group-hover:-translate-y-8">
                  <h3 className="font-serif text-3xl md:text-4xl text-cream drop-shadow-md">
                    {exp.title}
                  </h3>
                </div>

                {/* Hover Content */}
                <div className="absolute bottom-4 left-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 text-cream/90 font-sans text-sm font-light">
                  <p className="mb-4 pr-12 line-clamp-2 leading-relaxed">
                    {exp.desc}
                  </p>
                  <button
                    onClick={() => navigate("#booking")}
                    className="text-[10px] uppercase tracking-widest font-medium border-b border-gold text-gold hover:text-cream hover:border-cream transition-colors pb-1"
                  >
                    Add to Stay
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
