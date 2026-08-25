import React, { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SmoothScroll from "./lib/SmoothScroll";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Specs from "./components/Specs";
import Interior from "./components/Interior";
import PerformanceSection from "./components/Performance";
import Collection from "./components/Collection";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => setLoaded(true), []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoaded} />}

      <SmoothScroll>
        {/* page transition reveal after loader */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <CursorGlow />
          <ScrollProgress />
          <Navbar />

          <main>
            <Hero
              onExplore={() => scrollTo("collection")}
              onSpecs={() => scrollTo("performance")}
            />
            <Collection />
            <Specs />
            <Interior />
            <PerformanceSection />
            <Footer />
          </main>
        </motion.div>
      </SmoothScroll>
    </>
  );
}
