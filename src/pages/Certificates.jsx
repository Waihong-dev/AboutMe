import React from "react";
import { motion } from "framer-motion";
import { certificates } from "../constants";
import { Award, Calendar, Building } from "lucide-react";

const CertificateCard = ({ certificate, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-black-100 p-6 rounded-2xl border border-gray-800 hover:border-neon transition-all duration-300 hover:shadow-[0_0_20px_#915eff30]"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-neon/20 rounded-xl flex items-center justify-center">
            <Award className="text-neon" size={32} />
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-white text-xl font-bold mb-2">{certificate.name}</h3>
          <div className="flex flex-wrap items-center gap-4 mb-3">
            <div className="flex items-center gap-2 text-secondary">
              <Building size={16} />
              <span className="text-sm">{certificate.issuer}</span>
            </div>
            <div className="flex items-center gap-2 text-secondary">
              <Calendar size={16} />
              <span className="text-sm">{certificate.date}</span>
            </div>
            <span className="px-3 py-1 bg-violet-900/50 text-neon text-xs font-semibold rounded-full border border-neon/30">
              {certificate.type}
            </span>
          </div>
          <p className="text-secondary text-sm">{certificate.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Certificates = () => {
  return (
    <section id="certificates" className="max-w-7xl mx-auto px-6 sm:px-16 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          My Achievements
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-4">
          Certificates & Competitions.
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-secondary text-[17px] max-w-3xl leading-[30px] mb-10"
        >
          Professional certifications, training badges, and competition participations that showcase my continuous learning and expertise.
        </motion.p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {certificates.map((certificate, index) => (
          <CertificateCard key={index} certificate={certificate} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Certificates;

