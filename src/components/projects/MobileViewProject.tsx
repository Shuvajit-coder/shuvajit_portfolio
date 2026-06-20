"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  live: string;
  github: string;
  type:string;
}

interface MobileViewProps {
  projects: Project[];
}

export default function MobileViewProject({
  projects,
}: MobileViewProps) {
  return (
    <div className="space-y-8 lg:hidden">
      {projects.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
          }}
          whileHover={{
            y: -5,
          }}
          className="
            overflow-hidden
            rounded-3xl
            border border-white/10
            bg-white/[0.03]
            backdrop-blur-xl
          "
        >
          {/* Image */}
          <div className="relative aspect-video overflow-hidden text-white">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="
                object-cover
                transition-transform
                duration-700
                hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Badges */}
            <div className="mb-4 flex items-center gap-3">
              <span
                className="
                  rounded-full
                  bg-white/10
                  px-3 py-1
                  text-xs
                  text-zinc-200
                "
              >
                {project.type}
              </span>

              <span
                className="
                  rounded-full
                  bg-green-500/20
                  px-3 py-1
                  text-xs
                  animate-pulse
                  text-green-400
                "
              >
                Live
              </span>
            </div>

            {/* Title */}
            <h3 className="mb-3 text-3xl font-bold text-gray-200">
              {project.title}
            </h3>

            {/* Description */}
            <p className="mb-5 text-sm leading-relaxed text-zinc-400">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="mb-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="
                    rounded-full
                    border border-violet-500/20
                    bg-violet-500/10
                    px-3 py-1
                    text-xs
                    font-medium
                    text-violet-300
                  "
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex flex-1 items-center
                  justify-center gap-2
                  rounded-xl
                  bg-white
                  py-3
                  font-medium
                  text-black
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                Live Demo
                <FiArrowUpRight />
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex flex-1 items-center
                  justify-center gap-2
                  rounded-xl
                   border-purple-500
                text-white
               border
                hover:bg-purple-500/10
                hover:border-purple-400
                
                  py-3
                  font-medium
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
      ))}
    </div>
  );
}