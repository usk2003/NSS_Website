import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const quarterData = [
  {
    title: "January to March",
    events: ["Salute Parade", "Saaradhi", "Volunteer Recruitment"],
  },
  {
    title: "April to June",
    events: ["Mega Blood Donation", "Fist Full of Rice", "Wall of Kindness"],
  },
  {
    title: "July to September",
    events: ["Seedball Initiative", "Clay Ganesha", "Appreciation Drive", "NSS Formation Day"],
  },
  {
    title: "October to December",
    events: ["Special Village Camp", "Constitutional Parade", "Plantation Drive"],
  },
];

const eventCards = [
  {
    title: "Special Village 3 Day Camp",
    img: "https://placehold.co/600x400?text=Village+Camp",
    month: "October",
    type: "past",
    desc: "Immersive 3-day rural development camp with sustainable projects.",
  },
  {
    title: "Mega Blood Donation Camp (BDC)",
    img: "https://placehold.co/600x400?text=Blood+Donation",
    month: "March",
    type: "past",
    desc: "Annual blood donation in collaboration with hospitals.",
  },
  {
    title: "Fist Full Of Rice (FFOR)",
    img: "https://placehold.co/600x400?text=FFOR",
    month: "October",
    type: "past",
    desc: "Collecting rice from households and donating to the needy.",
  },
  {
    title: "NSS Formation Day",
    img: "https://placehold.co/600x400?text=NSS+Day",
    month: "September",
    type: "past",
    desc: "Celebration with cultural programs and community initiatives.",
  },
  {
    title: "Constitutional Parade",
    img: "https://placehold.co/600x400?text=Constitutional+Parade",
    month: "Nov 26",
    type: "past",
    desc: "Parade promoting awareness of constitutional values.",
  },
  {
    title: "Salute Parade",
    img: "https://placehold.co/600x400?text=Salute+Parade",
    month: "January",
    type: "past",
    desc: "Republic Day parade demonstrating unity and discipline.",
  },
  {
    title: "Saaradhi",
    img: "https://placehold.co/600x400?text=Saaradhi",
    month: "April",
    type: "upcoming",
    desc: "Inter-college social theme cultural festival.",
  },
  {
    title: "Seedball Initiative",
    img: "https://placehold.co/600x400?text=Seedball",
    month: "August",
    type: "past",
    desc: "Environmental initiative to promote reforestation.",
  },
  {
    title: "Wall of Kindness",
    img: "https://placehold.co/600x400?text=Wall+of+Kindness",
    month: "February",
    type: "upcoming",
    desc: "Donation wall where people give what they can.",
  },
  {
    title: "Clay Ganesha",
    img: "https://placehold.co/600x400?text=Clay+Ganesha",
    month: "September",
    type: "past",
    desc: "Promoting eco-friendly Ganesh idols.",
  },
  {
    title: "VNR For Wayanad",
    img: "https://placehold.co/600x400?text=Wayanad+Relief",
    month: "August",
    type: "past",
    desc: "Disaster relief campaign for flood victims.",
  },
  {
    title: "NSS Appreciation Drive",
    img: "https://placehold.co/600x400?text=Appreciation+Drive",
    month: "September",
    type: "past",
    desc: "Recognizing outstanding volunteers and partners.",
  },
];

const Events = () => {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const filteredEvents =
    filter === "all"
      ? eventCards
      : eventCards.filter((e) => e.type === filter);

  return (
    <section id="events" className="py-20 pt-28 bg-white">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">Our Events</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Discover the various initiatives and events organized by NSS VNRVJIET.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {["all", "past", "upcoming"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-6 py-3 rounded-full shadow-md transition-all duration-300 ${
                filter === tab
                  ? "bg-secondary text-white"
                  : "bg-white text-secondary border border-secondary"
              }`}
            >
              {tab === "all"
                ? "All Events"
                : tab === "past"
                ? "Past Events"
                : "Upcoming Events"}
            </button>
          ))}
        </div>

        {/* Quarterly Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {quarterData.map((q, i) => (
            <div
              key={i}
              data-aos="fade-up"
              className="bg-white rounded-2xl shadow-lg p-6 hover:-translate-y-1 transition"
            >
              <h3 className="text-xl font-bold text-secondary mb-3">
                {q.title}
              </h3>

              <ul className="text-gray-700 space-y-2">
                {q.events.map((ev, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    {ev}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((ev, i) => (
            <div
              key={i}
              data-aos="fade-up"
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 hover:shadow-xl transition"
            >
              <div className="relative h-56">
                <img
                  src={ev.img}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-lg">
                  {ev.month}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-3">
                  {ev.title}
                </h3>
                <p className="text-gray-700 mb-4">{ev.desc}</p>

                <button className="text-primary font-bold flex items-center hover:underline">
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 ml-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="#queries"
            className="inline-block bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            Interested in Participating? Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Events;
