"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export default function ScrambleText({ text, className = "" }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);

  const scramble = useCallback(() => {
    let iteration = 0;
    clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "." || char === "·") return char;
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      iteration += 0.5;
      if (iteration >= text.length) {
        clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 24);
  }, [text]);

  useEffect(() => {
    setDisplay(text);
    return () => clearInterval(timerRef.current);
  }, [text]);

  return (
    <span onMouseEnter={scramble} className={className}>
      {display}
    </span>
  );
}
