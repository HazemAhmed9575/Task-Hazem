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

function Marquee({ text = "COME PLAY", speed = 55, direction = "left" }) {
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
            className="flex  shrink-0 items-center gap-6 font-bold  uppercase  ">
            {Array.from({ length: 20 }).map((__, j) => (
              <span key={`${i}-${j}`} className="opacity-90">
                {text} <span className="opacity-50">►</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* local styles */}
      <style>{`
        .marquee {
          animation-name: marquee-scroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

function AwardCard({ item }) {
  return (
    <div className=" p-5 ">
      {item.logo ? (
        <img src={item.logo} className=" bg-black object-contain invert " />
      ) : (
        <div className="h-12 w-12 rounded-full border border-white/30" />
      )}
    </div>
  );
}

export default function AwardsMarquee() {
  return (
    <section className="relative w-full">
      <Marquee text="COME PLAY" speed={10} direction="right" />

      <div className="  bg-black">
        <div className="flex ">
          {defaultItems.map((item, idx) => (
            <AwardCard key={idx} item={item} />
          ))}
        </div>
      </div>

      <Marquee text="COME PLAY" speed={10} direction="left" />
    </section>
  );
}
