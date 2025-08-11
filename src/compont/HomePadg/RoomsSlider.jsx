import React, { useEffect, useMemo, useRef, useState } from "react";

export default function RoomsHero({}) {
  const [index, setIndex] = useState(0);

  const timerRef = useRef(null);

  const goTo = (i) => setIndex(((i % count) + count) % count);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  let title = "ROOMS";
  let subtitle = "Lifestyle Meets Luxury";
  let autoPlay = false;
  let intervalMs = 5000;

  let images = [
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

  const count = images.length;

  // Auto play
  useEffect(() => {
    if (!autoPlay || count <= 1) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, intervalMs);
    return () => clearInterval(timerRef.current);
  }, [index, autoPlay, intervalMs, count]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  // Swipe
  const startX = useRef(0);
  const onTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(delta) > 40) (delta < 0 ? next : prev)();
  };

  const current = useMemo(() => images[index], [images, index]);

  return (
    <div className="w-full ">
      {/* 1) Fixed black header bar */}
      <div className=" py-[5rem] w-full bg-black">
        <div className=" flex items-center justify-around  text-white">
          {/* Left: big title like screenshot */}
          <h1 className="text-4xl font-extrabold tracking-[0.15em] sm:text-5xl md:text-9xl">
            {title}
            <i className="i-play w-image"></i>
          </h1>
          {/* Right: small subtitle + ALL ROOMS link style */}
          <div className="hidden flex-col  sm:flex">
            <h5 className=" text-2xl opacity-80">{subtitle}</h5>
            <a
              href="#all-rooms"
              className="mt-2 inline-flex items-center gap-2 text-xl font-extrabold uppercase tracking-widest">
              <span>All Rooms</span>
              <li className="i-play"></li>
            </a>
          </div>
        </div>
      </div>

      {/* 2) Slider area */}
      <div
        className="relative h-[85vh] min-h-[560px] w-full select-none overflow-hidden bg-black"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-roledescription="carousel">
        {images.map((img, i) => (
          <img
            key={i}
            src={img.src}
            alt={img.alt || `Slide ${i + 1}`}
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Transparent top overlay bar (like screenshot but we will keep it subtle) */}
        <div className="absolute px-[10rem] bg-white/10 backdrop-blur-md inset-x-0  z-10 flex items-center   ">
          <span className="ml-4  px-3 h-8 text-xl bg-black text-white font-semibold ">
            ALL ROOMS
          </span>
        </div>
        {/* Counter top-right */}
        {/* Controls block (top-right) */}
        <div className="absolute right-6 top-6 z-20 flex items-center gap-3 text-white">
          {/* prev */}
          <button
            aria-label="Previous"
            onClick={prev}
            className="grid h-10 w-10 place-items-center bg-white/25 border border-white/50 hover:bg-white/35 transition rounded-[2px]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 6L9 12L15 18"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* counter */}
          <span className="px-1 text-base font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,.6)]">
            {index + 1} / {count}
          </span>

          {/* next */}
          <button
            aria-label="Next"
            onClick={next}
            className="grid h-10 w-10 place-items-center bg-white/25 border border-white/50 hover:bg-white/35 transition rounded-[2px]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 6L15 12L9 18"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Bottom-left big caption + Explore */}
        <div className="absolute z-20 bottom-20 left-70 text-white ">
          {current?.caption && (
            <div className="mb-3 text-4xl font-extrabold tracking-[0.25em] sm:text-5xl md:text-6xl">
              {current.caption}
            </div>
          )}
          <a
            href={current?.exploreHref || "#"}
            className="inline-flex items-center gap-2 rounded bg-black px-5 py-3 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-2xl ring-1 ring-white/10 transition hover:bg-black/80">
            <span>Explore</span>
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="opacity-80">
              <path
                d="M5 12h14M13 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
