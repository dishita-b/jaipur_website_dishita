import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import {
  Clock,
  MapPin,
  Utensils,
  Camera,
  Sunrise,
  ShoppingBag,
  Download,
} from "lucide-react";

const itinerary = [
  {
    day: "Day 1",
    title: "Royal Heritage",
    theme: "Experience the grandeur of Jaipur's royal past",
    activities: [
      {
        time: "9:00 AM",
        activity: "Visit Amber Fort",
        icon: MapPin,
        description:
          "Explore the magnificent hilltop fortress with elephant rides available",
      },
      {
        time: "1:00 PM",
        activity: "Traditional Rajasthani Lunch",
        icon: Utensils,
        description:
          "Savor authentic Dal Baati Churma and other local delicacies",
      },
      {
        time: "3:00 PM",
        activity: "Explore City Palace",
        icon: MapPin,
        description:
          "Tour the royal residence and museums showcasing Rajput heritage",
      },
      {
        time: "6:00 PM",
        activity: "Visit Hawa Mahal",
        icon: Camera,
        description:
          "Capture the iconic 'Palace of Winds' during golden hour",
      },
    ],
  },
  {
    day: "Day 2",
    title: "Cultural Exploration",
    theme:
      "Immerse yourself in Jaipur's vibrant culture and traditions",
    activities: [
      {
        time: "8:00 AM",
        activity: "Sunrise at Jal Mahal",
        icon: Sunrise,
        description:
          "Witness the magical sunrise over the Water Palace",
      },
      {
        time: "10:00 AM",
        activity: "Explore Jantar Mantar",
        icon: MapPin,
        description:
          "Discover the UNESCO World Heritage astronomical observatory",
      },
      {
        time: "2:00 PM",
        activity: "Explore Bapu Bazaar",
        icon: ShoppingBag,
        description:
          "Shop for textiles, jewelry, and handicrafts in vibrant markets",
      },
      {
        time: "8:00 PM",
        activity: "Dinner at Chokhi Dhani",
        icon: Utensils,
        description:
          "Experience Rajasthani village culture with folk performances",
      },
    ],
  },
  {
    day: "Day 3",
    title: "Hidden Gems",
    theme:
      "Discover Jaipur's lesser-known architectural wonders",
    activities: [
      {
        time: "9:00 AM",
        activity: "Visit Panna Meena ka Kund",
        icon: MapPin,
        description:
          "Marvel at the symmetrical stepwell architecture",
      },
      {
        time: "11:00 AM",
        activity: "Gatore ki Chhatriyan",
        icon: MapPin,
        description:
          "Explore the royal cenotaphs with intricate marble carvings",
      },
      {
        time: "3:00 PM",
        activity: "Patrika Gate Photoshoot",
        icon: Camera,
        description:
          "Capture stunning photos at the colorful gateway",
      },
      {
        time: "6:00 PM",
        activity: "Nahargarh Fort Sunset View",
        icon: Sunrise,
        description:
          "End your trip with panoramic city views at sunset",
      },
    ],
  },
];

export default function TravelItinerary() {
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
            Travel Itinerary
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-['Amiri'] text-xl sm:text-2xl lg:text-3xl text-black text-center mb-16 max-w-4xl mx-auto"
          >
            Plan your perfect Jaipur adventure with our curated
            3-day itinerary
          </motion.p>

          {/* Itinerary Days */}
          <div className="space-y-16">
            {itinerary.map((day, dayIndex) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: dayIndex * 0.2,
                  duration: 0.6,
                }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                {/* Day Header */}
                <div className="bg-gradient-to-r from-[#ffd779] to-[#ffbe26] p-8">
                  <h2 className="font-['Jacques_Francois'] text-4xl sm:text-5xl text-black text-center mb-2">
                    {day.day}
                  </h2>
                  <h3 className="font-['Amiri'] font-bold text-2xl sm:text-3xl text-[#b64b03] text-center mb-2">
                    {day.title}
                  </h3>
                  <p className="font-['Alice'] text-lg text-black text-center">
                    {day.theme}
                  </p>
                </div>

                {/* Activities */}
                <div className="bg-[#fffee7] p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {day.activities.map(
                      (activity, actIndex) => (
                        <motion.div
                          key={actIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={
                            isInView ? { opacity: 1, x: 0 } : {}
                          }
                          transition={{
                            delay:
                              dayIndex * 0.2 + actIndex * 0.1,
                            duration: 0.4,
                          }}
                          whileHover={{ scale: 1.02, x: 5 }}
                          className="flex gap-4 p-4 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all duration-300"
                        >
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-[#f65d04] flex items-center justify-center">
                              <activity.icon className="w-6 h-6 text-white" />
                            </div>
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Clock className="w-5 h-5 text-[#b54300]" />
                              <p className="font-['Amiri'] font-bold text-lg text-[#b54300]">
                                {activity.time}
                              </p>
                            </div>
                            <h4 className="font-['Amiri'] font-bold text-xl text-black mb-1">
                              {activity.activity}
                            </h4>
                            <p className="font-['Alice'] text-sm text-gray-700">
                              {activity.description}
                            </p>
                          </div>
                        </motion.div>
                      ),
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-16 bg-white rounded-3xl shadow-xl p-8"
          >
            <h3 className="font-['Jacques_Francois'] text-3xl sm:text-4xl text-[#b54300] text-center mb-6">
              Travel Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-['Alice'] text-base">
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Best Time to Visit:
                </strong>{" "}
                October to March for pleasant weather
              </div>
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Getting Around:
                </strong>{" "}
                Hire a private car or use auto-rickshaws
              </div>
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Dress Code:
                </strong>{" "}
                Modest clothing recommended for temples
              </div>
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Photography:
                </strong>{" "}
                Some monuments charge extra for cameras
              </div>
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Local Cuisine:
                </strong>{" "}
                Don't miss Dal Baati Churma and Ghevar
              </div>
              <div className="p-4 rounded-xl bg-[#fffee7]">
                <strong className="text-[#b54300]">
                  Shopping:
                </strong>{" "}
                Bargain at local markets for best prices
              </div>
            </div>
          </motion.div>

          {/* Download Itinerary Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="text-center mt-12"
          >
            <motion.a
              href="https://drive.google.com/uc?export=download&id=1w0vrzP12D0ivm5QisRrJ2cbY5GL_jWXo"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-[#f65d04] text-white font-['Jacques_Francois'] text-base px-8 py-4 rounded-full shadow-lg hover:bg-[#C74600] transition-colors duration-300"
            >
              <Download className="w-6 h-6" />
              Download Full Itinerary PDF
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}