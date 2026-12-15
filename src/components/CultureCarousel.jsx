import { useEffect, useState } from "react";

const CULTURE_SLIDES = [
  {
    id: "villages",
    tag: "Hill Villages & Steppe",
    title: "High-Altitude Villages Across Kumaon & Garhwal",
    region: "Munsyari, Pithoragarh & Chamoli",
    context:
      "Stone-and-slate mountain hamlets perched along high ridges and terraced fields where seasonal rhythms shape farming, wool weaving, and daily life.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "choli-women",
    tag: "Pahari Choli & Attire",
    title: "Women in Traditional Pahari Choli & Pichora",
    region: "Kumaoni & Garhwali Heritage",
    context:
      "Hand-stitched choli blouses paired with pleated woolens, silver ornaments, and the ceremonial pichora worn during festivals, pujas, and family gatherings.",
    image:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "drums",
    tag: "Dhol, Damau & Hudka",
    title: "Sacred Valley Drums & Mountain Percussion",
    region: "Folk & Temple Traditions",
    context:
      "Resonant beats of the dhol, damau, and hurka echo through hill courtyards—announcing harvests, temple fairs, and processions across generations.",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "marriages",
    tag: "Pahari Weddings & Feasts",
    title: "Pahari Marriages, Bhait & Courtyard Celebrations",
    region: "Uttarakhand Traditions",
    context:
      "Multi-day hill weddings filled with folk songs, communal feasts, traditional attire, and warm hospitality uniting neighboring villages.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "alpine-steppe",
    tag: "High Mountain Steppe",
    title: "Wind-Swept Alpine Meadows & High Passes",
    region: "Upper Garhwal & Kumaon Highlands",
    context:
      "Open high-altitude steppe and alpine pastures where hardy herbs, mountain wool, and quiet trails connect remote settlements.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function CultureCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CULTURE_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + CULTURE_SLIDES.length) % CULTURE_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % CULTURE_SLIDES.length);
  };

  return (
    <section
      aria-label="Uttarakhand & Pahari Culture Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="mt-8 rounded-3xl border border-stone-200/90 bg-white/90 p-5 shadow-lg backdrop-blur-md sm:p-7"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-emerald-800 uppercase">
            Living Pahari Heritage · Auto-Sliding Showcase
          </p>
          <h2 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">
            Villages, Choli Attire, Drums &amp; Pahari Marriages
          </h2>
          <p className="mt-1 max-w-2xl text-xs text-stone-600 sm:text-sm">
            Before exploring the products below, step through moments that shape Uttarakhand life—hover
            any slide to pause or swipe/click to jump between stories.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous cultural slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-sm font-bold text-stone-800 shadow-2xs transition hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next cultural slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-sm font-bold text-stone-800 shadow-2xs transition hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-900"
          >
            →
          </button>
        </div>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-950">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {CULTURE_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className="relative min-w-full aspect-16/10 sm:aspect-21/9 max-h-[430px] overflow-hidden"
            >
              <img
                src={slide.image}
                alt={slide.title}
                loading={idx === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-stone-950/92 via-stone-950/45 to-stone-950/15"
                aria-hidden="true"
              />

              <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-wider uppercase">
                  <span className="rounded-full bg-amber-400/95 px-3 py-0.5 text-stone-950">
                    {slide.tag}
                  </span>
                  <span className="rounded-full border border-white/25 bg-black/35 px-3 py-0.5 text-stone-100 backdrop-blur-xs">
                    {slide.region}
                  </span>
                  <span className="ml-auto hidden rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] text-stone-200 sm:inline">
                    Slide {idx + 1} / {CULTURE_SLIDES.length} · {isPaused ? "Paused" : "Auto-playing"}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-bold leading-tight text-white sm:text-4xl">
                  {slide.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-stone-200 sm:text-sm">
                  {slide.context}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CULTURE_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  isActive
                    ? "bg-emerald-800 text-white shadow-xs"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
                {slide.tag}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          {CULTURE_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex ? "w-7 bg-emerald-700" : "w-2 bg-stone-300 hover:bg-stone-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
