import React, { useEffect, useRef, useState } from "react";

const DEFAULT_IMAGES = [
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/06/10300060-HDR-Edit-1-768x512.webp",
    caption: "SUPERIOR",
    exploreHref: "#1",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2024/06/03-SUP-TT-1-768x508.jpg.webp",
    caption: "Superior | Twin Beds",
    exploreHref: "#2",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/06/Superior-Double-Queen-768x512.webp",
    caption: "Superior | Double Queen",
    exploreHref: "#3",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/06/Superior-Sea-View-768x512.webp",
    caption: "Superior | Sea View",
    exploreHref: "#4",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/06/Luxe-Sea-View-768x512.webp",
    caption: "Luxe Sea View",
    exploreHref: "#5",
  },
];

export default function RoomsHero({
  title = "ROOMS",
  subtitle = "Lifestyle Meets Luxury",
  images = DEFAULT_IMAGES,
  autoPlay = false,
  intervalMs = 5000,
}) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const startX = useRef(0);
  const timerRef = useRef(null);

  const goTo = (i) => setIndex(((i % count) + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  /* Auto play */
  useEffect(() => {
    if (!autoPlay || count <= 1) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, intervalMs);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, intervalMs, count]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  const onTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(delta) > 40) (delta < 0 ? next() : prev());
  };

  const current = images[index];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="w-full bg-black py-10 sm:py-16">
        <div className="mx-auto max-w-[1400px] px-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-white">
          <h1
            className="
              font-extrabold uppercase
              [text-wrap:balance]
              text-[clamp(28px,6vw,120px)]
              leading-[0.95]
              tracking-[0.08em]
              flex items-center gap-3
            "
          >
            {title}
            <i className="i-play w-image" />
          </h1>

          <div className="w-full lg:w-auto flex flex-col items-start lg:items-end gap-2">
            <h5 className="text-lg sm:text-xl md:text-2xl opacity-80">{subtitle}</h5>
            <a
              href="#all-rooms"
              className="inline-flex items-center gap-2 text-sm sm:text-base md:text-lg font-extrabold uppercase tracking-widest"
            >
              <span>All Rooms</span>
              <i className="i-play" />
            </a>
          </div>
        </div>
      </div>

      {/* Slider */}
      <div
        className="
          relative w-full select-none overflow-hidden bg-black
          h-[60vh] min-h-[420px]
          md:h-[75vh] md:min-h-[520px]
          lg:h-[85vh] lg:min-h-[560px]
        "
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-roledescription="carousel"
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt || img.caption || `Slide ${i + 1}`}
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            loading="eager"
          />
        ))}

        {/* Top overlay bar */}
        <div
          className="
            absolute inset-x-0 top-0 z-10
            bg-white/10 backdrop-blur
            px-4 sm:px-6 md:px-10 lg:px-16
            py-2 flex items-center
          "
        >
          <span className="px-2 sm:px-3 h-7 sm:h-8 grid place-items-center text-xs sm:text-sm md:text-base bg-black text-white font-semibold">
            ALL ROOMS
          </span>
        </div>

        {/* Controls (top-right) */}
        <div className="absolute right-3 sm:right-4 md:right-6 top-3 sm:top-4 md:top-6 z-20 flex items-center gap-2 sm:gap-3 text-white">
          <button
            aria-label="Previous"
            onClick={prev}
            className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center bg-white/25 border border-white/50 hover:bg-white/35 transition rounded-[2px]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M15 6L9 12L15 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <span className="px-1 text-sm sm:text-base font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,.6)]">
            {index + 1} / {count}
          </span>

          <button
            aria-label="Next"
            onClick={next}
            className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center bg-white/25 border border-white/50 hover:bg-white/35 transition rounded-[2px]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L15 12L9 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Bottom-left caption + Explore */}
        <div
          className="
            absolute z-20 bottom-10 sm:bottom-14 md:bottom-20
            left-6 sm:left-10 md:left-[70px]
            text-white
          "
        >
          {current?.caption && (
            <div
              className="
                mb-3 font-extrabold uppercase
                [text-wrap:balance]
                text-[clamp(22px,5vw,56px)]
                tracking-[0.15em] leading-tight
              "
            >
              {current.caption}
            </div>
          )}

          <a
            href={current?.exploreHref || "#"}
            className="inline-flex items-center gap-2 rounded bg-black px-4 sm:px-5 py-2.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-white shadow-2xl ring-1 ring-white/10 transition hover:bg-black/80"
          >
            <span>Explore</span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="opacity-80">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
