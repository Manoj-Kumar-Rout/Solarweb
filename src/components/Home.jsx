import { motion } from "framer-motion";

const Home = () => {
  return (
    <section className="min-h-[80vh] sm:min-h-[85vh] md:min-h-screen bg-[url('https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center flex flex-col justify-center items-center text-white text-center px-4 sm:px-8 md:px-16">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 drop-shadow-lg"
      >
        Powering a Sustainable Future
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 max-w-xs sm:max-w-lg md:max-w-xl lg:max-w-2xl drop-shadow"
      >
        Clean, renewable energy for homes and businesses
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.08 }}
        className="bg-green-600 px-6 sm:px-8 lg:px-10 py-2.5 sm:py-3.5 lg:py-4 rounded-full text-base sm:text-lg lg:text-xl font-semibold shadow-lg hover:bg-green-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-400"
      >
        Get a Free Quote
      </motion.button>
    </section>
  );
};

export default Home;
