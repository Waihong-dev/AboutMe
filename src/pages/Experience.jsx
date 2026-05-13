import React from "react";
import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { experiences, education } from "../constants";

const Experience = () => {
  const allItems = [
    ...experiences.map((exp) => ({ ...exp, type: "experience" })),
    ...education.map((edu) => ({ ...edu, type: "education" })),
  ].sort((a, b) => {
    if (a.date === "Graduated" || b.date === "Graduated") return 0;
    return new Date(b.date.split("–")[0].trim()) - new Date(a.date.split("–")[0].trim());
  });

  return (
    <section id="experience" className="max-w-7xl mx-auto px-6 sm:px-16 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider text-center">
          What I have done so far
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center">
          Work Experience & Education.
        </h2>
      </motion.div>
      <div className="mt-20 flex flex-col">
        <VerticalTimeline>
          {allItems.map((item, index) => (
            <VerticalTimelineElement
              key={index}
              contentStyle={{
                background: "#1d1836",
                color: "#fff",
                border: "1px solid rgba(145, 94, 255, 0.2)",
              }}
              contentArrowStyle={{ borderRight: "7px solid #232631" }}
              date={item.date}
              iconStyle={{
                background: item.type === "education" ? "#6db33f" : "#915eff",
                color: "#fff",
              }}
              icon={
                <div className="flex justify-center items-center w-full h-full font-bold">
                  {item.type === "education" ? "E" : "W"}
                </div>
              }
            >
              {item.type === "experience" ? (
                <>
                  <h3 className="text-white text-[24px] font-bold">
                    {item.title}
                  </h3>
                  <p
                    className="text-secondary text-[16px] font-semibold"
                    style={{ margin: 0 }}
                  >
                    {item.company_name}
                  </p>
                  <ul className="mt-5 list-disc ml-5 space-y-2">
                    {item.points.map((point, i) => (
                      <li
                        key={i}
                        className="text-white-100 text-[14px] pl-1 tracking-wider"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <h3 className="text-white text-[24px] font-bold">
                    {item.degree}
                  </h3>
                  <p
                    className="text-secondary text-[16px] font-semibold"
                    style={{ margin: 0 }}
                  >
                    {item.school}
                  </p>
                  <p className="text-neon mt-2 font-bold">{item.grade}</p>
                  {item.achievements && item.achievements.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.achievements.map((ach, i) => (
                        <span
                          key={i}
                          className="bg-violet-900 text-xs px-2 py-1 rounded text-white"
                        >
                          {ach}
                        </span>
                      ))}
                    </div>
                  )}
                </>
              )}
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
};

export default Experience;

