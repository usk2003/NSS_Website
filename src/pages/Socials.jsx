import { socialLinks } from "../constants/constants";

export default function Socials() {
  return (
    <section className="min-h-screen pt-32 pb-20 bg-gray-50">
      <div className="container mx-auto px-4">

        {/* PAGE HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[#31468e] mb-4">
            Connect With NSS VNRVJIET
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Follow us on social media to stay updated with our events,
            activities, and community initiatives.
          </p>
        </div>

        {/* SOCIAL CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {socialLinks.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center transition-transform hover:scale-105"
              >
                <div
                  className="w-16 h-16 flex items-center justify-center rounded-full mb-4"
                  style={{ backgroundColor: item.color }}
                >
                  <Icon className="text-white text-3xl" />
                </div>

                <h3 className="text-xl font-bold mb-2">
                  {item.name}
                </h3>

                <p className="text-gray-600 text-sm">
                  Follow NSS VNRVJIET on {item.name}
                </p>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
