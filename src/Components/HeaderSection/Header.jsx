import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="top-0 z-50 text-white"
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-3 z-70">
          <motion.img
            whileHover={{ scale: 1.1 }}
            src="/Logo.jpeg"
            alt="Global Helping Hands Foundation"
            className="w-24 h-24 md:w-34 md:h-34 rounded-full object-cover border-2 border-white shadow-md"
          />
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden sm:block text-lg md:text-3xl font-semibold text-shadow-lg text-[#0B5ED7] ml-30 mb-6"
          >
            Global Helping Hands Foundation
          </motion.h1>
        </div>
        <motion.div
          initial={{ x: 100 }}
          animate={{ x: 0 }}
          className="bg-[#0B5ED7] w-[45.5%] -mt-20 -mr-[41.5%] h-40 rounded-l-full sm:block lg:block md:hidden"
        ></motion.div>

        <div className="hidden lg:flex items-center gap-6 text-sm">
          <span className="flex items-center gap-2">
            <FaEnvelope size={20} className="text-white -mt-8" />
            <span className="text-white -mt-8">
              globalhelpinghandsfoundationn@gmail.com
            </span>
          </span>
          <span className="flex items-center gap-2">
            <FaPhoneAlt size={20} className="text-white -mt-8" />
            <span className="text-white -mt-8">+91 9911062692</span>
          </span>
        </div>
      </div>
    </motion.header>
  );
}
