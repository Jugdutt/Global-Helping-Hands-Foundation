import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
const AboutUs = () => {
  const cards = [
    {
      title: "Our Mission",
      image: "/About-3.png",
      text: "Providing education, health support, and empowerment to underprivileged communities for lasting change.",
    },
    {
      title: "Our Vision",
      image: "/GalleryImages/GalleryImage-17.jpeg",
      text: "Creating a better India where everyone has access to healthcare, education, and opportunity.",
    },
    {
      title: "Trust Us",
      image: "/About-1.jpeg",
      text: "Transparency, ethical practices, and regular donor updates ensure trust and measurable impact.",
    },
  ];

  return (
    <section className="bg-gray-50 py-14 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e293b]">
            About Us
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1 bg-[#155dfc] mx-auto mt-4 rounded-full"
          ></motion.div>

          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            For more than 8 years, Global Helping Hands Foundation has been
            driving healthcare support, empowering women, helping single women
            and children and enhancing education for children from economical
            challenged backgrounds.
          </p>
        </motion.div>
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cards.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" },
                },
              }}
              className="
                group bg-white rounded-2xl overflow-hidden
                shadow-md hover:shadow-2xl
                transition-shadow duration-500
              "
            >
              <div className="overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={item.image}
                  alt={item.title}
                  className="h-62 w-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-black mb-4 transition-colors duration-300 group-hover:text-[#155dfc]">
                  {item.title}
                </h3>

                <p className="text-gray-700 leading-relaxed">{item.text}</p>

                <div className="mt-6">
                  <motion.span
                    whileHover={{ x: 5 }}
                    className="inline-block text-[#155dfc] font-medium cursor-pointer"
                  >
                    Learn More →
                  </motion.span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
