"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import MobileViewProject from "./MobileViewProject";

const projects = [
  {
    id: 1,
    title: "Nexo",
    description:
      "A modern full-stack social platform where users can share posts, create stories, follow creators, like content, and chat in real time through Socket.io.",
    image: "/images/nexo(1).png",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux Toolkit",
      "Socket.io",
      "Cloudinary",
      "Tailwind CSS",
    ],
    live: "https://nexo-frontend-lvqq.onrender.com",
    github: "https://github.com/Shuvajit-coder/nexo",
    type: "Fullstack",
  },
  {
    id: 2,
    title: "E-Com",
    description:
      "Modern e-commerce web application with product browsing, shopping cart functionality, and responsive user experience.",
    image: "/images/e_com(1).png",
    tags: [
      "React",
      "Tailwind CSS",
      "Vercel",
      "React Router",
      " Clerk",
      " Auth",
      " Axios",
      " React Slick",
    ],
    live: "https://e-com-wheat-nine.vercel.app/",
    github: "https://github.com/Shuvajit-coder/E-Com",
    type: "Frontend",
  },
  {
    id: 3,
    title: "Virtual Assistant AI",
    description:
      "Full-stack AI assistant application with secure authentication, real-time chat interface, and personalized user interactions powered by modern web technologies.",
    image: "/images/vc(1).png",
    tags: ["React", "Express", "MongoDB", "JWT", "AI"],
    live: "https://virtualassistant-wiks.onrender.com/signup",
    github: "https://github.com/Shuvajit-coder/VirtualAssistant",
    type: "Fullstack",
  },
 {
  id: 4,
  title: "Weather Web App",
  description:
    "A modern weather forecasting application with real-time weather data, city search, 5-day forecasts, humidity, wind speed, and a beautiful glassmorphism UI.",
  image: "/images/wth(1).png",
  tags: ["HTML", "OpenWeather API", "JavaScript", "CSS"],
  live: "https://shuvajit-coder.github.io/weather.app/",
  github: "https://github.com/Shuvajit-coder/weather.app",
  type: "Frontend",
},
];

export default function ProjectSection() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-20">

       <div className="block lg:hidden">
  <MobileViewProject projects={projects} />
</div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center hidden"
      >
        <p className="mb-3 text-sm uppercase tracking-[0.4em] text-zinc-500">
          Featured Work
        </p>

        <h2 className="text-4xl font-bold md:text-5xl text-white">
          Selected Projects
        </h2>
      </motion.div>

      <div className="hidden lg:grid gap-8 lg:grid-cols-[1.5fr_0.9fr]">
        {/* LEFT PREVIEW */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950"
        >
          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-cyan-500/10 to-transparent blur-3xl" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
              }}
              transition={{
                duration: 0.4,
              }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>

              <div className="p-8">
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
                    {activeProject.type}
                  </span>

                  <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs animate-pulse text-green-400">
                    Live
                  </span>
                </div>

                <h3 className="mb-3 text-3xl font-bold text-gray-200">
                  {activeProject.title}
                </h3>

                <p className="mb-6 text-zinc-400">
                  {activeProject.description}
                </p>

                <div className="mb-8 flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className=" rounded-full
  border border-white/10
  bg-purple-800
  px-3 py-1
  text-xs
  text-zinc-200
  backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={activeProject.live}
                    target="_blank"
                    className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-black transition hover:scale-105"
                  >
                    Live Demo
                    <FiArrowUpRight />
                  </a>

                  <a
                    href={activeProject.github}
                    target="_blank"
                    className="flex items-center gap-2 rounded-xl border px-5 py-3 
                 border-purple-500
                text-white
                font-semibold
                hover:bg-purple-500/10
                hover:border-purple-400
                transition-all
                duration-300
                "
                  >
                    Source
                    <FiGithub />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* RIGHT SIDEBAR */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          {projects.map((project) => {
            const active = activeProject.id === project.id;

            return (
              <motion.button
                key={project.id}
                onMouseEnter={() => setActiveProject(project)}
                onClick={() => setActiveProject(project)}
                whileHover={{
                  scale: 1.02,
                  x: 8,
                }}
                className={`relative w-full overflow-hidden rounded-3xl border p-6 text-left transition-all duration-300
                ${
                  active
                    ? "border-violet-500/40 bg-white/[0.04]"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
                  />
                )}

                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="mb-2 text-xl font-semibold text-white">
                      {project.title}
                    </h4>

                    <p className="line-clamp-2 text-sm text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <FiArrowUpRight
                    className={`text-xl transition ${
                      active ? "rotate-45" : ""
                    }`}
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
