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
    <div className='h-[75vh] w-100'/>
    {/* FOOTER */}
    <footer  id="footer" className="footer-reveal pt-5 relative z-50 bg-white text-black">
      {/* Top Links */}
      <div className="container mx-auto px-6 py-8 grid grid-cols-4 gap-6">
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
        <div className="flex flex-col items-end gap-4">
          <div className="text-right">
            <p>Elevating Luxury</p>
            <p>Redefining Entertainment</p>
          </div>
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

      {/* COME PLAY */}
      <div className="text-center my-6">
        <h2 className="text-5xl font-bold flex items-center justify-center">
          COME PLAY <FiArrowUpRight />

        </h2>
      </div>

      {/* BIG FIVE LOGO */}
      <div className="flex justify-center mt-6">
       <img src="https://palmjumeirah.fivehotelsandresorts.com/wp-content/uploads/2024/11/footer-five.svg" alt="" srcset="" />
      </div>
    </footer>
    </>
  );
}
