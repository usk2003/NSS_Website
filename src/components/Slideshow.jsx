import React, { useState, useEffect, useRef } from "react";

const slides = [
  "https://placehold.co/1920x1080?text=Mega+Blood+Donation+Camp",
  "https://placehold.co/1920x1080?text=Wall+of+Kindness",
  "https://placehold.co/1920x1080?text=Fist+Full+Of+Rice",
];

const EDGE_THRESHOLD = 80; // px from edge

const Slideshow = () => {
  const [index, setIndex] = useState(1);
  const [transition, setTransition] = useState(true);
  const [showArrows, setShowArrows] = useState(false);

  const containerRef = useRef(null);

  const infiniteSlides = [
    slides[slides.length - 1],
    ...slides,
    slides[0],
  ];

  /* ---------- AUTO SLIDE ---------- */
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  /* ---------- LOOP HANDLING ---------- */
  useEffect(() => {
    if (index === infiniteSlides.length - 1) {
      setTimeout(() => {
        setTransition(false);
        setIndex(1);
      }, 1000);
    }

    if (!transition) {
      setTimeout(() => setTransition(true), 50);
    }
  }, [index, transition, infiniteSlides.length]);

  /* ---------- EDGE DETECTION ---------- */
  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const nearEdge =
      x < EDGE_THRESHOLD ||
      x > rect.width - EDGE_THRESHOLD ||
      y < EDGE_THRESHOLD ||
      y > rect.height - EDGE_THRESHOLD;

    setShowArrows(nearEdge);
  };

  const hideArrows = () => setShowArrows(false);

  /* ---------- MANUAL CONTROLS ---------- */
  const next = () => setIndex((prev) => prev + 1);
  const prev = () => setIndex((prev) => prev - 1);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={hideArrows}
    >
      {/* SLIDES */}
      <div
        className={`flex h-full ${
          transition ? "transition-transform duration-1000 ease-in-out" : ""
        }`}
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {infiniteSlides.map((img, i) => (
          <div key={i} className="min-w-full h-full">
            <img
              src={img}
              alt={`slide-${i}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* LEFT ARROW */}
      {showArrows && (
        <button
          onClick={prev}
          className="
            absolute left-6 top-1/2 -translate-y-1/2 z-20
            w-11 h-11 rounded-full
            bg-black/60 hover:bg-black/80
            text-white text-xl
            transition-opacity
          "
        >
          ❮
        </button>
      )}

      {/* RIGHT ARROW */}
      {showArrows && (
        <button
          onClick={next}
          className="
            absolute right-6 top-1/2 -translate-y-1/2 z-20
            w-11 h-11 rounded-full
            bg-black/60 hover:bg-black/80
            text-white text-xl
            transition-opacity
          "
        >
          ❯
        </button>
      )}
    </div>
  );
};

export default Slideshow;
