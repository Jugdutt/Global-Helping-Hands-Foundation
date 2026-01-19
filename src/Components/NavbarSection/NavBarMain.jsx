// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { AnimatePresence } from "framer-motion";

const NavLinks = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/aboutus" },
    { name: "Welfare Projects", path: "/welfareprojects" },
    { name: "Gallery", path: "/gallery" },
    { name: "Donate Us", path: "/donate-us" },
    { name: "Get In Touch", path: "/getintouch" },
  ];

  const getLinkClass = ({ isActive }) =>
    `text-white font-semibold transition-all duration-300 hover:text-blue-200 relative pb-1 ${
      isActive
        ? "after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-white"
        : ""
    }`;

  const getMobileLinkClass = ({ isActive }) =>
    `block text-white font-semibold py-3 border-b border-blue-400/30 transition-colors ${
      isActive ? "bg-blue-800 px-4 rounded-md" : "px-4"
    }`;

  return (
    <nav className="bg-[#0B5ED7] sticky top-0 z-60 shadow-lg -mt-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-center items-center h-14 relative">
          <div className="md:hidden absolute right-4 top-1/2 -translate-y-1/2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="text-white text-3xl focus:outline-none p-2"
              aria-label="Toggle Menu"
            >
              {isOpen ? <HiX /> : <HiMenu />}
            </motion.button>
          </div>
          <ul className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <motion.li
                key={link.path}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <NavLink to={link.path} className={getLinkClass}>
                  {link.name}
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-[#0B5ED7] overflow-hidden"
          >
            <motion.ul
              initial="closed"
              animate="open"
              variants={{
                open: { transition: { staggerChildren: 0.1 } },
                closed: {
                  transition: { staggerChildren: 0.05, staggerDirection: -1 },
                },
              }}
              className="px-4 pt-2 pb-6 space-y-1"
            >
              {links.map((link) => (
                <motion.links
                  key={link.path}
                  variants={{
                    open: { opacity: 1, x: 0 },
                    closed: { opacity: 0, x: -20 },
                  }}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={getMobileLinkClass}
                  >
                    {link.name}
                  </NavLink>
                </motion.links>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavLinks;
