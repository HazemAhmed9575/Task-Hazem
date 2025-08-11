import React, { useEffect, useMemo, useRef, useState } from "react";


export default function Your() {
  const CONTAINER_MAX = 1200;
  const GAP = 28;
  const CARD_W = 925;
  const IMG_H = 400;


  const railRef = useRef(null);
  const [gutter, setGutter] = useState(16);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const computeGutter = () => {
    const vw = window.innerWidth;
    setGutter(Math.max((vw - CONTAINER_MAX) / 2, 16));
  };

  const checkEnds = () => {
    const el = railRef.current;
    if (!el) return;
    const tol = 4;
    setAtStart(el.scrollLeft <= tol);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - tol);
  };

  useEffect(() => {
    computeGutter();
    window.addEventListener("resize", computeGutter);
    const el = railRef.current;
    checkEnds();
    el?.addEventListener("scroll", checkEnds, { passive: true });
    return () => {
      window.removeEventListener("resize", computeGutter);
      el?.removeEventListener("scroll", checkEnds);
    };
  }, []);

  const events = useMemo(
    () => [
      {
        dateLabel: "30th August, 10 PM",
        title: "The Penthouse",
        subtitle: "Presents Tom & Collins",
        img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/01/FB_Web-31-768x432.jpg.webp",
        bookUrl: "#book-1",
      },
      {
        dateLabel: "6th September, 10PM",
        title: "Skyline Saturdays |",
        subtitle: "SHOUSE | The Penthouse",
        img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2024/09/FB_Web-41-768x432.jpg.webp",
        bookUrl: "#book-2",
      },
      {
        dateLabel: "13th September, 9PM",
        title: "Sunset Sessions",
        subtitle: "Live at The Deck",
        img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2024/06/Capesante-768x511.jpg.webp",
        bookUrl: "#book-3",
      },
      {
        dateLabel: "20th September, 8PM",
        title: "Acoustic Night",
        subtitle: "with Indie Stars",
        img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2024/06/FB_Web-5-768x432.jpg.webp",
        bookUrl: "#book-4",
      },
    ],
    []
  );



  const scrollByCard = (dir = 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (CARD_W + GAP), behavior: "smooth" });
  };

  return (
    <section className="w-full pt-8 bg-white">
      {/* Header */}
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 pt-12 md:pt-16 flex flex-col gap-5 ">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-4xl md:text-5xl font-[Nimbus, system-ui] font-bold tracking-tight">
              YOUR CULINARY PLAYGROUND
            </h2>
          </div>
          <div className="flex  items-end gap-2">
          <button
            className={`flex items-center justify-center w-10 h-10 rounded-sm border border-gray-200 bg-gray-50 transition 
      ${atStart ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"}`}
            onClick={() => scrollByCard(-1)}
            disabled={atStart}
            aria-label="Previous">
            <span className="text-gray-600 text-lg">←</span>
          </button>

          <button
            className={`flex items-center justify-center w-10 h-10 rounded-sm border border-gray-200 bg-gray-50 transition 
      ${atEnd ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"}`}
            onClick={() => scrollByCard(1)}
            disabled={atEnd}
            aria-label="Next">
            <span className="text-gray-600 text-lg">→</span>
          </button>
          </div>
        </div>

        
      </div>

      {/* Horizontal rail */}
      <div
        ref={railRef}
        className="mx-auto mt-8 px-4 md:px-6 overflow-x-hidden whitespace-nowrap scroll-smooth  "
        style={{ paddingLeft: gutter, paddingRight: gutter }}>
        {events.map((ev, i) => (
          <article
            key={i}
            className="inline-block align-top bg-white rounded-sm overflow-hidden shadow-[0_0_0_1px_rgba(0,0,0,0.1)] mx-2 md:mx-3 mb-10"
            style={{ width: CARD_W }}>
            

            {/* Image on top with hover zoom */}
            <div
              className="w-full overflow-hidden group"
              style={{ height: IMG_H }}>
              <img
                src={ev.img}
                alt={ev.title}
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                loading="lazy"
              />
            </div>
          </article>
        ))}
      </div>

      
    
    </section>
  );
}
