import React from "react";
import Typewriter from "typewriter-effect";

const AnimatedIntro = () => {
  return (
    <div className="mt-4">
      <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white">
        Full Stack
        <span className="text-purple-400"> MERN Developer</span>
      </h2>

      <div
        className="
          mt-4
          text-lg
          sm:text-2xl
          font-medium
          bg-gradient-to-r
          from-pink-500
          via-purple-400
          to-cyan-400
          bg-clip-text
          text-transparent
          drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]
        "
      >
        <Typewriter
          options={{
            strings: [
              "Building Scalable Web Applications",
              "Creating Modern User Experiences",
              "Developing High Performance APIs",
              "Transforming Ideas Into Products",
            ],
            autoStart: true,
            loop: true,
            delay: 50,
            deleteSpeed: 30,
            cursor: "|",
          }}
        />
      </div>
    </div>
  );
};

export default AnimatedIntro;