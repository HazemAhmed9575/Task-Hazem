import React, { useEffect, useRef, useState } from "react";

export default function HeroStayPlay() {
  const videoRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [revealDone, setRevealDone] = useState(false);

  // ثابتة
  const VIDEO_SRC =
    "https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/03/palm_25_brand_no-1440p.mp4";
  const START_DELAY = 600;
  const GROW_DURATION = 1800;
  const HIDE_DELAY = 2600;
  const PLAYBACK_RATE = 0.85;

  // viewBox 1000x500 ⇒ مركز المثلث
  const CX = 500;
  const CY = 250;

  // تمركز النص حوالين المثلث
  const GAP = 130;       // المسافة يمين/شمال من مركز المثلث
  const BASELINE = 290;  // خط الأساس للنص (Y)
  const FONT_SIZE = 120; // حجم STAY/PLAY

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const setRate = () => {
      try { v.playbackRate = PLAYBACK_RATE; } catch {}
    };

    v.addEventListener("loadeddata", setRate, { once: true });
    v.addEventListener("play", setRate, { once: true });
    if (!v.paused) setRate();

    return () => {
      v.removeEventListener("loadeddata", setRate);
      v.removeEventListener("play", setRate);
    };
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setExpanded(true), START_DELAY);
    const t2 = setTimeout(() => setRevealDone(true), HIDE_DELAY);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <section className="relative h-screen min-h-[560px] w-full overflow-hidden bg-white">
      {/* الفيديو */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* الغطاء الأبيض + الماسك + النص */}
      <svg
        className="absolute inset-0 z-20 h-full w-full"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* الأبيض = يظهر / الأسود = فتحة تكشف الفيديو */}
          <mask id="revealMask" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1000" height="500" fill="white" />
            <g transform={`translate(${CX} ${CY})`}>
              <g
                style={{
                  transform: expanded ? "scale(22)" : "scale(1)",
                  transformOrigin: "0 0",
                  transition: `transform ${GROW_DURATION}ms cubic-bezier(.22,.61,.36,1)`,
                }}
              >
                <polygon points="-70,-45 110,0 -70,45" fill="black" />
              </g>
            </g>
          </mask>
        </defs>

        {/* الغطاء + النص (بيتقصّوا بنفس الماسك) */}
        <g
          mask="url(#revealMask)"
          className={`transition-opacity duration-700 ${revealDone ? "opacity-0" : "opacity-100"}`}
        >
          <rect x="0" y="0" width="1000" height="500" fill="white" />

          {/* STAY / PLAY */}
          <g>
            <text
              x={CX - GAP}
              y={BASELINE}
              textAnchor="end"
              dominantBaseline="alphabetic"
              fontFamily="system-ui, Arial, sans-serif"
              fontWeight="900"
              fontSize={FONT_SIZE}
              letterSpacing="-2"
              fill="#0b0f11"
            >
              STAY
            </text>

            <text
              x={CX + GAP}
              y={BASELINE}
              textAnchor="start"
              dominantBaseline="alphabetic"
              fontFamily="system-ui, Arial, sans-serif"
              fontWeight="900"
              fontSize={FONT_SIZE}
              letterSpacing="-2"
              fill="#0b0f11"
            >
              PLAY
            </text>

            {/* السطر الفرعي */}
            <text
              x={CX + GAP + 8}
              y={BASELINE + 58}
              textAnchor="start"
              fontFamily="system-ui, Arial, sans-serif"
              fontWeight="900"
              fontSize="24"
              letterSpacing="2"
              fill="#0b0f11"
            >
              COME PLAY AT DUBAI’S
            </text>
            <text
              x={CX + GAP + 8}
              y={BASELINE + 92}
              textAnchor="start"
              fontFamily="system-ui, Arial, sans-serif"
              fontWeight="900"
              fontSize="24"
              letterSpacing="2"
              fill="#0b0f11"
            >
              HOTTEST BEACH HOTEL
            </text>
          </g>
        </g>
      </svg>

      {/* EXPLORE – glassy */}
<a
  href="#ticker"
  onClick={(e) => {
    e.preventDefault();
    const section = document.getElementById("ticker");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
  className="absolute left-1/2 -translate-x-1/2 z-[9] text-center uppercase font-bold scale-x-[1.25] md:scale-x-[1.3] text-[clamp(1rem,calc(1rem+0.5*(100vw-23.4375rem)/64.0625),1.5rem)]
             bottom-20 md:bottom-[10.625rem] xl:bottom-[3.75rem] text-white mix-blend-difference cursor-pointer pointer-events-auto"
>
  Explore
  <span className="block h-3 w-[0.6875rem] mx-auto mt-[0.3125rem] bg-current [clip-path:polygon(50%_100%,0_0,100%_0)]" />
</a>





     
    </section>
  );
}
