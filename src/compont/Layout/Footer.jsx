import { useState, useEffect } from "react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube, FaSpotify, FaTripadvisor, FaTiktok } from "react-icons/fa";
import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

export default function Footer() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
 <>
  <div className="h-[75vh] w-full  " />

  <footer id="footer" className="footer-reveal  pt-5 relative z-50 bg-white text-black">
    {/* ===== Mobile layout (exactly like the screenshot) ===== */}
    <div className="container mx-auto pb-17 sm:px-6 py-9 md:hidden">
      {/* Clock */}
      <div className="text-center font-extrabold text-3xl leading-none mb-5">
        {time.toLocaleTimeString()}
      </div>

      {/* Social icons */}
      <div className="flex justify-center gap-4 text-2xl mb-6">
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaLinkedinIn /></a>
        <a href="#"><FaYoutube /></a>
        <a href="#"><FaSpotify /></a>
        <a href="#"><FaTripadvisor /></a>
        <a href="#"><FaTiktok /></a>
      </div>

      {/* Tagline */}
      <div className="text-center mb-8">
        <p className="font-medium">Elevating Luxury</p>
        <p className="font-medium">Redefining Entertainment</p>
      </div>

      {/* Primary links (2 columns) */}
      <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-center mb-10">
        <div className="flex flex-col gap-2">
          <a href="#">About FIVE</a>
          <a href="#">In the Press</a>
          <a href="#">Trade Partners</a>
          <a href="#">Awards</a>
        </div>
        <div className="flex flex-col gap-2">
          <a href="#">Careers</a>
          <a href="#">Culture</a>
          <a href="#">FAQs</a>
        </div>
      </div>

      {/* Secondary links (2 columns, lighter) */}
      <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-center text-gray-500 mb-8">
        <div className="flex flex-col gap-2">
          <a href="#">Contact</a>
          <a href="#">Cookies</a>
          <a href="#">Sitemap</a>
        </div>
        <div className="flex flex-col gap-2">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>

      {/* COME PLAY */}
      <div className="text-center my-6">
        <h2 className="text-xl font-extrabold uppercase tracking-[0.15em] flex items-center justify-center gap-2">
          COME PLAY <FiArrowUpRight />
        </h2>
      </div>

      {/* BIG FIVE LOGO */}
      <div className="flex justify-center mt-6">
        <img
          src="https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/11/footer-five.svg"
          alt="FIVE"
          referrerPolicy="no-referrer"
          className="w-full max-w-[260px] h-auto"
        />
      </div>
    </div>

    {/* ===== Desktop / tablet layout (keeps your original 4 columns) ===== */}
    <div className="container mx-auto px-6  hidden md:grid-cols-4   md:block">
     
      <div className="flex justify-between items-start gap-6">


 <div className="flex flex-col gap-2">
        <a href="#">About FIVE</a>
        <a href="#">In the Press</a>
        <a href="#">Trade Partners</a>
        <a href="#">Awards</a>
      </div>
      <div className="flex flex-col gap-2">
        <a href="#">Careers</a>
        <a href="#">Culture</a>
        <a href="#">FAQs</a>
      </div>
      <div className="flex flex-col gap-2">
        <a href="#">Contact</a>
        <a href="#">Terms & Conditions</a>
        <a href="#">Cookies</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Sitemap</a>
      </div>
        <div className="text-right">
          <p>Elevating Luxury</p>
          <p>Redefining Entertainment</p>
        </div>
      <div className="flex flex-col items-end gap-4">
        <div className="font-bold text-lg">
          {time.toLocaleTimeString()}
        </div>
        <div className="flex gap-3 text-xl">
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaYoutube /></a>
          <a href="#"><FaSpotify /></a>
          <a href="#"><FaTripadvisor /></a>
          <a href="#"><FaTiktok /></a>
        </div>
      </div>

      </div>
    {/* COME PLAY + Logo for desktop too (keeps same) */}
    <div className="text-center mt-20  px-4">
      <h2 className="text-2xl md:text-5xl font-bold flex items-center justify-center gap-2">
        COME PLAY <FiArrowUpRight />
      </h2>
    </div>
     <div className="flex mt-6 justify-center ">
       <img src="https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/11/footer-five.svg" alt="" srcset="" />
      </div>
    </div>

  </footer>
</>

  );
}
