"use client";

import Image from "next/image";

import { motion } from "framer-motion";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { MdOutlineMail } from "react-icons/md";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import AnimatedIntro from "./AnimatedIntro";
import Link from "next/link";
import Particles from "./Particle";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-72px)] overflow-hidden z-100! pt-20"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Particles
          className="w-full h-full"
          particleColors={["#ffffff"]}
          particleCount={450}
          particleSpread={15}
          speed={0.05}
          particleBaseSize={3}
          moveParticlesOnHover
          alphaParticles={true}
          disableRotation={false}
        />
      </div>

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#9333ea20,transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center  min-h-[calc(100vh-72px)] py-8">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <p className="text-purple-300 text-lg sm:text-xl font-medium mb-4">
              Hello, I'm
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Shuvajit Bera
            </h1>

        

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <AnimatedIntro />
            </motion.div>

            <p className="text-gray-300 text-lg sm:text-xl mt-8 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Full Stack MERN Developer passionate about building scalable,
              high-performance web applications.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">
              <Link
                href="#projects"
                className="
                flex items-center justify-center gap-2
                px-8 py-4
                rounded-xl
                bg-gradient-to-r
                from-pink-500
                to-purple-600
                text-white
                font-semibold
                hover:scale-105
                transition-all
                duration-300
                shadow-lg
                shadow-purple-900/50
                "
              >
                View My Work
                <FiArrowRight />
              </Link>

              <Link
                href="/documents/cv.pdf"
                download
                className="
                flex items-center justify-center gap-2
                px-8 py-4
                rounded-xl
                border border-purple-500
                text-white
                font-semibold
                hover:bg-purple-500/10
                hover:border-purple-400
                transition-all
                duration-300
                "
              >
                Download CV
                <FiDownload />
              </Link>
            </div>

            {/* SOCIALS */}
            <div className="flex gap-4 mt-10 justify-center lg:justify-start">
              <a
                href="https://github.com/Shuvajit-coder"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="
                    w-12 h-12
                    rounded-full
                    border border-purple-500/30
                    flex items-center justify-center
                    text-white
                    hover:bg-purple-600
                    hover:scale-110
                    hover:border-purple-400
                    transition-all duration-300
                  "
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/shuvajit-bera-14751a303/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
      w-12 h-12
      rounded-full
      border border-purple-500/30
      flex items-center justify-center
      text-white
      hover:bg-purple-600
      hover:scale-110
      hover:border-purple-400
      transition-all duration-300
    "
              >
                <FaLinkedinIn size={20} />
              </a>

              <a
                href="mailto:shuva7086@gmail.com"
                aria-label="Email"
                className="
      w-12 h-12
      rounded-full
      border border-purple-500/30
      flex items-center justify-center
      text-white
      hover:bg-purple-600
      hover:scale-110
      hover:border-purple-400
      transition-all duration-300
    "
              >
                <MdOutlineMail size={20} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center items-center order-first lg:order-last"
          >
            {/* Glow */}
            <div
              className="
    absolute
    w-[250px]
    h-[250px]
    sm:w-[350px]
    sm:h-[350px]
    lg:w-[450px]
    lg:h-[450px]
    bg-pink-600/30
    rounded-full
    blur-[120px]
    "
            />

            {/* Orbit Ring */}
            <div
              className="
    absolute
    w-[380px]
    h-[380px]
    sm:w-[500px]
    sm:h-[500px]
    border
    border-purple-500/15
    rounded-full
    animate-pulse
    "
            />

            {/* Image Wrapper */}
            <div className="relative">
              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/images/hero(1).png"
                  alt="hero"
                  priority
                  width={420}
                  height={420}
                  className="
        relative z-10
        w-[280px]
        sm:w-[320px]
        lg:w-[420px]
        h-auto
        drop-shadow-[0_0_40px_rgba(168,85,247,0.5)]
        "
                />
              </motion.div>

              {/* Floating Card */}
              <div
                className="
      absolute
      bottom-3
      left-1/2
      -translate-x-1/2

      sm:left-auto
      sm:translate-x-0
      sm:right-4
      sm:bottom-4

      z-20
      bg-[#120420]/90
      backdrop-blur-md
      border border-purple-500/30
      rounded-xl

      px-3 py-2
      sm:px-4 sm:py-3

      shadow-lg
      w-[180px]
      sm:w-[220px]
      "
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 animate-pulse" />

                  <span className="text-xs sm:text-sm text-white font-medium">
                    Available for work
                  </span>
                </div>

                <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
                  Let's build something amazing!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
