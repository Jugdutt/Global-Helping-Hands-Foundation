import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
const DonateUs = () => {
  return (
    <section className="bg-slate-50 py-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-[#1e293b] mb-4">
            Together, We Can Create Change
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1 }}
            className="h-1.5 bg-teal-600 mx-auto rounded-full mb-6"
          ></motion.div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Every contribution—big or small—helps transform lives. When you
            support our programs, you become part of a mission that brings hope,
            dignity, health, and opportunity to those who need it the most.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-teal-100">
              <motion.img
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="w-full h-50 object-cover rounded-2xl mb-6"
                src="/Donate.png"
                alt="Donate us"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Make a Donation
              </h3>
              <p className="text-gray-600 italic">
                "Your donation supports people living in the remote and hilly
                regions of Eastern India—communities far from cities and often
                overlooked due to their location. Your contribution helps
                provide access to education, healthcare, and basic necessities,
                enabling them to overcome isolation and build a better future."
              </p>
              <div className="mt-6">
                <p className="text-sm text-gray-500 uppercase tracking-widest leading-relaxed">
                  Exempted under Section 80G of the Income Tax Act, 1961 from AY
                  2026-2027 to AY 2028-2029
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "#0d9488" }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-lg transition-all duration-300"
            >
              Donate Now
            </motion.button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-teal-900 text-white p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-teal-800 rounded-full"
            ></motion.div>

            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 relative z-10">
              <span className="p-2 bg-teal-800 rounded-lg">🏦</span>
              Bank Transfer Details
            </h3>

            <div className="space-y-6 relative z-10">
              <DetailRow
                label="Account Name"
                value="Global Helping Hands Foundation"
              />
              <DetailRow label="Bank Name" value="HDFC Bank" />
              <DetailRow label="Account Number" value="50100318211580" isMono />
              <DetailRow
                label="IFSC Code"
                value="HDFC0000588"
                isMono
                highlight
              />
              <DetailRow
                label="Branch"
                value="Sector-4, R.K. Puram, New Delhi"
              />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-10 p-4 bg-teal-800/50 rounded-xl text-center text-sm border border-teal-700 relative z-10"
            >
              Please share a screenshot of your donation to{" "}
              <span className="text-yellow-400 font-bold">
                globalhelpinghandsfoundationn@gmail.com
              </span>{" "}
              for a receipt.
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
const DetailRow = ({ label, value, isMono = false, highlight = false }) => (
  <div className="flex flex-col sm:flex-row justify-between border-b border-teal-800 pb-2 gap-1">
    <span className="text-teal-300 text-xs uppercase font-semibold tracking-wider">
      {label}
    </span>
    <span
      className={`text-right ${
        isMono ? "font-mono text-lg tracking-wider" : "font-medium"
      } ${highlight ? "text-yellow-400" : ""}`}
    >
      {value}
    </span>
  </div>
);

export default DonateUs;
