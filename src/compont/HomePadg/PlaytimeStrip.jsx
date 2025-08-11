import React, { useEffect, useMemo, useRef, useState } from "react";

export default function PlaytimeSection() {
  const CONTAINER_MAX = 1200; 
  const GAP = 28; 
  const CARD_W = 300; 
  const ASPECT = 9 / 16;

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

  const videos = useMemo(
    () => [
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
      { src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/10/Bling2.mp4", 
        img:"https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/06/Logo_Bling-1.svg",
        
        label: "BLING" },
      {
        src: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/10/Social-Pool4.mp4",
        img:"https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/06/Logo_Social_Pool-1.svg",
        label: "THE SOCIAL POOL",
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
    <section className="w-full bg-white py-20">
      <div className="mx-auto max-w-[1200px] ">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-3xl md:text-[44px] font-extrabold tracking-tight">
              IT’S PLAYTIME <i className="i-play w-image"></i>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              className={`p-2 rounded-full ${
                atStart ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
              }`}
              onClick={() => scrollByCard(-1)}
              disabled={atStart}>
              <img
                src="https://palmjumeirah.fivehotelsandresorts.com/wp-content/themes/five-palm-hr/images/svg/dark/arrow-left.svg"
                alt=""
                loading="lazy"
                width="16"
                height="16"
              />
            </button>
            <button
              className={`p-2 rounded-full ${
                atEnd ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
              }`}
              onClick={() => scrollByCard(1)}
              disabled={atEnd}>
              <img
                src="https://palmjumeirah.fivehotelsandresorts.com/wp-content/themes/five-palm-hr/images/svg/dark/arrow-right.svg"
                alt=""
                loading="lazy"
                width="16"
                height="16"
              />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="mx-auto my-8 px-4 md:px-6 overflow-x-hidden whitespace-nowrap scroll-smooth"
        style={{ paddingLeft: gutter, paddingRight: gutter }}>
        {videos.map((video, index) => (
          <div
            key={index}
            className="inline-block  mx-2 md:mx-6 mb-6 relative">
                <div className="flex items-center justify-center ">
                    <img src={video.img} className="h-[88px]" alt=""  />
                </div>
                <div className=" my-5 h-[380px] w-[250px] bg-black text-center">

            <video
              className=" w-100 h-100 object-cover rounded-lg"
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

      <div className="mx-auto max-w-[1200px] px-4 md:px-6 mt-10 md:mt-14 border-t border-black/20 pt-8 grid md:grid-cols-2 gap-10">
        <h3 className="text-3xl md:text-[40px] font-extrabold leading-tight tracking-tight">
          A CELEBRATORY <br className="hidden md:block" /> EXPERIENCE
        </h3>
        <p className="text-[15px] leading-7 opacity-80">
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
