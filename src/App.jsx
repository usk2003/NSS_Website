import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Landing sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Explore from "./sections/Explore";
import Contact from "./sections/Contact";

// Pages
import History from "./pages/History";
import Team from "./pages/Team";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Domains from "./pages/Domains";
import Socials from "./pages/Socials";

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />   {/* 👈 THIS FIXES YOUR ISSUE */}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Explore />
              <Contact />
            </>
          }
        />

        <Route path="/history" element={<History />} />
        <Route path="/team" element={<Team />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/domains" element={<Domains />} />
        <Route path="/socials" element={<Socials />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
