import React, { useEffect } from "react";
import Home from "./padgs/Home";
import Footer from "./compont/Layout/Footer";
import Navbar from "./compont/Layout/Navbar";
import Lenis from "@studio-freight/lenis";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div>
      <Navbar />

      <Home />

      <Footer />
    </div>
  );
}

export default App;
