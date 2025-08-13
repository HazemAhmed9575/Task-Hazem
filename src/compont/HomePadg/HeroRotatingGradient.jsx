// HeroGradient.jsx
import React from "react";

const defaultItems = [
  {
    title: "PAY 3 STAY 4 OFFER",
    img: "https://palmjumeirah.fivehotelsandresorts.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2025/06/FB-WEB-1.jpg.webp",
  },
  {
    title: "ALL-INCLUSIVE OFFER",
    img: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "FREE HALF <br/> BOARD OFFER",
    img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function HeroGradient({
  heading = `DUBAI’S HOTTEST\nBEACH HOTEL`,
  description = `Luxury rooms and suites. 150-m private beach. Picture perfect pools. Insta-views. Award-winning restaurants. Stunning spa. Our unashamedly luxurious resort has it all!`,
  items = defaultItems,
}) {
  return (
    <section className=" relative flex flex-col  justify-center items-center w-full  text-white">
      <div className="absolute inset-0 -z-10 bg-rotating-linear" />

      <header className="  pt-28 md:pt-36 px-5 md:px-6 text-center">
        <h1 className="mx-auto max-w-[50rem]  tracking-tight text-4xl md:text-6xl lg:text-7xl leading-[1.05] whitespace-pre-line scale-x-[1.25] md:scale-x-[1.3] ">
          {heading}
        </h1>

        <p className="mx-auto max-w-[50rem] text-sm md:text-base  ">
          {description}
        </p>
      </header>
      <strong className="text-center">
        Enjoy complimentary group yoga with all room bookings.
      </strong>

      <div className="mx-auto max-w-[1400px] py-10 px-5 md:px-6 mb-10">
        <div className=" rounded-md bg-transparent md:bg-white md:text-black p-5 md:p-8 shadow-none md:shadow-xl">
          <h2 className=" md:text-black text-[1.75rem] leading-[0.9]  uppercase text-center tracking-wider mb-8 md:mb-10">
            ROOM OFFERS AT FIVE
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {items.map((o, i) => (
              <a
                key={i}
                href="#"
                className="group block text-black  bg-white text-center rounded-md overflow-hidden">
                <div className=" aspect-[515/351]">
                  <img
                    src={o.img}
                    alt={o.title}
                    className=" inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div
                  className=" relative inline-block font-bold uppercase scale-x-[1.25] md:scale-x-[1.3] 
    px-0 pt-5 pb-2  lg:text-[2rem]
    after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-black
    after:w-full after:scale-x-0 after:origin-left after:transition-transform after:duration-300
    hover:after:scale-x-100 hover:after:origin-left
  "
                  onMouseLeave={(e) => {
                    e.currentTarget.classList.add("after:origin-right");
                    e.currentTarget.classList.remove("after:origin-left");
                    setTimeout(() => {
                      e.currentTarget.classList.add("after:origin-left");
                      e.currentTarget.classList.remove("after:origin-right");
                    }, 300);
                  }}
                  dangerouslySetInnerHTML={{ __html: o.title }}></div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
