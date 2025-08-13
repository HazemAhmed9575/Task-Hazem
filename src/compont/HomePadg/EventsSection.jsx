import React, { useEffect, useMemo, useRef, useState } from "react";
import { IoLogoWhatsapp } from "react-icons/io5";
import { MdOutlineLocalPhone } from "react-icons/md";

export default function EventsSection() {
  const CONTAINER_MAX = 1200;
  const GAP = 28;
  const CARD_W = 925;
  const IMG_H = 400;
  const FEATURED_W = 880;
  const IMG_H_FEATURED = 520;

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
        img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/05/FB_Web-43-1400x788.jpg.webp",
        bookUrl: "#book-1",
      },
      {
        dateLabel: "6th September, 10PM",
        title: "Skyline Saturdays |",
        subtitle: "SHOUSE | The Penthouse",
        img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/06/FB-WEB-3-1-1400x788.jpg.webp",
        bookUrl: "#book-2",
      },
      {
        dateLabel: "13th September, 9PM",
        title: "Sunset Sessions",
        subtitle: "Live at The Deck",
        img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/06/FB_Web-36-1400x788.jpg.webp",
        bookUrl: "#book-3",
      },
      {
        dateLabel: "20th September, 8PM",
        title: "Acoustic Night",
        subtitle: "with Indie Stars",
        img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/07/FB_Web-10-1400x788.jpg.webp",
        bookUrl: "#book-4",
      },
    ],
    []
  );

  const featured = useMemo(
    () => ({
      headingLeft: "PACHA ICONS",
      headingRight: "At FIVE LUXE",
      dateLabel: "17th October, 7 PM (Doors Open 6 PM)",
      title: "CARL COX | Grand Dubai",
      subtitle: "Season Opening | Playa Pacha",
      img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/06/FB_Web-95-1-1400x788.jpg.webp",
      bookUrl: "#book-featured",
    }),
    []
  );

  const scrollByCard = (dir = 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (CARD_W + GAP), behavior: "smooth" });
  };

  return (
 <section className=" w-full bg-white">
  {/* Header */}
  <div className="mx-auto max-w-[1200px] px-4 md:px-6 pt-12 md:pt-16 flex flex-col gap-5">
    <div className="flex items-center justify-between flex-wrap gap-4">{/* +flex-wrap +gap */}
      <div className="flex items-center gap-3">
        <h2 className="text-3xl sm:text-4xl md:text-[7.5rem] font-[Nimbus,system-ui] font-bold tracking-tight leading-[0.95]">
          EVENTS <i className="i-play w-image"></i>
        </h2>
      </div>
      <div className="flex flex-col items-end gap-2 w-full md:w-auto">{/* +w-full md:w-auto */}
        <h2 className="font-[TT Norms Pro] text-base sm:text-lg md:text-[1.5rem] font-normal mb-2 text-right capitalize w-full">
          Immersive Entertainment at FIVE
        </h2>
        <a
          href="#all-events"
          className="hidden md:inline text-xs font-extrabold uppercase tracking-widest"
        >
          All Events <i className="i-play "></i>
        </a>
      </div>
    </div>

    <div className="flex justify-end items-center gap-2 mt-4">
      <button
        className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-sm border border-gray-200 bg-gray-50 transition 
        ${atStart ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"}`}
        onClick={() => scrollByCard(-1)}
        disabled={atStart}
        aria-label="Previous">
        <span className="text-gray-600 text-sm md:text-lg">←</span>
      </button>

      <button
        className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-sm border border-gray-200 bg-gray-50 transition 
        ${atEnd ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-100"}`}
        onClick={() => scrollByCard(1)}
        disabled={atEnd}
        aria-label="Next">
        <span className="text-gray-600 text-sm md:text-lg">→</span>
      </button>
    </div>
  </div>

  {/* Horizontal rail */}
  <div
    ref={railRef}
    className="mx-auto mt-7 px-4 md:px-6 overflow-x-auto md:overflow-x-hidden whitespace-nowrap scroll-smooth no-scrollbar"  
    style={{ paddingLeft: gutter, paddingRight: gutter }}
  >
    {events.map((ev, i) => (
      <article
        key={i}
        className="inline-block align-top bg-white rounded-sm overflow-hidden shadow-[0_0_0_1px_rgba(0,0,0,0.1)] mx-2 md:mx-3 mb-10 
                   max-w-[85vw] sm:max-w-[70vw] md:max-w-none"  
        style={{ width: CARD_W }}
      >
        {/* Content below image */}
        <div className="w-full">
          {/* Date */}
          <div className="bg-black text-white text-[10px] md:text-[12px] font-semibold uppercase tracking-wide px-3 md:px-4 py-2">
            {ev.dateLabel}
          </div>
          {/* Title + Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-3 md:px-4 py-6 md:py-8 border-b">
            <div className="pr-0 sm:pr-3 flex flex-col gap-2 md:gap-3">
              <h3 className="text-2xl md:text-4xl leading-tight">{ev.title}</h3>
              {ev.subtitle && (
                <h3 className="text-2xl md:text-4xl leading-tight">{ev.subtitle}</h3>
              )}
            </div>
            <div className="flex items-center gap-2">
              <a
                href={ev.bookUrl}
                className="inline-flex gap-3 md:gap-5 items-center justify-center bg-black text-white text-sm md:text-xl font-extrabold uppercase tracking-widest px-4 md:px-6 py-2.5 md:py-3"
              >
                Book Now <i className="i-play"></i>
              </a>
              <button
                className="grid place-items-center border bg-green-600 text-white px-3 py-3"
                aria-label="Share">
                <IoLogoWhatsapp className="text-2xl md:text-3xl" />
              </button>
              <button
                className="grid place-items-center border bg-gray-50 px-3 py-3"
                aria-label="WhatsApp">
                <MdOutlineLocalPhone className="text-2xl md:text-3xl" />
              </button>
            </div>
          </div>
        </div>

        {/* Image on top with hover zoom */}
        <div
          className="w-full overflow-hidden group max-h-[48vh] md:max-h-none"  /* ← سقف ارتفاع على الموبايل */
          style={{ height: IMG_H }}
        >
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

  {/* Featured card under the section */}
  <div className="mx-auto max-w-[1200px]  px-4 md:px-6 mt-6 md:mt-10">
    {/* Featured heading row (left & right) */}
    <div className="mb-4 flex items-center justify-between gap-3 flex-wrap">
      <div className="flex items-center gap-3">
        <h2 className="text-4xl md:text-[7.5rem] font-bold tracking-tight leading-[0.95]">
          {featured.headingLeft}
          <span>🍒</span>
        </h2>
      </div>
      <span className="text-lg md:text-2xl text-gray-700">
        {featured.headingRight}
      </span>
    </div>

    {/* Centered featured article */}
    <article
      className="mt-8 md:mt-10   md:max-w-[880px] bg-white rounded-sm overflow-hidden shadow-[0_0_0_1px_rgba(0,0,0,0.1)]  "
     
    >
      {/* Date strip (black) */}
      <div className="w-full bg-black text-white text-[10px] md:text-[12px] font-semibold uppercase tracking-wide px-3 md:px-4 py-2">
        {featured.dateLabel}
      </div>

      {/* Title row + actions */}
      <div className="flex  flex-col sm:flex-row sm:items-center justify-between gap-4 px-3 md:px-4 py-4 md:py-6 border-b">
        <div className="pr-0 sm:pr-3 flex flex-col gap-2">
          <h3 className="text-2xl md:text-3xl leading-tight">{featured.title}</h3>
          <h3 className="text-2xl md:text-3xl leading-tight">{featured.subtitle}</h3>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={featured.bookUrl}
            className="inline-flex gap-3 md:gap-5 items-center justify-center bg-black text-white text-sm md:text-base font-extrabold uppercase tracking-widest px-4 md:px-6 py-2.5 md:py-3"
          >
            Book Now <i className="i-play"></i>
          </a>
          <button
            className="grid place-items-center border bg-green-600 text-white px-3 py-3"
            aria-label="Share">
            <IoLogoWhatsapp className="text-2xl md:text-3xl" />
          </button>
        </div>
      </div>

      {/* Image */}
      <div
        className="w-full overflow-hidden group max-h-[52vh] md:max-h-none"  /* ← سقف ارتفاع للموبايل */
        
      >
        <img
          src={featured.img}
          alt={featured.title}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          loading="lazy"
        />
      </div>
    </article>
  </div>
</section>

  );
}
