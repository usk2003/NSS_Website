import React from "react";
import {
  missionPoints,
  coreValues,
  logos,
  nssLogoInfo,
  nssMottos,
} from "../constants/constants";

const achievements = [
  {
    title: "10,000+ Service Hours",
    text: "Completed annually by our dedicated volunteers across various community initiatives.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    title: "5,000+ Lives Impacted",
    text: "Through blood donation camps, educational initiatives, and community welfare programs.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857"
      />
    ),
  },
  {
    title: "50+ Projects Completed",
    text: "Initiatives addressing education, health, environment, and disaster relief.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
  },
  {
    title: "400+ Active Volunteers",
    text: "Students actively engaged in service throughout the academic year.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1z"
      />
    ),
  },
];


const About = () => {
  return (
    <section id="about" className="py-20 pt-28 bg-secondary/5">
      <div className="container mx-auto px-4">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-20 max-w-4xl mx-auto">

          {/* LOGO + TITLE */}
          <div className="flex items-center justify-center gap-6 mb-6">
            <img
              src={logos.vnrvjiet}
              alt="VNRVJIET Logo"
              className="h-14 md:h-16 w-auto object-contain"
            />

            <h2 className="text-4xl font-bold text-secondary whitespace-nowrap">
              About NSS VNRVJIET
            </h2>

            <img
              src={logos.nss}
              alt="NSS Logo"
              className="h-14 md:h-16 w-auto object-contain"
            />
          </div>

          <div className="w-24 h-1 bg-primary mx-auto mb-8" />

          <p className="text-lg text-gray-700">
            National Service Scheme at VNRVJIET empowers students to contribute
            meaningfully to society while developing their own personalities
            through community service.
          </p>
        </div>

        {/* ================= MISSION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center mb-28 max-w-6xl mx-auto">

          {/* TEXT */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-8">
              Our Mission
            </h3>

            <div className="space-y-6">
              {missionPoints.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="bg-secondary p-3 rounded-full flex-shrink-0">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      {item.icon}
                    </svg>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IMAGE */}
          <div className="flex justify-center md:justify-end">
            <img
              src="https://placehold.co/600x400?text=Community+Service"
              alt="Community Service"
              className="rounded-2xl shadow-xl max-w-full md:max-w-[520px]"
            />
          </div>
        </div>

        {/* ================= CORE VALUES ================= */}
        <div className="mb-28 max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-secondary text-center mb-14">
            Our Core Values
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition"
              >
                <div className="bg-secondary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="h-8 w-8 text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {value.icon}
                  </svg>
                </div>

                <h4 className="text-lg font-bold text-primary text-center">
                  {value.title}
                </h4>
                <p className="text-gray-600 text-center mt-2">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      <section className="bg-white p-10 rounded-2xl shadow-lg max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">

          {/* ================= ABOUT NSS ================= */}
          <div className="bg-secondary/5 rounded-2xl p-8 shadow-sm flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-primary text-center mb-6">
              About NSS
            </h3>

            <div className="text-gray-700 text-justify leading-relaxed space-y-3">
              <p>
                The NSS logo is inspired by the chariot wheel of the Konark Sun
                Temple in Odisha. The wheel has eight spokes representing the 24 hours of a day,
                symbolizing continuous service and the tireless commitment of
                NSS volunteers towards society.
              </p>

              <p>
                <span className="font-semibold">Red</span> represents the energy,
                enthusiasm, and high spirit of NSS volunteers.
              </p>

              <p>
                <span className="font-semibold">Navy Blue</span> represents the vast
                universe, symbolizing the welfare of humanity as a whole.
              </p>
            </div>
          </div>

          {/* ================= NSS LOGO (CENTER) ================= */}
          <div className="bg-secondary/5 rounded-2xl p-8 shadow-sm flex flex-col items-center justify-center text-center">
            <h3 className="text-2xl font-bold text-primary mb-6">
              NSS Logo
            </h3>

            <img
              src={logos.nss}
              alt="NSS Logo"
              className="w-56 h-auto object-contain"
            />
          </div>

          {/* ================= MOTTO ================= */}
          <div className="flex flex-col gap-6">

            <div className="bg-secondary/5 rounded-2xl p-6 shadow-sm text-center flex-1">
              <h4 className="text-lg font-semibold text-secondary mb-2">
                NSS Motto
              </h4>
              <p className="text-xl font-bold text-primary mb-2">
                “Not Me But You”
              </p>
              <p className="text-gray-700 text-sm">
                Emphasizes democratic living and selfless service for societal welfare.
              </p>
            </div>

            <div className="bg-secondary/5 rounded-2xl p-6 shadow-sm text-center flex-1">
              <h4 className="text-lg font-semibold text-secondary mb-2">
                NSS VNRVJIET Motto
              </h4>
              <p className="text-lg font-bold text-primary mb-2">
                Personality Development through Community Service
              </p>
              <p className="text-gray-700 text-sm">
                Community service nurtures leadership, empathy, and social responsibility.
              </p>
            </div>

          </div>

        </div>
      </section>
      {/* ================= OUR REACH ================= */}
      <div className="mt-32 max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-14">
          <h3 className="text-3xl font-bold text-secondary mb-4">
            Our Reach
          </h3>
          <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Making meaningful impact through consistent community service
            and student-led social initiatives.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-center mb-5">
                <div className="bg-secondary rounded-full p-4">
                  <svg
                    className="h-8 w-8 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {item.icon}
                  </svg>
                </div>
              </div>

              <h4 className="text-lg font-bold text-secondary text-center mb-2">
                {item.title}
              </h4>
              <p className="text-gray-700 text-center text-sm">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>


      </div>
    </section>
  );
};

export default About;
