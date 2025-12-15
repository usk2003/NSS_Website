import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";


// ICONS
import {
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaFacebookF,
} from "react-icons/fa";

// LOGOS
import nssLogo from "../assets/logos/nss-logo.png";
import collegeLogow from "../assets/logos/vnrvjiet-logo-w.png";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const scrollToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary text-white py-12" id="footer">
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ABOUT */}
          <div data-aos="fade-right">
            <h3 className="text-xl font-bold mb-4">NSS VNRVJIET</h3>

            <p className="mb-4 text-gray-200">
              National Service Scheme at VNRVJIET is committed to community
              service and personality development through diverse social initiatives.
            </p>

            <div className="flex items-center gap-4">
              <img src={collegeLogow} alt="VNRVJIET" className="h-12" />
              <span className="h-8 w-px bg-gray-400" />
              <img src={nssLogo} alt="NSS" className="h-12" />
            </div>

            <p className="mt-3 font-bold text-[#c1cfff]">
              Not Me But You
            </p>
          </div>

          {/* QUICK LINKS */}
          <div data-aos="fade-up">
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>

            <div className="grid grid-cols-2 gap-x-6">
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection("landing")} className="hover:text-[#c1cfff]">Home</button></li>
                <li><button onClick={() => scrollToSection("about")} className="hover:text-[#c1cfff]">About</button></li>
                <li><button onClick={() => scrollToSection("our-reach")} className="hover:text-[#c1cfff]">Our Reach</button></li>
                <li><Link to="/history" className="hover:text-[#c1cfff]">History</Link></li>
              </ul>

              <ul className="space-y-2">
                <li><Link to="/events" className="hover:text-[#c1cfff]">Events</Link></li>
                <li><Link to="/gallery" className="hover:text-[#c1cfff]">Gallery</Link></li>
                <li><Link to="/team" className="hover:text-[#c1cfff]">Team</Link></li>
                <li><button onClick={() => scrollToSection("contact")} className="hover:text-[#c1cfff]">Contact</button></li>
              </ul>
            </div>
          </div>

          {/* CONTACT */}
          <div data-aos="fade-left">
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>

            <div className="space-y-4 text-gray-200">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#c1cfff] mt-1" />
                <p>VNRVJIET Campus, Hyderabad, Telangana</p>
              </div>

              <div className="flex items-start gap-3">
                <FaEnvelope className="text-[#c1cfff] mt-1" />
                <p>nss@vnrvjiet.in</p>
              </div>

              <div className="flex items-start gap-3">
                <FaPhoneAlt className="text-[#c1cfff] mt-1" />
                <p>9876543210</p>
              </div>
              
              {/* SOCIAL ICONS */}
              <div className="mt-6">
                <h4 className="font-bold mb-3 text-[#c1cfff]">Follow Us</h4>

                <div className="flex space-x-5 text-xl">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#c1cfff]">
                    <FaInstagram />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#c1cfff]">
                    <FaYoutube />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#c1cfff]">
                    <FaTwitter />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#c1cfff]">
                    <FaFacebookF />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="mt-10 pt-8 border-t border-gray-600 text-center">
          <p className="text-gray-300">
            © 2024 NSS VNRVJIET. All rights reserved.
          </p>

          <p className="mt-2 text-gray-400 text-sm">
            Personality Development through Community Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
