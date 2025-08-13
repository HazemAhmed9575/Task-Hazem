import React from "react";

export default function PressSection() {
  const items = [
    {
      brand: "GQ",
      img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
      title: "FIVE Palm Jumeirah: an oasis of luxury in the heart of Dubai",
      href: "#press-1",
    },
    {
      brand: "Esquire",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
      title: "Dubai’s FIVE is defining high‑energy luxury for the world",
      href: "#press-2",
    },
    {
      brand: "VOGUE",
      img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop",
      title: "Vogue Reviews: FIVE Palm Jumeirah, Dubai",
      href: "#press-3",
    },
    {
      brand: "AGBI",
      img: "https://images.unsplash.com/photo-1554995207-b9cb3b15fcf0?q=80&w=1600&auto=format&fit=crop",
      title: "Dubai hotel developer pins success on green credentials",
      href: "#press-4",
    },
    {
      brand: "Condé Nast Traveller",
      img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop",
      title: "The Best Hotels in Dubai",
      href: "#press-5",
    },
  ];

  return (
    <section className="w-full bg-white pb-20 shadow-[0_4px_6px_-4px_rgba(0,0,0,0.1)] ">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 pt-12 md:pt-16">
        {/* header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-4xl md:text-[56px] font-extrabold tracking-tight">HOT OFF THE PRESS</h2>
          <a href="#view-all" className="text-xs font-extrabold uppercase tracking-widest">View All ▸</a>
        </div>

        {/* cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {items.map((it, i) => (
            <a
              key={i}
              href={it.href}
              className="group block bg-[#171717] text-white shadow-[0_0_0_1px_rgba(0,0,0,0.2)]"
            >
              {/* brand strip */}
              <div className="px-4 pt-4">
                <span className="inline-block rounded bg-white/5 px-2 py-1 text-[13px] font-semibold tracking-wide">
                  {it.brand}
                </span>
              </div>

              {/* image */}
              <div className="mx-4 mt-3 overflow-hidden border border-white/10">
                <img
                  src={it.img}
                  alt={it.brand}
                  className="h-[140px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              {/* title */}
              <div className="px-4 py-5 text-[15px] leading-6">
                {it.title}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
