import { Outlet } from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { useEffect } from "react";

export default function Root() {
  useEffect(() => {
    // Smooth scrolling
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-[#fffba2]">
      <Navbar />
      <Outlet />
      <Footer />
      <ScrollToTop />
    </div>
  );
}