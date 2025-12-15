import React from "react";
import Slideshow from "../components/Slideshow";
import {
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="landing"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ================= BACKGROUND SLIDESHOW ================= */}
      <div className="absolute inset-0 z-0">
        <Slideshow />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* ================= HERO CONTENT ================= */}
      <div className="relative z-10 container mx-auto px-6 text-center">

        <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-up">
          NSS VNRVJIET
        </h1>

        <h2 className="text-2xl lg:text-3xl font-semibold text-secondary mb-6 animate-fade-up">
          “Not Me But You”
        </h2>

        <p className="text-gray-200 max-w-2xl mx-auto mb-10 animate-fade-up">
          Personality Development through Community Service
        </p>

        {/* ================= BUTTONS ================= */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center mb-12 animate-fade-up">
          <a
            href="#about"
            className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            Learn More
          </a>

          <a
            href="#contact"
            className="bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            Join as Volunteer
          </a>
        </div>

        {/* ================= SOCIAL ICONS ================= */}
        <div className="animate-fade-up">
          <p className="text-secondary font-medium mb-4 text-lg">
            Follow us on
          </p>

          <div className="flex gap-5 justify-center">
            {[
              { icon: FaInstagram, color: "#E1306C" },
              { icon: FaYoutube, color: "#FF0000" },
              { icon: FaTwitter, color: "#1DA1F2" },
              { icon: FaFacebookF, color: "#1877F2" },
              { icon: FaWhatsapp, color: "#25D366" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  style={{ color: item.color }}
                  className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                >
                  <Icon className="text-xl" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
