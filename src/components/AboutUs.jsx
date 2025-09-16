import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section
      id="about"
      className="scroll-mt-16 sm:scroll-mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-4 sm:px-8 md:px-10 py-12 sm:py-16 md:py-20"
    >
      <motion.img
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        src="https://plus.unsplash.com/premium_photo-1682148026899-d21f17c04e80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className="rounded-xl shadow-lg w-full h-52 sm:h-80 md:h-full object-cover"
        alt="Solar panels"
      />
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-green-600">
          Our Mission
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed">
          We aim to make solar energy accessible and affordable for everyone.
          With years of experience, we deliver sustainable energy solutions to
          homes and businesses worldwide.
        </p>
      </motion.div>
    </section>
  );
};

export default AboutUs;
