import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import { MapPin, Clock, Car, Camera } from "lucide-react";
import imgPushkar from "figma:asset/99813713810b56205538ec36b70d11a7fe1b3b0d.png";
import imgKota from "figma:asset/59053027d329c646b2d8934f64d1e46acc4e6dfb.png";
import imgBundi from "figma:asset/60cfd2ff96ffb600ef66a4c90bbd1787b6546314.png";

const nearbyPlaces = [
  {
    name: "Pushkar",
    href: "https://www.makemytrip.com/tripideas/places/pushkar",
    image: imgPushkar,
    distance: "145 km",
    duration: "3 hours",
    description:
      "A sacred town famous for its Brahma Temple and annual Camel Fair. The holy Pushkar Lake is surrounded by 52 bathing ghats and numerous temples.",
    highlights: [
      "Brahma Temple (one of the few in the world)",
      "Pushkar Lake and ghats",
      "Colorful bazaars",
      "Annual Pushkar Camel Fair (November)",
    ],
    bestTime: "October to March",
  },
  {
    name: "Kota",
    href: "https://www.makemytrip.com/tripideas/places/kota",
    image: imgKota,
    distance: "240 km",
    duration: "4.5 hours",
    description:
      "Known for its magnificent palaces, gardens, and museums. Kota is situated on the banks of the Chambal River and offers a glimpse into Rajasthan's royal heritage.",
    highlights: [
      "City Palace and Museum",
      "Chambal Garden",
      "Jag Mandir Palace",
      "Garadia Mahadev Temple",
    ],
    bestTime: "October to March",
  },
  {
    name: "Bundi",
    href: "https://www.makemytrip.com/tripideas/places/bundi",
    image: imgBundi,
    distance: "210 km",
    duration: "4 hours",
    description:
      "A hidden gem with stunning step-wells, ornate palaces, and intricate murals. Bundi's picturesque setting inspired Rudyard Kipling's writings.",
    highlights: [
      "Taragarh Fort",
      "Bundi Palace with miniature paintings",
      "Ancient step-wells (baoris)",
      "Sukh Mahal by Jait Sagar Lake",
    ],
    bestTime: "October to March",
  },
];

export default function PlacesNearJaipur() {
  const [ref, isInView] = useInView();

  return (
    <div className="min-h-screen pt-20 bg-[#fffba2]">
     

      <section
        ref={ref}
        className="py-16 sm:py-20 lg:py-24 bg-[rgba(255,250,134,0.52)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-['Jacques_Francois'] text-5xl sm:text-6xl lg:text-7xl text-[#b54300] text-center mb-6"
          >
            Places to Visit near Jaipur
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-['Alice'] text-xl sm:text-2xl text-black text-center mb-16 max-w-3xl mx-auto"
          >
            Extend your journey beyond Jaipur and explore the
            enchanting destinations that surround the Pink City
          </motion.p>

          {/* Places Grid */}
          <div className="space-y-12">
            {nearbyPlaces.map((place, index) => (
              <motion.div
                key={place.name}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: index * 0.2,
                  duration: 0.6,
                }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Image Section */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                    className="relative h-[400px] lg:h-[570px] overflow-hidden"
                  >
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Place Name Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <h2
                        className="font-['Jacques_Francois'] text-5xl sm:text-6xl text-[#f65d04]"
                        style={{
                          // WebkitTextFillColor: "transparent",
                          WebkitTextStroke: "0.5px white",
                          textShadow: "0px 1px 1px #f65d06",
                        }}
                      >
                        {place.name}
                      </h2>
                    </div>
                  </motion.div>

                  {/* Content Section */}
                  <div className="p-6 lg:p-8 space-y-4">
                    {/* Distance & Duration */}
                    <div className="flex flex-wrap gap-6">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-6 h-6 text-[#f65d04]" />
                        <span className="font-['Amiri'] font-bold text-xl text-[#b54300]">
                          {place.distance} from Jaipur
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Car className="w-6 h-6 text-[#f65d04]" />
                        <span className="font-['Amiri'] font-bold text-xl text-[#b54300]">
                          {place.duration} by car
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="font-['Alice'] text-lg text-black">
                      {place.description}
                    </p>

                    {/* Highlights */}
                    <div>
                      <h3 className="font-['Jacques_Francois'] text-2xl text-[#b54300] mb-3 flex items-center gap-2">
                        <Camera className="w-6 h-6" />
                        Must-See Attractions
                      </h3>
                      <ul className="space-y-1.5">
                        {place.highlights.map(
                          (highlight, i) => (
                            <li
                              key={i}
                              className="font-['Amiri'] text-base text-black flex items-start gap-2"
                            >
                              <span className="text-[#f65d04] mt-1">
                                •
                              </span>
                              {highlight}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>

                    {/* Best Time */}
                    <div className="flex items-center gap-2 bg-[#fffee7] p-4 rounded-xl">
                      <Clock className="w-6 h-6 text-[#f65d04]" />
                      <div>
                        <p className="font-['Amiri'] font-bold text-base text-[#b54300]">
                          Best Time to Visit:
                        </p>
                        <p className="font-['Alice'] text-base text-black">
                          {place.bestTime}
                        </p>
                      </div>
                    </div>

                    {/* Action Button */}
                    <motion.a
                      href={place.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="block w-full bg-[#f65d04] text-white font-['Jacques_Francois'] text-xl py-4 rounded-full shadow-lg hover:bg-[#d94e03] transition-colors duration-300 text-center"
                    >
                      Plan Your Visit
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Tips */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-16 bg-white rounded-3xl shadow-xl p-8"
          >
            <h3 className="font-['Jacques_Francois'] text-3xl sm:text-4xl text-[#b54300] text-center mb-6">
              Travel Tips for Day Trips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-['Alice'] text-base">
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Transportation:
                </strong>{" "}
                Hire a private car or taxi for comfortable day
                trips
              </div>
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Start Early:
                </strong>{" "}
                Leave Jaipur by 7-8 AM to make the most of your
                day
              </div>
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Pack Essentials:
                </strong>{" "}
                Carry water, snacks, sunscreen, and comfortable
                shoes
              </div>
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Local Guides:
                </strong>{" "}
                Consider hiring local guides for deeper insights
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}