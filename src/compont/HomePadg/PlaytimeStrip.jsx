import React, { useEffect, useRef, useState } from "react";

// خليه ثابت خارج الكومبوننت
const VIDEOS = [
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/09/The-Penthouse.mp4",
    img:"https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/09/Logo_Penthouse-1-black.svg",
    label: "THE PENTHOUSE",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/01/AA-1-Bohemia-Front-Video.mp4",
    img:"https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/09/bohemia-logo.svg",
    label: "BOHEMIA",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/10/Maiden-Shanghai-1.mp4",
    img:"https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/09/Logo_Maiden-1-1.svg",
    label: "GOURMET CHINESE CUISINE",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/09/Cinque.mp4",
    img:"https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/09/cinque-1-1-1-1.svg",
    label: "CINQUE",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/10/Bling2.mp4",
    img:"https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/06/Logo_Bling-1.svg",
    label: "BLING",
  },
  {
    src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/10/Social-Pool4.mp4",
    img:"https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/06/Logo_Social_Pool-1.svg",
    label: "THE SOCIAL POOL",
  },
];

export default function PlaytimeSection() {
  const railRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // تحديث حالة الأطراف
  const updateEnds = () => {
    const el = railRef.current;
    if (!el) return;
    const tol = 2;
    setAtStart(el.scrollLeft <= tol);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - tol);
  };

  useEffect(() => {
    updateEnds(); // أول مرة
  }, []);

  // خطوة الاسكرول حسب أول كارت فعليًا
  const getStep = () => {
    const card = railRef.current?.querySelector("[data-card]");
    return card ? card.getBoundingClientRect().width + 16 : 280; // fallback
  };

  const scrollByCard = (dir = 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * getStep(), behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white py-12 md:py-20">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl sm:text-3xl md:text-[44px] font-extrabold tracking-tight">
              IT’S PLAYTIME <i className="i-play w-image"></i>
            </h2>
          </div>

          <div className="flex justify-end items-center gap-2">
            <button
              className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-sm border border-gray-200 bg-gray-50 transition ${
                atStart ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"
              }`}
              onClick={() => scrollByCard(-1)}
              disabled={atStart}
              aria-label="Previous"
            >
              <span className="text-gray-600 text-lg">←</span>
            </button>

            <button
              className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-sm border border-gray-200 bg-gray-50 transition ${
                atEnd ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"
              }`}
              onClick={() => scrollByCard(1)}
              disabled={atEnd}
              aria-label="Next"
            >
              <span className="text-gray-600 text-lg">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* السلايدر */}
      <div
        ref={railRef}
        onScroll={updateEnds}
        className="mx-auto my-8 overflow-x-auto whitespace-nowrap scroll-smooth no-scrollbar px-4 md:pl-45"
      >
        {VIDEOS.map((video, index) => (
          <div
            key={index}
            data-card
            className="inline-block mx-2 md:mx-4 mb-6 align-top"
          >
            <div className="flex items-center justify-center">
              <img
                src={video.img}
                className="h-16 sm:h-[88px] object-contain"
                alt={video.label}
                loading="lazy"
              />
            </div>

            <div className="my-4 h-[240px] w-[160px] sm:h-[300px] sm:w-[200px] md:h-[380px] md:w-[250px] bg-black text-center">
              <video
                className="w-full h-full object-cover rounded-lg"
                src={video.src}
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          </div>
        ))}
      </div>

      {/* النص السفلي */}
      <div className="mx-auto max-w-[1400px] px-4 mt-10 md:mt-14 border-t border-black pt-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
          A CELEBRATORY <br className="hidden md:block" /> EXPERIENCE
        </h3>
        <p className="font-light text-base sm:text-lg leading-relaxed">
          Dubbed the Hottest Hotel in Dubai, Indulge Yourself at our
          Dare-to-be-Different Immersive Playground. Rediscover your Senses with
          our nonstop entertainment lineup, award-winning dining, top nightlife,
          industry-leading spa sanctuary, and our 150-metre private beach. Be
          Seen, Be Snapped, and Come Play at Palm Jumeirah’s Most Talked-About
          Resort.
        </p>
      </div>
    </section>
  );
}
