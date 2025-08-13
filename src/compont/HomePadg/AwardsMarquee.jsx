import React from "react";

const defaultItems = [
  {
    logo: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/01/25.11.24-FIVE-WEB-PALM-AWARDS-4-1.svg",
  },
  {
    logo: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/01/25.11.24-FIVE-WEB-PALM-AWARDS-3-1.svg",
  },
  {
    logo: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/01/25.11.24-FIVE-WEB-PALM-AWARDS-2-1.svg",
  },
  {
    logo: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/01/25.11.24-FIVE-WEB-PALM-AWARDS-1-1.svg",
  },
  {
    logo: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/01/25.11.24-FIVE-WEB-PALM-AWARDS-1.svg",
  },
  {
    logo: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/01/whatsonlogo.svg",
  },
  {
    logo: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/05/michelin2025-1.png.webp",
  },
];

function Marquee({ text = "COME PLAY", speed = 0, direction = "left" }) {
  // direction: "left" | "right"
  return (
    <div className="relative w-full overflow-hidden bg-white  text-black ">
      <div
        className="marquee flex whitespace-nowrap "
        style={{
          animationDuration: `${speed}s`,
          animationDirection: direction === "right" ? "reverse" : "normal",
        }}
        aria-hidden="true">
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="flex  shrink-0 items-center gap-10 font-bold  uppercase  ">
            {Array.from({ length: 20 }).map((__, j) => (
              <span
                key={`${i}-${j}`}
                className=" scale-x-[1.25] md:scale-x-[1.3]  ">
                {text} <i className="i-play"></i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AwardsMarquee() {
  return (
    <section id="ticker" className="relative w-full">
      <Marquee text="COME PLAY" speed={9} direction="right" />

      <div className="w-full bg-black flex justify-end">
        <div className="flex bg-black w-full justify-end gap-4 overflow-x-hidden px-4  ">
          {defaultItems.map((item, idx) => (
            <div key={idx} className="shrink-0 snap-center">
              <div
                className=" flex items-center justify-center rounded-xl bg-black w-28 sm:w-36 md:w-44  lg:w-52  xl:w-50  ">
                <img
                  src={item.logo}
                  alt=""
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Marquee text="COME PLAY" speed={9} direction="left" />
    </section>
  );
}
