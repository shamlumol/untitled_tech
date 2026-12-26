"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  // Parse numeric part (e.g. "4,200+", "99.98%", "1.8s", "24/7")
  const match = /^([0-9][0-9,.]*)(.*)$/.exec(value);
  const isSimpleNumber = match && !value.includes("/");

  const target = isSimpleNumber ? parseFloat(match[1].replace(/,/g, "")) : 0;
  const suffix = isSimpleNumber ? match[2] : "";
  const decimals =
    isSimpleNumber && match[1].includes(".")
      ? match[1].split(".")[1].length
      : 0;
  const hasCommas = isSimpleNumber && match[1].includes(",");

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || !isSimpleNumber) return;

    const duration = 1200;
    const start = performance.now();
    let frameId;

    function tick(now) {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;

      let formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toString();

      if (hasCommas) {
        formatted = Number(formatted).toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });
      }

      setDisplay(`${formatted}${suffix}`);
      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, isSimpleNumber, target, suffix, decimals, hasCommas]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
