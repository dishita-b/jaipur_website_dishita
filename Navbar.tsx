import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Places to Explore", path: "/places-to-explore" },
    { name: "Travel Itinerary", path: "/travel-itinerary" },
    { name: "Places Near Jaipur", path: "/places-near-jaipur" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#7b2d00] shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-26 sm:h-26 lg:h-22 pt-2 lg:pt-0 lg:pb-2">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="flex flex-col">
              <motion.span
                className={`font-['Jacques_Francois'] leading-tight transition-colors duration-300 ${
                  isScrolled
                    ? "text-[#f5e6d3]"
                    : location.pathname === '/'
                      ? "text-[#f5e6d3]"
                      : "text-[#B54300]"
                } text-[50px]`}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                Jaipur
              </motion.span>
              <span className={`font-['Jacques_Francois'] leading-tight transition-colors duration-300 ${
                isScrolled
                  ? "text-[#f5e6d3]"
                  : location.pathname === '/'
                    ? "text-[#f5e6d3]"
                    : "text-[#B54300]"
              } text-[16px]`}><span className="">Discover the Royal Soul of Jaipur</span></span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-['Jacques_Francois'] text-lg transition-all duration-300 hover:scale-110 ${
                  isScrolled
                    ? location.pathname === link.path
                      ? "text-[#f5e6d3] font-bold hover:text-[#FFFBA2]"
                      : "text-[#f5e6d3] hover:text-[#FFFBA2]"
                    : location.pathname === '/'
                      ? location.pathname === link.path
                        ? "text-white font-bold hover:text-white"
                        : "text-[#f5e6d3] hover:text-white"
                      : location.pathname === link.path
                        ? "text-[#B54300] font-bold hover:text-[#F65D04]"
                        : "text-[#B54300] hover:text-[#F65D04]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className={`h-6 w-6 transition-colors duration-300 ${
                isScrolled
                  ? "text-[#f5e6d3]"
                  : location.pathname === '/'
                    ? "text-[#f5e6d3]"
                    : "text-[#B54300]"
              }`} />
            ) : (
              <Menu className={`h-6 w-6 transition-colors duration-300 ${
                isScrolled
                  ? "text-[#f5e6d3]"
                  : location.pathname === '/'
                    ? "text-[#f5e6d3]"
                    : "text-[#B54300]"
              }`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#FFF3D4] border-t-2 border-[#7B2D00] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block py-3 px-4 rounded-lg font-['Jacques_Francois'] text-lg transition-all duration-300 hover:bg-[#ffd779] hover:translate-x-2 ${
                    location.pathname === link.path
                      ? "bg-[#ffd779] text-[#7B2D00] font-bold"
                      : "text-[#7B2D00]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}