import React from "react";
import { motion } from "framer-motion";
import { services, education, personalInfo } from "../constants";

const ServiceCard = ({ index, title, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="xs:w-[250px] w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card bg-gradient-to-br from-pink-500 to-violet-500"
  >
    <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
      <Icon className="text-white" size={48} />
      <h3 className="text-white text-[20px] font-bold text-center">{title}</h3>
    </div>
  </motion.div>
);

const About = () => {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 sm:px-16 py-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          Introduction
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
          Overview.
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I am a skilled Software Engineer with a Bachelor's from TAR UMT.
        I have experience in Java, Spring Boot, React, and Web3 technologies. I'm a quick learner
        who collaborates closely with clients to create efficient, scalable, and user-friendly solutions.
        Currently based in {personalInfo.location}, I'm passionate about building innovative
        software solutions.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10 justify-center">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>

      <div className="mt-20">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-white text-[24px] font-bold mb-4"
        >
          Education & Achievements
        </motion.h3>
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-black-100 p-6 rounded-2xl border border-gray-800 hover:border-neon transition-colors"
            >
              <h4 className="text-white text-[20px] font-bold">{edu.degree}</h4>
              <p className="text-secondary">{edu.school}</p>
              <p className="text-neon mt-2 font-bold">{edu.grade}</p>
              {edu.achievements.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {edu.achievements.map((ach) => (
                    <span
                      key={ach}
                      className="bg-violet-900 text-xs px-2 py-1 rounded text-white"
                    >
                      {ach}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

