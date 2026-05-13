import React from "react";
import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import { getTechIcon } from "../utils/techIcons";

const TechBadge = ({ name, color, index, iconName }) => {
  const defaultOptions = {
    reverse: false,
    max: 35,
    perspective: 1000,
    scale: 1,
    speed: 1000,
    transition: true,
    axis: null,
    reset: true,
    easing: "cubic-bezier(.03,.98,.52,.99)",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="w-32 h-32"
    >
      <Tilt options={defaultOptions} className="w-full h-full">
        <div
          className="w-full h-full flex flex-col justify-center items-center bg-tertiary rounded-xl border-2 shadow-[0_0_15px] hover:shadow-[0_0_25px] transition-all duration-300 cursor-pointer group relative overflow-hidden hover:scale-105"
          style={{ 
            borderColor: color,
            boxShadow: `0 0 15px ${color}40`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 0 25px ${color}80`;
            e.currentTarget.style.borderColor = color;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = `0 0 15px ${color}40`;
            e.currentTarget.style.borderColor = color;
          }}
        >
          {/* Icon */}
          <div className="flex-1 flex items-center justify-center p-3 group-hover:scale-110 transition-transform">
            {iconName ? getTechIcon(iconName, 40) : (
              <span className="text-white text-2xl font-bold">{name[0]}</span>
            )}
          </div>
          
          {/* Name */}
          <div 
            className="w-full px-2 py-2 text-center border-t"
            style={{ 
              backgroundColor: `${color}15`,
              borderColor: `${color}30`
            }}
          >
            <span className="text-white font-bold text-xs group-hover:text-neon transition-colors">
              {name}
            </span>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

export default TechBadge;

