import { Link } from "react-router";
import {
  Instagram,
  Facebook,
  Linkedin,
  MapPin,
  Phone,
} from "lucide-react";
import { SiBehance } from "react-icons/si";
import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="bg-[#7B2D00] border-t-4 border-[#ffd779]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="font-['Jacques_Francois'] text-3xl text-[#FFD779] mb-4">
              Jaipur
            </h3>
            <p className="font-['Alice'] text-base text-[#F5E6D3]">
              Discover the royal soul of the Pink City.
              Experience the heritage, culture, and beauty of
              Rajasthan's capital.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-['Jacques_Francois'] text-2xl text-[#FFD779] mb-4">
              Quick Links
            </h4>
            <nav className="space-y-2">
              {[
                { name: "Home", path: "/" },
                {
                  name: "Places to Explore",
                  path: "/places-to-explore",
                },
                {
                  name: "Travel Itinerary",
                  path: "/travel-itinerary",
                },
                {
                  name: "Nearby Places",
                  path: "/places-near-jaipur",
                },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block font-['Amiri'] text-lg text-[#F5E6D3] hover:text-[#FFD779] transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-['Jacques_Francois'] text-2xl text-[#FFD779] mb-4">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-[#f65d04] flex-shrink-0 mt-1" />
                <p className="font-['Alice'] text-base text-[#F5E6D3]">
                  Jaipur, Rajasthan, India
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-[#f65d04] flex-shrink-0 mt-1" />
                <p className="font-['Alice'] text-base text-[#F5E6D3]">
                  +91 141 XXX XXXX
                </p>
              </div>
              <a
                href="https://www.behance.net/dishitabarman"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-[#FFD779] transition-colors duration-300"
              >
               
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-['Jacques_Francois'] text-2xl text-[#FFD779] mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4">
              {[
                {
                  icon: Instagram,
                  color: "#E4405F",
                  label: "Instagram",
                  href: "https://www.instagram.com/y.2003kid_z/",
                },
                {
                  icon: Facebook,
                  color: "#1877F2",
                  label: "Facebook",
                  href: "https://www.facebook.com/DishitaBarman0503",
                },
                {
                  icon: Linkedin,
                  color: "#0A66C2",
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/dishita-barman5/",
                },
                {
                  icon: SiBehance,
                  color: "#1769FF",
                  label: "Behance",
                  href: "https://www.behance.net/dishitabarman",
                },
              ].map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contents"
                >
                  <motion.button
                    whileHover={{
                      scale: 1.2,
                      backgroundColor: social.color,
                      rotate: 360,
                    }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.7 }}
                    className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md hover:text-white transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.button>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-[#ffd779] mt-8 pt-8 text-center">
          <p className="font-['Alice'] text-base text-[#F5E6D3]">
            © {new Date().getFullYear()} Jaipur Tourism. All
            rights (& wrongs) reserved. Made with ❤️ by Dishita Barman.
          </p>
        </div>
      </div>
    </footer>
  );
}