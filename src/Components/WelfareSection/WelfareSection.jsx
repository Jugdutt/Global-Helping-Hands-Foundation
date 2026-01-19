import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars

const WelfareSection = () => {
  const initiatives = [
    {
      title: "Hope Scholarship",
      description:
        "Education is the first step toward a better future. Supporting orphaned and underprivileged children from Class V to XII.",
      images: ["/HopeScholarship-1.png", "/HopeScholarship-2.png"],
    },
    {
      title: "Care for Elders",
      description:
        "Dignity and respect for those who once cared for us. Providing shelters, clothes, and monthly ration kits.",
      image: "/CareForElders.png",
    },
    {
      title: "Health Camps",
      description:
        "Free health camps, including eye check-ups, dental care, and general consultations for the community.",
      image: "/GalleryImages/GalleryImage-7.jpeg",
    },
    {
      title: "Single Women Support",
      description:
        "Empowering single women and protecting futures through education assistance and livelihood support.",
      image: "/SingleWomenChildSupport.png",
    },
  ];
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-white py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1e293b] mb-4">
            Our Welfare Initiatives
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1.5 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg">
            Global Helping Hands Foundation is committed to caring for children,
            healing lives, empowering women, and supporting elders — together
            for health, hope, and dignity.
          </p>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {initiatives.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden flex">
                {item.images ? (
                  item.images.map((img, i) => (
                    <div
                      key={i}
                      className="w-1/2 h-full border-r border-white last:border-r-0 overflow-hidden"
                    >
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        src={img}
                        alt={`${item.title} ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))
                ) : (
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>

              <div className="p-6 flex flex-col grow">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-50">
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center text-sm font-bold text-blue-600 transition-all duration-300"
                  >
                    LEARN MORE <span className="ml-1">→</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WelfareSection;
