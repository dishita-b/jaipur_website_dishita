import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import imgPatrikaGate from "figma:asset/a6a5b5bdbf5de11291dbeeb0704b33873c0f7dd9.png";
import imgHawaMahal from "figma:asset/3d10c6cb56f2f08919c153b7b8b4dc038426f9b8.png";
import imgAmberPalace from "figma:asset/dcdbb8458a32fbc534b69c4d59c9811e98220387.png";
import imgCityPalace from "figma:asset/2bab45685ca4429f3d5e074ec7cc5f564c8cba1f.png";
import imgPannaMeena from "figma:asset/fd59ce91af634991750edb3b5c4290228e26b800.png";
import imgGaitore from "figma:asset/9ba1e03d82020337089d6d686c32329ca2fc461c.png";
import imgJalMahal from "figma:asset/8d0fc462a63b9ce5b2b7a21a715ea47724b61f1b.png";
import imgJantarMantar from "figma:asset/ccd48d85916b754cc42c2f77e7f04be662abbfed.png";
import imgChokhiDhani from "figma:asset/5bd7be8d6d82c8f9679ffd510c7777d373eec2bd.png";

const places = [
  {
    name: "Patrika Gate",
    image: imgPatrikaGate,
    href: "https://patrikagate.org/",
    description:
      "A stunning multi-colored gate featuring intricate artwork and traditional Rajasthani architecture. Perfect for photography enthusiasts.",
    timings: "Open 24 hours",
    entryFee: "Free",
  },
  {
    name: "Hawa Mahal",
    image: imgHawaMahal,
    href: "https://www.hawa-mahal.com/",
    description:
      "The iconic 'Palace of Winds' with its distinctive honeycomb facade of 953 windows. Built in 1799 for royal ladies to observe street life.",
    timings: "9:00 AM - 5:00 PM",
    entryFee: "₹50 (Indians), ₹200 (Foreigners)",
  },
  {
    name: "Amber Palace",
    image: imgAmberPalace,
    href: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/amber-fort",
    description:
      "A magnificent hilltop fort-palace with stunning courtyards, halls, and mirror work. Experience the royal grandeur of Rajput architecture.",
    timings: "8:00 AM - 6:00 PM",
    entryFee: "₹100 (Indians), ₹500 (Foreigners)",
  },
  {
    name: "City Palace",
    image: imgCityPalace,
    href: "https://citypalace.org/",
    description:
      "A sprawling palace complex blending Mughal and Rajasthani architecture. Home to museums showcasing royal artifacts and textiles.",
    timings: "9:30 AM - 5:00 PM",
    entryFee: "₹200 (Indians), ₹700 (Foreigners)",
  },
  {
    name: "Panna Meena Ka Kund",
    image: imgPannaMeena,
    href: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur/panna-meena-ka-kund",
    description:
      "An ancient stepwell featuring symmetrical staircases creating mesmerizing geometric patterns. A truly hidden architectural gem worth discovering.",
    timings: "6:00 AM - 6:00 PM",
    entryFee: "Free",
  },
  {
    name: "Gaitore Ki Chhatriyan",
    image: imgGaitore,
    href: "https://www.rajasthancab.com/blog/gatore-ki-chhatriyan-jaipur",
    description:
      "Royal cenotaphs of Jaipur's beloved rulers, featuring remarkably intricate marble carvings and beautifully peaceful gardens. A truly serene and tranquil historical site.",
    timings: "9:00 AM - 5:00 PM",
    entryFee: "₹50 (Indians), ₹150 (Foreigners)",
  },
  {
    name: "Jal Mahal",
    image: imgJalMahal,
    href: "https://www.tourism.rajasthan.gov.in/jal-mahal.html",
    description:
      "The magical 'Water Palace' appears to float serenely on the tranquil waters of Man Sagar Lake. Best viewed at sunrise or sunset, it offers a breathtaking backdrop for stunning photography.",
    timings: "Open 24 hours (viewing from outside)",
    entryFee: "Free (viewing from lakeside)",
  },
  {
    name: "Jantar Mantar",
    image: imgJantarMantar,
    href: "https://www.tourism.rajasthan.gov.in/jantar-mantar.html", 
    description:
      "A remarkable UNESCO World Heritage astronomical observatory featuring the world's largest stone sundial and 19 unique architectural instruments built to measure celestial bodies.",
    timings: "9:00 AM - 5:00 PM",
    entryFee: "₹50 (Indians), ₹200 (Foreigners)",
  },
  {
    name: "Chokhi Dhani",
    image: imgChokhiDhani,
    href: "https://chokhidhani.com/village-fair-restaurant-jaipur/", 
    description:
      "An authentic Rajasthani village resort which offers traditional cuisine, folk performances, camel rides, and cultural experiences.",
    timings: "5:00 PM - 11:00 PM",
    entryFee: "₹700-₹1200 (includes dinner and activities)",
  },
];

export default function PlacesToExplore() {
  const [ref, isInView] = useInView();

  return (
    <div className="min-h-screen pt-20 bg-[#fffba2]">
      <section ref={ref} className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-['Jacques_Francois'] text-5xl sm:text-6xl lg:text-7xl text-[#b54300] text-center mb-6"
          >
            Places to Explore
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-['Alice'] text-xl sm:text-2xl text-black text-center mb-12 max-w-3xl mx-auto"
          >
            Discover the magnificent landmarks and hidden
            treasures that make Jaipur a timeless destination
          </motion.p>

          {/* Places Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {places.map((place, index) => (
              <motion.div
                key={place.name}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6,
                }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden"
              >
                {/* Image Container */}
                <div className="relative bg-[rgba(255,190,38,0.62)] p-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="rounded-2xl overflow-hidden shadow-md"
                  >
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-[360px] object-cover"
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-['Jacques_Francois'] text-2xl sm:text-2xl text-[#B54300] text-center">
                    {place.name}
                  </h3>

                  <p className="font-['Alice'] text-base text-black">
                    {place.description}
                  </p>

                  <div className="space-y-2 text-sm font-['Amiri'] text-[#b54300]">
                    <p>
                      <strong>Timings:</strong> {place.timings}
                    </p>
                    <p>
                      <strong>Entry Fee:</strong>{" "}
                      {place.entryFee}
                    </p>
                  </div>

                  <motion.a
                    href={place.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="block w-full bg-[#f65d04] text-white font-['Jacques_Francois'] text-xl py-3 rounded-full shadow-md hover:bg-[#d94e03] transition-colors duration-300 text-center"
                  >
                    Learn More
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}