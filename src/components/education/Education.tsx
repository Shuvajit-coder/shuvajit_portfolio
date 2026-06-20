"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const educationData = [
  {
    degree: "B.Tech in CSE",
    institute: "Greater Kolkata College of Engineering and Management",
    badge: "2022 - Present",
    active: false,
  },
  {
    degree: "Higher Secondary",
    institute: "Srichanda Mahendranath Memorial Institution",
    badge: "426/500 in 2022",
    active: false,
  },
  {
    degree: "Secondary",
    institute: "Rajballavpur Rangilabad Ramlal Memorial High School",
    badge: "596/700 in 2020",
    active: false,
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-12 md:py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-zinc-500">
            Background
          </p>

          <h2 className="text-4xl font-bold text-white md:text-6xl">
            Education
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-white/40 via-white/20 to-transparent md:left-8" />

          <div className="space-y-8">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: -40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                whileHover={{
                  y: -8,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="group relative"
              >
                {/* Timeline Dot */}
                {/* <motion.div
                  whileHover={{
                    rotate: 15,
                    scale: 1.1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                  }}
                  className={`
                    absolute left-0 top-1/2 z-10
                    flex h-12 w-12 -translate-y-1/2
                    items-center justify-center
                    rounded-2xl border border-white/10
                    backdrop-blur-xl
                    md:left-2
                    transition-all duration-500

                    ${
                      item.active
                        ? "bg-white text-black shadow-[0_0_25px_rgba(255,255,255,0.3)]"
                        : "bg-white/5 text-white group-hover:bg-white/10"
                    }
                  `}
                >
                  <GraduationCap size={22} />
                </motion.div> */}

                <motion.div
  whileHover={{
    rotate: 15,
    scale: 1.1,
  }}
  transition={{
    type: "spring",
    stiffness: 300,
  }}
  className={`
    absolute left-0 top-1/2 z-10
    flex h-12 w-12 -translate-y-1/2
    items-center justify-center
    rounded-2xl border border-white/10
    backdrop-blur-xl
    md:left-2
    transition-all duration-300

    ${
      item.active
        ? "bg-white text-black"
        : "bg-white/5 text-white"
    }

    group-hover:bg-white
    group-hover:text-black
    group-hover:border-white
  `}
>
  <GraduationCap size={22} />
</motion.div>

                {/* Glow Effect */}
                <div
                  className="
                    absolute inset-0 ml-16 rounded-[32px]
                    bg-gradient-to-r
                    from-violet-500/0
                    via-white/10
                    to-cyan-500/0
                    opacity-0 blur-2xl
                    transition-all duration-500
                    group-hover:opacity-100
                    md:ml-24
                  "
                />

                {/* Card */}
                <motion.div
                  whileHover={{
                    scale: 1.02,
                  }}
                  className="
                    relative
                    ml-16 md:ml-24
                    rounded-[32px]
                    border border-white/10
                    bg-white/[0.03]
                    backdrop-blur-xl
                    px-6 py-6 md:px-8
                    transition-all duration-500

                    hover:border-white/30
                    hover:bg-white/[0.06]
                    hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]
                  "
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-white md:text-3xl">
                        {item.degree}
                      </h3>

                      <p className="mt-2 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300">
                        {item.institute}
                      </p>
                    </div>

                   <div
  className={`
    inline-flex w-fit items-center
    rounded-full px-5 py-2
    text-sm font-medium
    border
    transition-all duration-300

    ${
      item.active
        ? "bg-white text-black border-white"
        : "bg-white/5 text-zinc-300 border-white/10"
    }

    group-hover:bg-white
    group-hover:text-black
    group-hover:border-white
  `}
>
  {item.badge}
</div>
                  </div>
                </motion.div>

                {/* Active Circle */}
                {item.active && (
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                    }}
                    className="
                      absolute right-4 top-1/2 hidden
                      h-16 w-16 -translate-y-1/2
                      rounded-full border border-white/20
                      lg:block
                    "
                  >
                    <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}