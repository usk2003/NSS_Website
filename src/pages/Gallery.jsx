import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const galleryData = [
  {
    title: "Blood Donation Camp",
    date: "March 2024",
    category: "events",
    img: "https://placehold.co/400x300?text=Blood+Donation+Camp",
  },
  {
    title: "Fist Full Of Rice Collection",
    date: "October 2023",
    category: "events",
    img: "https://placehold.co/400x300?text=Fist+Full+Of+Rice",
  },
  {
    title: "Tree Plantation Drive",
    date: "June 2024",
    category: "community",
    img: "https://placehold.co/400x300?text=Tree+Plantation",
  },
  {
    title: "Salute Parade Ceremony",
    date: "January 2024",
    category: "events",
    img: "https://placehold.co/400x300?text=Salute+Parade",
  },
  {
    title: "Special Camp Activities",
    date: "January 2024",
    category: "camps",
    img: "https://placehold.co/400x300?text=Special+Camp",
  },
  {
    title: "Wall of Kindness",
    date: "February 2024",
    category: "community",
    img: "https://placehold.co/400x300?text=Wall+of+Kindness",
  },
  {
    title: "Saaradhi Cultural Program",
    date: "April 2023",
    category: "events",
    img: "https://placehold.co/400x300?text=Saaradhi",
  },
  {
    title: "Clay Ganesha Workshop",
    date: "August 2023",
    category: "community",
    img: "https://placehold.co/400x300?text=Clay+Ganesha",
  },
  {
    title: "Rural Camp Outreach",
    date: "December 2023",
    category: "camps",
    img: "https://placehold.co/400x300?text=Rural+Camp",
  },
  {
    title: "Appreciation Drive",
    date: "September 2023",
    category: "community",
    img: "https://placehold.co/400x300?text=Appreciation+Drive",
  },
  {
    title: "Seedball Initiative",
    date: "July 2023",
    category: "events",
    img: "https://placehold.co/400x300?text=Seedball",
  },
  {
    title: "Educational Outreach",
    date: "November 2023",
    category: "camps",
    img: "https://placehold.co/400x300?text=Educational+Outreach",
  },
];

const Gallery = () => {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const filteredImages =
    filter === "all"
      ? galleryData
      : galleryData.filter((item) => item.category === filter);

  const openLightbox = (index) => {
    setLightbox({ open: true, index });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox({ open: false, index: 0 });
    document.body.style.overflow = "auto";
  };

  const prevImage = () => {
    setLightbox((prev) => ({
      ...prev,
      index:
        (prev.index - 1 + filteredImages.length) % filteredImages.length,
    }));
  };

  const nextImage = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % filteredImages.length,
    }));
  };

  const activeItem = filteredImages[lightbox.index];

  return (
    <section id="gallery" className="py-20 pt-28 bg-blue-100/30">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-secondary mb-4">
            Gallery
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Moments captured during our service and outreach programs.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {["all", "events", "camps", "community"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 rounded-full shadow-md transition-all duration-300 ${
                filter === cat
                  ? "bg-secondary text-white"
                  : "bg-white text-secondary border border-secondary"
              }`}
            >
              {cat === "all"
                ? "All Photos"
                : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              onClick={() => openLightbox(index)}
              className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold">{item.title}</h3>
                <p className="text-white/80 text-sm">{item.date}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox.open && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white hover:text-gray-300"
            >
              ✕
            </button>

            {/* Prev Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 text-white hover:text-gray-300 text-4xl"
            >
              ❮
            </button>

            {/* Main Image */}
            <div
              className="max-w-4xl max-h-[80vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.img}
                alt={activeItem.title}
                className="max-w-full max-h-[80vh] object-contain"
              />
              <h3 className="text-white text-xl font-bold mt-4">
                {activeItem.title}
              </h3>
              <p className="text-gray-300">{activeItem.date}</p>
            </div>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 text-white hover:text-gray-300 text-4xl"
            >
              ❯
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
