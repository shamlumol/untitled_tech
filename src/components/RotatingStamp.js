"use client";

import { motion } from "framer-motion";

export default function RotatingStamp({
  label = "UNTITLED TECH SOLUTION • EST. 2022 • ",
  className = "",
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        whileHover={{ scale: 1.08 }}
      >
        <defs>
          <path
            id="uts-stamp-circle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="#464458"
          fontSize="9.2"
          fontWeight="600"
          letterSpacing="2.4"
        >
          <textPath href="#uts-stamp-circle">{label}</textPath>
        </text>
      </motion.svg>
      <span className="absolute h-2.5 w-2.5 rounded-full bg-[#5B54C7]" />
    </div>
  );
}
