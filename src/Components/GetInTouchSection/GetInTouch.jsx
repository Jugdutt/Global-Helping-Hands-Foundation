import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ContactUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="bg-slate-50 py-20 px-6 overflow-hidden" id="contact-us">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-1.5 bg-[#0B5ED7] mx-auto rounded-full mb-6"
          ></motion.div>
          <p className="text-gray-600 max-w-xl mx-auto">
            Have questions about our initiatives or want to volunteer? We'd love
            to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full">
              <h3 className="text-2xl font-bold text-gray-800 mb-8">
                Contact Information
              </h3>

              <div className="space-y-10">
                <motion.div
                  variants={itemVariants}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-[#0B5ED7] shrink-0">
                    <FaPhoneAlt size={20} />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">
                        Call Us
                      </p>
                      <a
                        href="tel:+916295779710"
                        className="text-lg font-bold text-gray-800 hover:text-[#0B5ED7] transition-colors"
                      >
                        +91 6295779710
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                        <FaWhatsapp size={16} />
                      </div>
                      <a
                        href="https://wa.me/919911062692"
                        className="text-lg font-bold text-gray-800 hover:text-green-600 transition-colors"
                      >
                        +91 9911062692
                      </a>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  variants={itemVariants}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-[#0B5ED7] shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">
                      Email Us
                    </p>
                    <a
                      href="mailto:globalhelpinghandsfoundationn@gmail.com"
                      className="text-lg font-bold text-gray-800 break-all hover:text-[#0B5ED7] transition-colors"
                    >
                      globalhelpinghandsfoundationn@gmail.com
                    </a>
                  </div>
                </motion.div>
                <motion.div
                  variants={itemVariants}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-[#0B5ED7] shrink-0">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">
                        Delhi Center
                      </p>
                      <p className="text-gray-700 font-medium italic">
                        E108/1, Munirka Village, New Delhi-110067
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">
                        Darjeeling Center
                      </p>
                      <p className="text-gray-700 font-medium italic">
                        Chongtong Tea Estate, Dilbir Dhura, WB-734102
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100"
          >
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B5ED7] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B5ED7] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Subject
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B5ED7] focus:ring-2 focus:ring-blue-100 outline-none transition-all bg-white">
                  <option>General Inquiry</option>
                  <option>Donation Question</option>
                  <option>Volunteer Opportunities</option>
                  <option>Media Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0B5ED7] focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-[#0B5ED7] text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all duration-300"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
