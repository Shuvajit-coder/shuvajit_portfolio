"use client";

import { motion } from "framer-motion";
import { SiCss } from "react-icons/si";
import {
  SiHtml5,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiSocketdotio,
  SiCloudinary,
  SiDocker,
  SiGit,
} from "react-icons/si";

const technologies = [
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },

  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React JS", icon: SiReact, color: "#61DAFB" },
  { name: "NextJS", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },

  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express JS", icon: SiExpress, color: "#FFFFFF" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },

  { name: "Socket.io", icon: SiSocketdotio, color: "#FFFFFF" },
  { name: "Cloudinary", icon: SiCloudinary, color: "#3448C5" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Git", icon: SiGit, color: "#F05032" },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden py-5 md:py-32"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
          }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500 md:text-sm">
            Technologies
          </p>

          <h2 className="text-4xl font-bold md:text-6xl text-white">
            Tech Stack
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-5">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <motion.div
                key={tech.name}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.03,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-white/10
                  bg-gradient-to-b
                  from-white/[0.05]
                  to-white/[0.02]
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  w-[150px]
                  sm:w-[180px]
                  h-[70px]
                  sm:h-[80px]
                "
              >
                {/* Hover Glow */}
                <div
                  className="
                    absolute
                    inset-0
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:opacity-100
                  "
                  style={{
                    background: `radial-gradient(circle at center, ${tech.color}25, transparent 70%)`,
                  }}
                />

                {/* Border Glow */}
                <div
                  className="
                    absolute
                    inset-0
                    rounded-3xl
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:opacity-100
                  "
                  style={{
                    boxShadow: `0 0 40px ${tech.color}50`,
                  }}
                />

                {/* Content */}
                <div
                  className="
                    relative
                    flex
                    h-full
                    items-center
                    gap-3
                    px-4
                    sm:px-5
                  "
                >
                  <Icon
                    size={30}
                    style={{
                      color: tech.color,
                    }}
                    className="
                      shrink-0
                      transition-all
                      duration-500
                      group-hover:scale-125
                      group-hover:rotate-6
                    "
                  />

                  <span
                    className="
                      text-sm
                      font-medium
                      text-zinc-200
                      transition-colors
                      duration-300
                      group-hover:text-white
                    "
                  >
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}