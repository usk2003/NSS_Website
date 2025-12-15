import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Domains = () => {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const domains = [
    {
      title: "Design",
      color: "primary",
      iconBg: "bg-[#f0f4ff]",
      description:
        "Creating visual content, graphics, posters, and digital assets for NSS events and campaigns.",
      iconColor: "text-primary",
    },
    {
      title: "Creative",
      color: "accent",
      iconBg: "bg-[#fff0f0]",
      description:
        "Managing events, planning activities, and developing innovative approaches to community service.",
      iconColor: "text-accent",
    },
    {
      title: "Public Relations",
      color: "primary",
      iconBg: "bg-[#f0f4ff]",
      description:
        "Handling PR activities, managing social media, and communicating NSS initiatives to the public.",
      iconColor: "text-primary",
    },
    {
      title: "Outreach",
      color: "accent",
      iconBg: "bg-[#fff0f0]",
      description:
        "Connecting with communities, identifying service opportunities, and expanding NSS impact.",
      iconColor: "text-accent",
    },
    {
      title: "Treasury",
      color: "primary",
      iconBg: "bg-[#f0f4ff]",
      description:
        "Managing finances, budgeting for events, and ensuring efficient use of resources.",
      iconColor: "text-primary",
    },
    {
      title: "Logistics",
      color: "accent",
      iconBg: "bg-[#fff0f0]",
      description:
        "Coordinating transportation, equipment, and materials needed for NSS activities and events.",
      iconColor: "text-accent",
    },
    {
      title: "Documentation",
      color: "primary",
      iconBg: "bg-[#f0f4ff]",
      description:
        "Recording and archiving NSS activities, creating reports, and maintaining records of service projects.",
      iconColor: "text-primary",
      className: "md:col-span-2 lg:col-span-1 mx-auto",
    },
  ];

  return (
    <section id="domains" className="py-16 pt-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-secondary mb-4">
            Our Domains
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            NSS VNRVJIET operates through seven specialized domains, each
            focusing on different aspects of service and community development.
          </p>
        </div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {domains.map((d, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105 ${
                d.className || ""
              }`}
              data-aos="fade-up"
            >
              <div
                className={`h-3 ${
                  d.color === "primary" ? "bg-primary" : "bg-accent"
                }`}
              ></div>

              <div className="p-6">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto ${d.iconBg}`}
                >
                  {/* Simple icon placeholder */}
                  <span className={`text-3xl ${d.iconColor}`}>★</span>
                </div>

                <h3
                  className={`text-xl font-bold mb-2 text-center ${
                    d.color === "primary" ? "text-primary" : "text-accent"
                  }`}
                >
                  {d.title}
                </h3>

                <p className="text-gray-600 text-center">{d.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Join CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block px-6 py-3 bg-primary text-white rounded-xl hover:bg-secondary transition-colors"
          >
            Join Our Team
          </a>
        </div>
      </div>
    </section>
  );
};

export default Domains;
