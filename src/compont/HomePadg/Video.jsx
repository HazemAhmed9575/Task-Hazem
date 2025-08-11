import React from "react";

function Video() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2025/03/palm_25_brand_no-1440p.mp4"
        autoPlay
        loop
        muted></video>

      <div className="absolute inset-0 bg-black/50 z-10"></div>

      <div className="relative z-20 flex flex-col items-center justify-end h-full pb-12">
        <button className="absolute inset-x-0 top-10/12 flex flex-col justify-center items-center gap-2">
          <span className=" font-bold text-transparent bg-clip-text bg-white/30 backdrop-blur-md drop-shadow-lg text-3xl">
            EXPLORE
          </span>

          <span className="  border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white/30"></span>
        </button>
      </div>
    </div>
  );
}

export default Video;
