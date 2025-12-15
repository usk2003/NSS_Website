import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const timeline = [
  {
    year: "2000: Foundation",
    text: "NSS was established at VNRVJIET to provide students opportunities for constructive social action, civic sense, and leadership.",
    img: "https://placehold.co/400x300?text=NSS+Foundation",
    align: "left",
  },
  {
    year: "2005: Expansion",
    text: "Volunteer base grew rapidly, enabling wider community outreach and larger events across Hyderabad.",
    img: "https://placehold.co/400x300?text=Expansion",
    align: "right",
  },
  {
    year: "2010: Dual Units",
    text: "Two official NSS units were formed, allowing more structured operations and impactful initiatives.",
    img: "https://placehold.co/400x300?text=Dual+Units",
    align: "left",
  },
  {
    year: "2015: Signature Programs",
    text: "Mega Blood Donation Camp, Fist Full of Rice & Wall of Kindness became VNRVJIET NSS flagship activities.",
    img: "https://placehold.co/400x300?text=Signature+Programs",
    align: "right",
  },
  {
    year: "2020–Present: Digital Transformation",
    text: "NSS shifted to digital platforms—online campaigns, fundraisers, and remote education support.",
    img: "https://placehold.co/400x300?text=Digital+Transformation",
    align: "left",
  },
];

const milestones = [
  {
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    ),
    title: "10,000+ Volunteer Hours",
    text: "Achieved in 2018 marking exceptional student participation.",
  },
  {
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
      />
    ),
    title: "1,000+ Blood Donations",
    text: "Milestone achieved through Mega Blood Donation Camps.",
  },
  {
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
      />
    ),
    title: "50+ Awards",
    text: "Recognized at university, state, and national levels.",
  },
];

const testimonials = [
  {
    letter: "R",
    name: "Ruthwik Lee",
    role: "NSS Volunteer (2021–2025)",
    text: `“Being part of NSS VNRVJIET since its early days, I've witnessed its tremendous growth and impact on both students and the community.”`,
  },
  {
    letter: "A",
    name: "Adarsh Narne",
    role: "Alumni, NSS Volunteer (2020–2024)",
    text: `“NSS shaped my leadership skills and social awareness, which continue to influence my professional life.”`,
  },
];

const History = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section id="history" className="py-20 pt-28 bg-secondary/10">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">Our History</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            The journey of NSS at VNRVJIET has been marked by dedication, growth, and community impact.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto mb-20">
          {/* Line */}
          <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-secondary"></div>

          <div className="space-y-24">
            {timeline.map((item, index) => (
              <div key={index} data-aos="fade-up" className="relative">
                <div className="absolute left-1/2 -translate-x-1/2 -mt-3 w-10 h-10 rounded-full bg-primary border-4 border-white flex items-center justify-center text-white font-bold z-10">
                  {index + 1}
                </div>

                {/* Content */}
                <div
                  className={`flex flex-col md:flex-row ${
                    item.align === "right"
                      ? "md:flex-row-reverse"
                      : ""
                  } items-center`}
                >
                  <div className="md:w-1/2 p-6">
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                      <h3 className="text-2xl font-bold text-primary mb-3">
                        {item.year}
                      </h3>
                      <p className="text-gray-700">{item.text}</p>
                    </div>
                  </div>

                  <div className="md:w-1/2 p-6">
                    <img
                      src={item.img}
                      alt={item.year}
                      className="rounded-2xl shadow-lg w-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones */}
        <h3 className="text-2xl font-bold text-secondary text-center mb-10">
          Key Milestones
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {milestones.map((m, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition"
            >
              <div className="flex items-center mb-4">
                <div className="bg-secondary/20 p-3 rounded-full mr-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {m.icon}
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-primary">{m.title}</h4>
              </div>
              <p className="text-gray-700">{m.text}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-secondary text-center mb-10">
            Voices From Our Journey
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                className="bg-gray-50 p-6 rounded-2xl shadow-sm flex"
              >
                <div className="w-12 h-12 bg-primary text-white flex items-center justify-center rounded-full mr-4 text-xl font-bold">
                  {t.letter}
                </div>
                <div>
                  <p className="text-gray-700 italic">{t.text}</p>
                  <p className="font-bold text-secondary mt-4">{t.name}</p>
                  <p className="text-sm text-gray-600">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default History;
