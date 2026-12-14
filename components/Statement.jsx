"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Words light up one by one as the statement scrolls through the viewport.
const Word = ({ children, progress, range, accent }) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={accent ? "text-accent" : undefined}>
      {children}{" "}
    </motion.span>
  );
};

const Statement = ({ text, accentWords = [] }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-6 py-32 sm:py-44" aria-label={text}>
      <p aria-hidden className="max-w-5xl text-3xl leading-[1.15] font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
        {words.map((w, i) => (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            accent={accentWords.includes(w.replace(/[.,]/g, ""))}
          >
            {w}
          </Word>
        ))}
      </p>
    </section>
  );
};

export default Statement;
