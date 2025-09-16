import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky w-full top-0 z-50 bg-gray-600">
      <nav className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <div className="text-2xl font-semibold text-white">Solar</div>
        <button
          className="sm:hidden text-white focus:outline-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 7h20M4 14h20M4 21h20" />
          </svg>
        </button>
        <ul
          className={`flex-col sm:flex-row flex gap-6 sm:gap-8 text-md text-white absolute sm:static top-16 left-0 w-full sm:w-auto bg-gray-600 sm:bg-transparent transition-all duration-300 ${
            open ? "flex" : "hidden sm:flex"
          }`}
        >
          <li>
            <a href="#about" className="block py-2 px-4 hover:text-green-400">
              About Us
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="block py-2 px-4 hover:text-green-400"
            >
              Services
            </a>
          </li>
          <li>
            <a href="#contact" className="block py-2 px-4 hover:text-green-400">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
