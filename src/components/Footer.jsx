import { motion } from "framer-motion";
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white text-center py-5 sm:py-6 md:py-8 px-4">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <span className="text-sm sm:text-base">
          © 2025 SolarCo. All rights reserved.
        </span>
      </motion.p>
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-3 sm:mt-4">
        <a className="text-sm sm:text-base hover:text-green-400" href="#">
          Facebook
        </a>
        <a className="text-sm sm:text-base hover:text-green-400" href="#">
          X
        </a>
        <a className="text-sm sm:text-base hover:text-green-400" href="#">
          Instagram
        </a>
        <a className="text-sm sm:text-base hover:text-green-400" href="#">
          LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;
