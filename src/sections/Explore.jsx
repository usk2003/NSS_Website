import { Link } from "react-router-dom";
import { exploreItems, socialLinks } from "../constants/constants";

export default function Explore() {
  return (
    <section id="explore" className="py-16 pt-28 bg-gray-50">
      <div className="container mx-auto px-4">

        {/* SECTION HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#31468e] mb-4">
            Explore
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dive deeper into the various aspects of NSS VNRVJIET and stay connected with us.
          </p>
        </div>

        {/* EXPLORE + SOCIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* INTERNAL EXPLORE ITEMS */}
          {exploreItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105"
            >
              <div
                className="h-2"
                style={{ backgroundColor: item.color }}
              />
              <div className="p-6 text-center">
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ color: item.color }}
                >
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </Link>
          ))}
        

        </div>
      </div>
    </section>
  );
}
