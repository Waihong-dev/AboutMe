import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../constants";
import { Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {

  return (
    <section
      id="contact"
      className="xl:mt-12 flex-col flex gap-10 overflow-hidden max-w-7xl mx-auto px-6 sm:px-16 py-10 pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl border border-gray-800"
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          Get in touch
        </p>
        <h3 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
          Contact.
        </h3>

        <div className="mt-8 grid md:grid-cols-2 gap-6 mb-8">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-3 p-4 bg-tertiary rounded-lg hover:bg-neon transition-colors"
          >
            <Mail className="text-neon" size={24} />
            <span className="text-white">{personalInfo.email}</span>
          </a>
          <a
            href={`tel:${personalInfo.phone.replace(/-/g, "")}`}
            className="flex items-center gap-3 p-4 bg-tertiary rounded-lg hover:bg-neon transition-colors"
          >
            <Phone className="text-neon" size={24} />
            <span className="text-white">{personalInfo.phone}</span>
          </a>
          <div className="flex items-center gap-3 p-4 bg-tertiary rounded-lg">
            <MapPin className="text-neon" size={24} />
            <span className="text-white">{personalInfo.location}</span>
          </div>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 bg-tertiary rounded-lg hover:bg-neon transition-colors"
          >
            <Linkedin className="text-neon" size={24} />
            <span className="text-white">LinkedIn Profile</span>
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 p-6 bg-tertiary rounded-lg border border-gray-700"
        >
          <p className="text-secondary text-sm mb-2">Feel free to reach out to me through any of the contact methods above.</p>
          <p className="text-white">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;

