import React from "react";

export default function SensesSection() {
  const tiles = [
    {
      title: "ROOMS",
      href: "#rooms",
      img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/01/STAY-min-768x979.png.webp",
    },
    {
      title: "EAT & DRINK",
      href: "#eat",
      img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/01/EAT-AND-DRINK-min-768x979.png.webp",
    },
    {
      title: "PLAY",
      href: "#play",
      img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/01/PLAY-min-768x979.png.webp",
    },
    {
      title: "RELAX",
      href: "#relax",
      img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/01/RELAX-min-768x979.png.webp",
    },
  ];

  return (
    <section className="w-full py-10 bg-white">
      <div className="mx-auto max-w-[1400px] px-4 md:px-6 pt-10">
        {/* Top heading with border */}
        <div className="border-t border-black/30 pt-3">
          <h2 className="text-5xl font-bold uppercase leading-tight tracking-tight">
            Rediscover
            <br  /> <span className="md:ml-1">Your Senses</span>
          </h2>
        </div>

        {/* Tiles Row */}
        <div className=" py-[5rem] grid grid-cols-2 gap-4 md:grid-cols-4">
          {tiles.map((t, i) => (
            <a
              key={i}
              href={t.href}
              className="group block"
            >
              <div className="relative  w-full overflow-hidden border border-black/20">
                <img
                  src={t.img}
                  alt={t.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-2xl font-bold uppercase tracking-wider">{t.title }  <i className="i-play w-image"></i></span>
                
              </div>
            </a>
          ))}
        </div>

        {/* Sustainable Indulgence block */}
        <div className="mt-10">
          <h3 className="md:text-5xl font-bold uppercase tracking-tight ">
            Sustainable Indulgence
          </h3>

          <div className="grid gap-6 md:grid-cols-2 mt-10">
            {/* Left big image */}
            <div className="overflow-hidden border  w-[800px]  border-black/20">
              <img
                src="https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/01/ESG-PALM-768x589.png.webp"
                alt="Resort Pool"
                className="h-[700px] w-full object-cover transition-transform duration-500 hover:scale-105"
                
                loading="lazy"
              />
            </div>

            {/* Right details list */}
            <div className="text-[13px] leading-6 flex justify-end">
              <div className="space-y-3">
                <Detail k="AWARD" v="Sustainability & Luxury Resorts winner" />
                <Detail k="LEED (DESIGN)" v="Gold Certified" />
                <Detail k="SOLAR" v="Rooftop panels powering energy demand" />
                <Detail k="WATER" v="Condensate recovery system" />
                <Detail k="RECYCLING" v="Zero-waste initiative with onsite composting" />
              </div>

              <a
                href="#read-more"
                className="mt-4 inline-flex items-center gap-2 border-b border-black pb-0.5 text-[12px] font-extrabold uppercase tracking-wider hover:opacity-80"
              >
                Read More <i className="i-play"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Detail({ k, v }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3">
      <span className="font-extrabold uppercase tracking-wide text-black/80">{k}</span>
      <span className="opacity-90">{v}</span>
    </div>
  );
}
