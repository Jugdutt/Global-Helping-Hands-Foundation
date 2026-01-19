import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars

const Hero = () => {
  return (
    <section className="bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4 px-4 py-2 text-sm rounded-full bg-[#0B5ED7] text-[#ffffff]"
            >
              Making a Difference Worldwide
            </motion.span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e293b] leading-tight">
              <TypeAnimation
                sequence={["Global Helping Hands Foundation", 1000]}
                speed={50}
                repeat={Infinity}
                cursor={false}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e293b] leading-tight"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="mt-6 text-base sm:text-lg text-gray-700 leading-relaxed max-w-xl"
            >
              Global Helping Hands Foundation is an NGO in India headquartered
              in Delhi. Our organization works towards creating a better India
              by providing basic health, education and empowerment to
              underprivileged children and women in rural villages and
              inaccessible regions of India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#0B5ED7] hover:bg-[#389cff] text-white px-6 py-3 rounded-lg transition shadow-md"
              >
                Learn More
              </motion.button>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(13, 148, 136, 0.05)",
                }}
                whileTap={{ scale: 0.95 }}
                className="border border-teal-600 text-teal-600 px-6 py-3 rounded-lg transition shadow-sm"
              >
                Donate Now
              </motion.button>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <motion.img
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              src="/Main.png"
              alt="Global Helping Hands Foundation Team"
              className="w-full max-w-md sm:max-w-lg lg:max-w-xl rounded-2xl shadow-2xl object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
