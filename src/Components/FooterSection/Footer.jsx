import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaEnvelope,
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Facebook",
      icon: <FaFacebook />,
      color: "hover:text-blue-500",
      url: "https://www.facebook.com/ngo.globalhelpinghands/",
    },
    {
      name: "Twitter",
      icon: <FaTwitter />,
      color: "hover:text-sky-400",
      url: "https://x.com/GlobalHelpingH2",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      color: "hover:text-pink-500",
      url: "https://www.instagram.com/globalhelpinghandsfoundation/",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      color: "hover:text-blue-400",
      url: "https://www.linkedin.com/company/global-helping-hands-foundation/",
    },
    {
      name: "YouTube",
      icon: <FaYoutube />,
      color: "hover:text-red-600",
      url: "https://www.youtube.com/channel/UCQ_mFx_kCx0f0lqOAEcx5Hg",
    },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/aboutus" },
    { name: "Welfare Projects", path: "/welfareprojects" },
    { name: "Gallery", path: "/gallery" },
    { name: "Donate Us", path: "/donate-us" },
    { name: "Get In Touch", path: "/getintouch" },
  ];
  const footerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 px-6 overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto"
        variants={footerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div variants={columnVariants} className="space-y-6">
            <div className="flex items-center gap-3">
              <motion.img
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
                src="/Logo.jpeg"
                alt="Logo"
                className="w-12 h-12 bg-white rounded-full p-1 object-contain"
              />
              <h2 className="text-xl font-bold text-white leading-tight">
                Global Helping Hands
                <br />
                Foundation
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Global Helping Hands Foundation is an NGO in India headquartered
              in Delhi, striving to create a better India through health,
              education, and empowerment.
            </p>
            <div className="flex gap-4 pt-2">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  className={`text-xl transition-colors duration-300 ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          <motion.div variants={columnVariants}>
            <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-blue-600 w-fit pb-1">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name} className="group">
                  <Link
                    to={link.path}
                    className="hover:text-blue-400 transition-colors flex items-center gap-2"
                  >
                    <motion.span className="h-0.5 w-0 group-hover:w-3 bg-blue-500 transition-all duration-300"></motion.span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={columnVariants}>
            <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-blue-600 w-fit pb-1">
              Our Centers
            </h3>
            <ul className="space-y-3 text-sm">
              {["New Delhi", "Darjeeling"].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 group cursor-default"
                >
                  <span className="h-0.5 w-2 bg-blue-500 opacity-50 group-hover:opacity-100 transition-all"></span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={columnVariants}>
            <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-blue-600 w-fit pb-1">
              Contact Us
            </h3>
            <ul className="space-y-5 text-sm">
              <li className="space-y-2">
                <div className="flex items-center gap-3">
                  <FaWhatsapp className="text-blue-500 text-lg shrink-0" />
                  <a
                    href="https://wa.me/919911062692"
                    className="hover:text-blue-400 transition-colors underline-offset-4 hover:underline"
                  >
                    +91 9911062692
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-blue-500 shrink-0" />
                  <a
                    href="tel:+916295779710"
                    className="hover:text-blue-400 transition-colors underline-offset-4 hover:underline"
                  >
                    +91 6295779710
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <FaEnvelope className="text-blue-500 mt-1 shrink-0" />
                <a
                  href="mailto:globalhelpinghandsfoundationn@gmail.com"
                  className="break-all hover:text-blue-400 transition-colors underline-offset-4 hover:underline"
                >
                  globalhelpinghandsfoundationn@gmail.com
                </a>
              </li>

              <li className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-blue-500 shrink-0 mt-1" />
                  <div>
                    <span className="text-slate-200 font-semibold block text-xs uppercase tracking-wider">
                      Delhi:
                    </span>
                    <p className="text-slate-400 text-xs mt-1">
                      E108/1, Munirka Village, New Delhi-110067
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-blue-500 shrink-0 mt-1" />
                  <div>
                    <span className="text-slate-200 font-semibold block text-xs uppercase tracking-wider">
                      Darjeeling:
                    </span>
                    <p className="text-slate-400 text-xs mt-1">
                      Chongtong Tea Estate, village Dilbir Dhura, WB-734102
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs"
        >
          <p className="text-slate-500 text-center md:text-left">
            © {currentYear} Global Helping Hands Foundation. All rights
            reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 uppercase tracking-wider font-semibold">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/refund" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
