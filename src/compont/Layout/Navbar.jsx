import React, { useEffect, useRef, useState } from "react";
import { PiLeafFill } from "react-icons/pi";
import { FaArrowRight } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      const goingDown = y > lastY.current;
      setHidden(goingDown && y > 64 && !open);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => (document.documentElement.style.overflow = "");
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-200 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}>
        <div className="h-[3px] w-full bg-[#2a1923]" />
        <nav className="w-full bg-white">
          <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative h-6 w-8">
                <span
                  className={`absolute left-0 top-1/2 block h-[2px] w-8 -translate-y-1/2 bg-black transition-all duration-200 ${
                    open ? "rotate-45" : "rotate-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 block h-[2px] w-8 -translate-y-1/2 bg-black transition-all duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 block h-[2px] w-8 -translate-y-1/2 bg-black transition-all duration-200 ${
                    open ? "-rotate-45" : "rotate-0"
                  }`}
                  style={{ transformOrigin: "center" }}
                />
              </button>

              <a
                href="#"
                className="flex items-center gap-2 text-sm font-extrabold tracking-wider">
                <span>FIVE</span>
                <svg viewBox="0 0 100 100" className="h-3 w-3 fill-black">
                  <polygon points="0,0 100,50 0,100" />
                </svg>
                <span>PALM JUMEIRAH</span>
              </a>
            </div>

            {!open && (
              <ul className="hidden lg:flex items-center gap-8 text-[13px] font-extrabold tracking-wide">
                {"ROOMS DINE EVENTS RELAX MUSIC SHOP".split(" ").map((i) => (
                  <li key={i}>
                    <a href="#" className="hover:opacity-70">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex items-center gap-4">
              <IconBtn label="Search">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </IconBtn>
              <IconBtn label="Call">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.58 2.6a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l.57-1.24a2 2 0 0 1 2.11-.45c.83.26 1.7.46 2.6.58A2 2 0 0 1 22 16.92z" />
              </IconBtn>

              <PiLeafFill  className="text-2xl text-green-700"/>
            </div>
          </div>
        </nav>
        <div className="h-[1px] w-full bg-black/10" />
      </header>

      <div
        className={`fixed inset-0 z-40 bg-white transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true">
        <div className="mx-auto flex h-full max-w-[1280px] px-4 sm:px-6">
          <div className="relative flex-1 overflow-y-auto py-20 pr-10">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_45%,rgba(0,0,0,0.03)_46%,rgba(0,0,0,0.03)_54%,transparent_55%)] bg-[length:220px_220px]" />

            <div className="relative space-y-6">
              {[
                "ROOMS",
                "DINE",
                "EVENTS",
                "RELAX",
                "FIVE MUSIC",
                "SHOP",
                "FIVE HOTELS & RESORTS",
              ].map((t) => (
                <a
                  key={t}
                  href="#"
                  className="block text-3xl md:text-5xl font-extrabold tracking-tight hover:opacity-70">
                  {t}
                </a>
              ))}

              <hr className="my-6 border-black/20" />

              <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-[15px]">
                <div className="space-y-3">
                  <SubLink>Private Events</SubLink>
                  <SubLink>What's On</SubLink>
                  <SubLink>Come Play Fly</SubLink>
                </div>
                <div className="space-y-3">
                  <SubLink>Sustainability</SubLink>
                  <SubLink>Gallery</SubLink>
                  <SubLink>Contact</SubLink>
                </div>
              </div>
            </div>
          </div>

          <aside className="hidden md:block w-[420px] flex-none py-16 pl-6">
            <div className="h-full w-full border-[10px] border-black/10">
              <img
                src="https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?q=80&w=1200&auto=format&fit=crop"
                className="h-full w-full object-cover"
                alt="Menu promo"
              />
            </div>
          </aside>
        </div>
      </div>


       <div className="fixed bottom-6 right-6 z-50 flex space-x-2">
      {/* Book a Room */}
      <button className="flex items-center bg-black text-white px-4 py-2 space-x-1 border border-gray-700 hover:bg-gray-900 transition-all">
        <span className="font-bold">BOOK A</span>
        <span className="text-pink-400 font-bold ml-1">ROOM</span>
        <FaArrowRight className="ml-2" size={12} />
      </button>

      {/* Book a Table */}
      <button className="flex items-center bg-black text-white px-4 py-2 space-x-1 border border-gray-700 hover:bg-gray-900 transition-all">
        <span className="font-bold">BOOK A</span>
        <span className="text-blue-400 font-bold ml-1">TABLE</span>
        <FaArrowRight className="ml-2" size={12} />
      </button>
    </div>
    </>
  );
}

function IconBtn({ children, label }) {
  return (
    <button aria-label={label} className="p-1 hover:opacity-70">
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2">
        {children}
      </svg>
    </button>
  );
}

function SubLink({ children, href = "#" }) {
  return (
    <a href={href} className="block hover:opacity-70">
      {children}
    </a>
  );
}
