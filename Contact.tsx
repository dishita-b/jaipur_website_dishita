import { useState } from "react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import {
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { Link } from "react-router";
import { SiBehance } from "react-icons/si";

export default function Contact() {
  const [ref, isInView] = useInView();
  const [openIndex, setOpenIndex] = useState(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (mock for now)
    alert(
      "Thank you for your message! We'll get back to you soon.",
    );
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const socialLinks = [
    {
      icon: Instagram,
      label: "Instagram",
      color: "#E4405F",
      handle: "@y.2003kid_z",
      href: "https://www.instagram.com/y.2003kid_z/",
    },
    {
      icon: Facebook,
      label: "Facebook",
      color: "#1877F2",
      handle: "DishitaBarman",
      href: "https://www.facebook.com/DishitaBarman0503",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      color: "#0A66C2",
      handle: "Dishita Barman",
      href: "https://www.linkedin.com/in/dishita-barman5/",
    },
    {
      icon: SiBehance,
      label: "Behance",
      color: "#1769FF",
      handle: "dishitabarman",
      href: "https://www.behance.net/dishitabarman",
    },
  ];

  return (
    <div className="min-h-screen pt-20 bg-[#fffba2]">
      <section ref={ref} className="py-16 sm:py-16 lg:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-['Jacques_Francois'] text-5xl sm:text-6xl lg:text-6xl text-[#B54300] text-center mb-10"
          >
            Get in Touch
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Visit Us & Connect */}
            <div className="space-y-8">
              {/* Visit Us Card */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-[#FFD779] rounded-[40px] shadow-lg p-4"
              >
                <div className="flex items-start gap-4 mb-4">
                  <MapPin className="w-12 h-12 text-[#f65d04] flex-shrink-0" />
                  <div>
                    <h2 className="font-['Jacques_Francois'] text-4xl text-black mb-2">
                      Plan for
                    </h2>
                    <p className="font-['Jacques_Francois'] text-3xl text-black mb-6">
                      Jaipur, Rajasthan, India
                    </p>
                    <p className="font-['Jacques_Francois'] text-xl text-black">
                      The Pink City awaits you with its royal
                      heritage, vibrant culture, and
                      unforgettable experiences.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Connect With Us Card */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-[#FFD779] rounded-[40px] shadow-lg p-4"
              >
                <h2 className="font-['Jacques_Francois'] text-4xl text-black text-center mb-6">
                  Connect With Us
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contents"
                    >
                      <motion.button
                        key={social.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={
                          isInView
                            ? { opacity: 1, scale: 1 }
                            : {}
                        }
                        transition={{
                          delay: 0.6 + index * 0.1,
                          duration: 0.4,
                        }}
                        style={{ backgroundColor: "#FFFEE7" }}
                        whileHover={{
                          scale: 1.05,
                          backgroundColor: social.color,
                          color: "#ffffff",
                          transition: { duration: 0.1 },
                        }}
                        className="rounded-[25px] shadow-md p-6 flex flex-col items-center justify-center gap-3 transition-all duration-100 group"
                      >
                        <social.icon className="w-8 h-8" />
                        <div className="text-center">
                          <span className="font-['Jacques_Francois'] text-lg block">
                            {social.label}
                          </span>
                          <span className="font-['Alice'] text-sm block mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {social.handle}
                          </span>
                        </div>
                      </motion.button>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - FAQ */}
<motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={isInView ? { opacity: 1, x: 0 } : {}}
  transition={{ delay: 0.2, duration: 0.6 }}
  whileHover={{ y: -10 }}
  className="bg-[#FFD779] rounded-[40px] shadow-lg p-8 lg:p-10"
>
  <h2 className="font-['Jacques_Francois'] text-4xl text-black text-center mb-10">
    Frequently Asked Questions
  </h2>

  <div className="space-y-3">
    {[
      { question: "What is the best time to visit Jaipur?", answer: "October to March is ideal — the weather is cool and pleasant, perfect for sightseeing. Summers (April–June) can be very hot, reaching up to 45°C." },
      { question: "How many days are enough for Jaipur?", answer: "2–3 days cover the main attractions comfortably. For a leisurely pace including nearby places like Pushkar or Bundi, plan for 4–5 days." },
      { question: "Is Jaipur safe for solo travelers?", answer: "Yes, Jaipur is generally safe. Stick to well-lit areas at night, use registered autos or app-based cabs, and keep your belongings secure in crowded markets." },
      { question: "What is the best way to get around Jaipur?", answer: "Auto-rickshaws, app-based cabs (Ola, Uber), and pre-booked taxis are convenient. For budget travel, local buses work well. Renting a bike or car is great for exploring at your own pace." },
      { question: "Do I need a guide to visit the monuments?", answer: "Not mandatory, but recommended for historical context. Most major forts and palaces have audio guides available. Hiring a licensed guide enriches your experience with stories and hidden details." },
      { question: "What are the must-try foods in Jaipur?", answer: "Dal Baati Churma, Laal Maas, Ghevar, Pyaaz Kachori, and Masala Chai. Head to Chokhi Dhani for an authentic Rajasthani thali experience." },
    ].map((faq, index) => (
      <div
        key={index}
        className="bg-[#FFFEE7] rounded-[20px] overflow-hidden shadow-md"
      >
        <button
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
          className="w-full flex justify-between items-center px-5 py-4 text-left"
        >
          <span className="font-['Amiri'] text-lg font-bold text-[#b54300]">
            {faq.question}
          </span>
          <motion.span
            animate={{ rotate: openIndex === index ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-[#f65d04] text-xl ml-4 shrink-0"
          >
            ▼
          </motion.span>
        </button>

        <motion.div
          initial={false}
          animate={{
            height: openIndex === index ? "auto" : 0,
            opacity: openIndex === index ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="font-['Alice'] text-base text-black px-5 pb-4">
            {faq.answer}
          </p>
        </motion.div>
      </div>
    ))}
  </div>
</motion.div>
          </div>

          {/* Map or Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-8 text-center"
          >
            <h3 className="font-['Jacques_Francois'] text-3xl text-[#b54300] mb-4">
              Plan Your Visit
            </h3>
            <p className="font-['Alice'] text-lg text-black max-w-3xl mx-auto">
              Whether you're planning a weekend getaway or an
              extended stay, we're here to help make your Jaipur
              experience unforgettable. Reach out to us for
              personalized itineraries, local recommendations,
              and travel assistance.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}