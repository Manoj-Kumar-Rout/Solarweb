import { motion } from "framer-motion";

const cards = [
  {
    title: "Residential Solar",
    body: "Custom rooftop systems for homes with monitoring and warranties.",
  },
  {
    title: "Commercial Solar",
    body: "Scalable solutions to reduce operating costs and emissions.",
  },
  {
    title: "Maintenance & Support",
    body: "Inspections, cleaning, performance tuning, and rapid repairs.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="bg-gray-100 py-12 sm:py-16 md:py-20 text-center"
    >
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-8">
        Our Services
      </h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="flex items-center justify-center"
            style={{ perspective: 1200 }}
          >
            <motion.div
              whileHover={{ rotateY: 180 }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 15,
              }}
              className="relative w-full h-64 sm:h-72 lg:h-80 bg-white shadow-lg rounded-2xl text-center"
              style={{ transformStyle: "preserve-3d" }}
              tabIndex={0}
              aria-label={card.title}
            >
              {/* Front Side */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-6"
                style={{ backfaceVisibility: "hidden" }}
              >
                <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-green-700 mb-2">
                  {card.title}
                </h3>
                <span className="text-gray-500 text-sm sm:text-base lg:text-lg">
                  Hover to see details
                </span>
              </div>
              {/* Back Side */}
              <div
                className="absolute inset-0 flex items-center justify-center rounded-2xl p-6 bg-green-600 text-white"
                style={{
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                }}
              >
                <p className="text-base sm:text-lg lg:text-xl">{card.body}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
