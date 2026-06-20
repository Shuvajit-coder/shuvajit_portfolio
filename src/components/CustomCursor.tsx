"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });
  
  const [isHovering, setIsHovering] = useState(false);



useEffect(() => {
  const handleMouseMove = (e: MouseEvent) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });

    const target = e.target as HTMLElement;

    if (
      target.closest("button") ||
      target.closest("a") ||
      target.closest("[data-cursor]")
    ) {
      setIsHovering(true);
    } else {
      setIsHovering(false);
    }
  };

  window.addEventListener("mousemove", handleMouseMove);

  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
  };
}, []);
 return (
<motion.div
  className={`
    fixed top-0 left-0
    rounded-full
    pointer-events-none
    z-[9999]
    flex items-center justify-center
    transition-colors duration-300
    ${
      isHovering
        ? "bg-transparent border border-white shadow-[0_0_25px_rgba(255,255,255,0.35)]"
        : "bg-transparent border border-white/70"
    }
  `}
  animate={{
    x: mousePosition.x - (isHovering ? 32 : 20),
    y: mousePosition.y - (isHovering ? 32 : 20),
    width: isHovering ? 64 : 40,
    height: isHovering ? 64 : 40,
  }}
  transition={{
    type: "spring",
    stiffness: 250,
    damping: 20,
  }}
>
  <div
    className={`
      rounded-full transition-colors duration-300
      ${isHovering ? "bg-black w-3 h-3" : "bg-white w-4 h-4"}
    `}
  />
</motion.div>
);
}