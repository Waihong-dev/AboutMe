import React from "react";
import { motion } from "framer-motion";
import { techCategories } from "../constants";
import TechBadge from "../components/TechBadge";

const Tech = () => {
  const categoryLabels = {
    languages: "Languages",
    frontend: "Frontend",
    frameworks: "Frameworks & Libraries",
    databases: "Databases",
    tools: "Tools & Platforms",
    design: "Design Tools",
    other: "Other",
  };

  return (
    <section id="tech" className="max-w-7xl mx-auto px-6 sm:px-16 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          My Skills
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-10">
          Tech Stack.
        </h2>
      </motion.div>

      <div className="space-y-16">
        {Object.entries(techCategories).map(([category, technologies]) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-white text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="text-neon">{categoryLabels[category] || category}</span>
              <div className="flex-1 h-px bg-gradient-to-r from-neon/50 to-transparent"></div>
            </h3>
            <div className="flex flex-row flex-wrap justify-start gap-6">
              {technologies.map((technology, index) => (
                <TechBadge
                  key={technology.name}
                  name={technology.name}
                  color={technology.color}
                  iconName={technology.iconName}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Tech;

