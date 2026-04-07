import { motion } from "motion/react";
import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen pt-20 bg-[#fffba2] flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-['Jacques_Francois'] text-9xl text-[#f65d04] mb-4">
            404
          </h1>
          <h2 className="font-['Jacques_Francois'] text-4xl sm:text-5xl text-[#b54300] mb-6">
            Page Not Found
          </h2>
          <p className="font-['Alice'] text-xl text-black mb-8">
            Oops! Looks like you've wandered off the royal path. The page you're
            looking for doesn't exist in our Pink City.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#f65d04] text-white font-['Jacques_Francois'] text-xl px-8 py-4 rounded-full shadow-lg hover:bg-[#d94e03] transition-colors duration-300 flex items-center gap-2"
              >
                <Home className="w-6 h-6" />
                Go Home
              </motion.button>
            </Link>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.history.back()}
              className="bg-[#ffbe26] text-[#8c1717] font-['Jacques_Francois'] text-xl px-8 py-4 rounded-full shadow-lg hover:bg-[#ffd779] transition-colors duration-300 flex items-center gap-2"
            >
              <ArrowLeft className="w-6 h-6" />
              Go Back
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
