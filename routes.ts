import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./pages/Home";
import PlacesToExplore from "./pages/PlacesToExplore";
import TravelItinerary from "./pages/TravelItinerary";
import PlacesNearJaipur from "./pages/PlacesNearJaipur";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "places-to-explore", Component: PlacesToExplore },
      { path: "travel-itinerary", Component: TravelItinerary },
      { path: "places-near-jaipur", Component: PlacesNearJaipur },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);