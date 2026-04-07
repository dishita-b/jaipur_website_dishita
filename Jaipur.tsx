import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import JaipurIntro from "../components/home/JaipurIntro";
import PlacesToExplore from "../components/home/PlacesToExplore";
import TravelItinerary from "../components/home/TravelItinerary";

export default function Jaipur() {
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { once: true });

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#fffba2] to-[#fffcba]"
      >
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto py-16">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-['Jacques_Francois'] text-[#b54300] mb-6"
          >
            Explore Jaipur
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl sm:text-2xl md:text-3xl font-['Italianno'] text-[#792c00] mb-8"
          >
            Discover the Magnificent Pink City
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg sm:text-xl font-['Alice'] text-black max-w-3xl mx-auto leading-relaxed"
          >
            Immerse yourself in the royal heritage, stunning architecture, and vibrant culture of India's most iconic Pink City. Experience the perfect blend of history, tradition, and modern elegance.
          </motion.p>
        </div>
      </section>

      {/* Jaipur Introduction */}
      <JaipurIntro />

      {/* Places to Explore */}
      <PlacesToExplore />

      {/* Travel Itinerary */}
      <TravelItinerary />
    </div>
  );
}
