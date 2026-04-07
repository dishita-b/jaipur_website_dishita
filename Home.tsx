import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";
import HeroSection from "../components/home/HeroSection";
import AboutJaipur from "../components/home/AboutJaipur";
import PlacesSection from "../components/home/PlacesSection";
import ItineraryPreview from "../components/home/ItineraryPreview";
import NearbyPlaces from "../components/home/NearbyPlaces";
import ContactPreview from "../components/home/ContactPreview";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutJaipur />
      <PlacesSection />
      <ItineraryPreview />
      <NearbyPlaces />
      <ContactPreview />
    </div>
  );
}
