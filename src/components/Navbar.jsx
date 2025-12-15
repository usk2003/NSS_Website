import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

// LOGOS
import nssLogo from "../assets/logos/nss-logo.png";
import collegeLogo from "../assets/logos/vnrvjiet-logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("landing");

  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";

  /* ---------------- SCROLL BACKGROUND CHANGE ---------------- */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------------- SCROLLSPY (ACTIVE SECTION) ---------------- */
  useEffect(() => {
    if (!isHome) return;

    const sections = ["landing", "about", "explore", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  /* ---------------- SCROLL TO SECTION ---------------- */
  const scrollToSection = (id) => {
    setOpen(false);

    if (!isHome) {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 350);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  /* ---------------- STYLES ---------------- */
  const navBaseClass =
    "fixed top-0 w-full z-50 transition-all duration-300";

  const navBgClass =
    isHome && !scrolled
      ? "bg-white/95 backdrop-blur shadow-lg"
      : "bg-white/95 backdrop-blur shadow-lg";

  const textColor =
    isHome && !scrolled ? "text-gray-800" : "text-gray-800";

  const linkStyle = (section) =>
    activeSection === section
      ? "text-primary font-bold"
      : `${textColor} hover:text-primary transition`;

  return (
    <header className={`${navBaseClass} ${navBgClass}`}>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">

          {/* LOGOS */}
          <Link to="/" className="flex items-center gap-3">
            <img src={collegeLogo} alt="VNRVJIET" className="h-10 md:h-12" />
            <span className="hidden md:block h-8 w-px bg-gray-300" />
            <img src={nssLogo} alt="NSS" className="h-10 md:h-12" />

            <div className="hidden md:block ml-2 leading-tight">
              <h1 className={`font-bold text-lg text-primary`}>
                NSS VNRVJIET
              </h1>
              <p className="text-secondary text-xs">Not Me But You</p>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("landing")}
              className={linkStyle("landing")}
            >
              Home
            </button>

            <button
              onClick={() => scrollToSection("about")}
              className={linkStyle("about")}
            >
              About
            </button>

            <button
              onClick={() => scrollToSection("explore")}
              className={linkStyle("explore")}
            >
              Explore
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className={linkStyle("contact")}
            >
              Get In Touch
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className={`md:hidden text-2xl ${textColor}`}
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden mt-4 border-t py-4 space-y-4">
            <button
              onClick={() => scrollToSection("landing")}
              className="block w-full text-left"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("explore")}
              className="block w-full text-left"
            >
              Explore
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left"
            >
              Get In Touch
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
