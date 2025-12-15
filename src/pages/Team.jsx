import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const MemberCard = ({ img, name, role }) => (
  <div
    className="bg-gray-50 rounded-2xl shadow-md p-6 flex flex-row items-center"
    data-aos="fade-up"
  >
    <div className="w-24 h-24 rounded-full overflow-hidden mr-4">
      <img
        src={img}
        alt={name}
        className="w-full h-full object-cover"
        onError={(e) =>
          (e.target.src = `https://placehold.co/300x300?text=${name}`)
        }
      />
    </div>
    <div>
      <h4 className="text-lg font-bold">{name}</h4>
      <p className="text-gray-600">{role}</p>
    </div>
  </div>
);

const Team = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // ---------- DATA ---------- //

  const facultyLeadership = [
    {
      img: "https://placehold.co/300x300?text=Principal",
      name: "Dr. Principal",
      role: "Principal, VNRVJIET",
    },
    {
      img: "https://placehold.co/300x300?text=Dean",
      name: "Dr. Dean",
      role: "Dean, Student Affairs",
    },
  ];

  const programOfficers = [
    {
      img: "https://placehold.co/300x300?text=NSS Officer 1",
      name: "Dr. Program Officer",
      role: "NSS Program Officer (Unit 1)",
    },
    {
      img: "httpsplacehold.co/300x300?text=NSS Officer 2",
      name: "Dr. Program Officer",
      role: "NSS Program Officer (Unit 2)",
    },
  ];

  const facultyCoordinators = [
    {
      img: "https://placehold.co/300x300?text=Faculty Coordinator 1",
      name: "Prof. Faculty Coordinator",
      role: "NSS Faculty Coordinator",
    },
    {
      img: "https://placehold.co/300x300?text=Faculty Coordinator 2",
      name: "Prof. Faculty Coordinator",
      role: "NSS Faculty Coordinator",
    },
  ];

  const studentPOC = [
    {
      img: "https://placehold.co/300x300?text=Student POC 1",
      name: "Student Contact",
      role: "Student Point of Contact",
    },
    {
      img: "https://placehold.co/300x300?text=Student POC 2",
      name: "Student Contact",
      role: "Student Point of Contact",
    },
  ];

  return (
    <section id="team" className="py-16 pt-28 bg-white">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-secondary mb-4">Our Team</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Committed individuals working together to make a difference through
            community service.
          </p>
        </div>

        {/* Faculty Leadership */}
        <h3 className="text-2xl font-semibold mb-8 text-primary text-center">
          Faculty Leadership
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {facultyLeadership.map((m, idx) => (
            <MemberCard key={idx} {...m} />
          ))}
        </div>

        {/* Program Officers */}
        <h3 className="text-2xl font-semibold mb-8 text-primary text-center">
          NSS Program Officers
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {programOfficers.map((m, idx) => (
            <MemberCard key={idx} {...m} />
          ))}
        </div>

        {/* Faculty Coordinators */}
        <h3 className="text-2xl font-semibold mb-8 text-primary text-center">
          NSS Faculty Coordinators
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {facultyCoordinators.map((m, idx) => (
            <MemberCard key={idx} {...m} />
          ))}
        </div>

        {/* Student Points of Contact */}
        <h3 className="text-2xl font-semibold mb-8 text-primary text-center">
          Points of Contact
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {studentPOC.map((m, idx) => (
            <MemberCard key={idx} {...m} />
          ))}
        </div>

        {/* Domain Teams will come next */}
      </div>
    </section>
  );
};

export default Team;
