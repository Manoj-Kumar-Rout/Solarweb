import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-16 sm:scroll-mt-20 px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-20 bg-green-50 text-center"
    >
      <motion.h2
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-6 sm:mb-8"
      >
        Get in Touch
      </motion.h2>
      <form className="max-w-md sm:max-w-lg mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Name"
          className="p-3 sm:p-4 border rounded text-sm sm:text-base"
        />
        <input
          type="email"
          placeholder="Email"
          className="p-3 sm:p-4 border rounded text-sm sm:text-base"
        />
        <textarea
          placeholder="Message"
          className="p-3 sm:p-4 border rounded h-28 sm:h-32 md:h-36 text-sm sm:text-base"
        ></textarea>
        <button className="bg-green-600 text-white py-2.5 sm:py-3 rounded-full font-semibold hover:bg-green-700 text-sm sm:text-base">
          Send
        </button>
      </form>
    </section>
  );
};

export default Contact;
