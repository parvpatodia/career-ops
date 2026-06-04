"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  style?: React.CSSProperties;
}

export default function SectionWrapper({ children, id, style }: SectionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        padding: "96px 24px",
        maxWidth: "1100px",
        margin: "0 auto",
        ...style,
      }}
    >
      {children}
    </motion.section>
  );
}
