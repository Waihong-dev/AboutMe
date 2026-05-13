import React from "react";
import { motion } from "framer-motion";
import { projects } from "../constants";
import { Tilt } from "react-tilt";
import { Github } from "lucide-react";

const ProjectCard = ({ index, name, description, tags, source_code_link }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="w-full sm:w-[380px]"
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="h-full min-h-[520px] bg-tertiary p-6 rounded-2xl hover:border-neon border border-gray-800 transition-all duration-300 hover:shadow-[0_0_25px_#915eff30] flex flex-col"
      >
        {/* Header Section with Icon */}
        <div className="relative w-full h-[200px] mb-5">
          <div className="absolute inset-0 flex justify-center items-center bg-black-100 rounded-xl overflow-hidden">
            <div className="w-full h-full flex items-center justify-center text-7xl text-neon font-bold opacity-80">
              {name.charAt(0)}
            </div>
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-tertiary via-transparent to-transparent"></div>
          </div>
          {/* GitHub Link Button */}
          {source_code_link && (
            <a
              href={source_code_link}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 w-12 h-12 bg-neon/20 backdrop-blur-sm rounded-full flex justify-center items-center cursor-pointer hover:bg-neon hover:scale-110 transition-all duration-300 group border border-neon/30"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <Github className="text-neon group-hover:text-white transition-colors" size={22} />
            </a>
          )}
        </div>

        {/* Content Section - Fixed Height */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-white font-bold text-[22px] mb-3 leading-tight">{name}</h3>
          
          {/* Description with fixed height */}
          <div className="flex-1 min-h-[140px] mb-4">
            <p className="text-secondary text-[14px] leading-6 line-clamp-6">
              {description}
            </p>
          </div>

          {/* Tags Section */}
          <div className="mt-auto pt-4 border-t border-gray-700">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={`${name}-${tag.name}`}
                  className={`text-[12px] px-3 py-1 rounded-full font-medium ${tag.color} bg-black-100 border border-gray-700`}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 sm:px-16 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          My work
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
          Projects.
        </h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          Following projects showcase my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories and live demos in it. They reflect my
          ability to solve complex problems, work with different technologies,
          and manage projects effectively.
        </motion.p>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
