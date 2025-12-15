import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaFacebookF,
} from "react-icons/fa";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 750, once: true });
  }, []);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const submitForm = (e) => {
    e.preventDefault();
    alert("Form submitted! (Backend will be connected later)");
  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 pt-8 pb-16 bg-gray-50"
    >
      <div className="container mx-auto px-4">
        {/* HEADER */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-secondary mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions about NSS VNRVJIET or our activities? We're here to
            help. Fill out the form below and we'll get back to you soon.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
          
          {/* CONTACT INFORMATION */}
          <div
            className="bg-primary text-white p-8 md:w-1/3"
            data-aos="fade-right"
          >
            <h3 className="text-2xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-xl mt-1" />
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p className="text-sm leading-relaxed">
                    VNRVJIET, Hyderabad,
                    <br />
                    Telangana
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaEnvelope className="text-xl mt-1" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-sm">nss@vnrvjiet.in</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaPhoneAlt className="text-xl mt-1" />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-sm">9876543210</p>
                </div>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="mt-14">
              <h4 className="font-semibold mb-4">
                Follow Us
              </h4>
              <div className="flex gap-4 text-xl">
                <FaInstagram className="cursor-pointer hover:text-gray-300 transition" />
                <FaYoutube className="cursor-pointer hover:text-gray-300 transition" />
                <FaTwitter className="cursor-pointer hover:text-gray-300 transition" />
                <FaFacebookF className="cursor-pointer hover:text-gray-300 transition" />
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div
            className="p-8 md:w-2/3"
            data-aos="fade-left"
          >
            <h3 className="text-2xl font-bold text-secondary mb-8">
              Send us a message
            </h3>

            <form
              onSubmit={submitForm}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary"
                required
              />

              <input
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary"
                required
              />

              <input
                type="text"
                placeholder="Subject"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary md:col-span-2"
              />

              <textarea
                rows="5"
                placeholder="Your message..."
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary md:col-span-2 resize-none"
                required
              />

              <button
                type="submit"
                className="md:col-span-2 w-fit px-8 py-3 bg-accent text-white rounded-xl hover:bg-[#6a231d] transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
