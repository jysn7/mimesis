"use client";

import { motion } from "framer-motion";

interface GeometricBackgroundProps {
  variant?: "default" | "dense" | "sparse";
}

export default function GeometricBackground({ variant = "default" }: GeometricBackgroundProps) {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Main vertical grid lines - similar to footer style */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-[15%] top-0 bottom-0 w-px origin-top"
        style={{
          backgroundImage: 'linear-gradient(to bottom, transparent, var(--foreground), transparent)',
          opacity: 0.08,
        }}
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-[35%] top-0 bottom-0 w-px origin-top"
        style={{
          backgroundImage: 'linear-gradient(to bottom, transparent, var(--foreground), transparent)',
          opacity: 0.05,
        }}
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-[55%] top-0 bottom-0 w-px origin-top"
        style={{
          backgroundImage: 'linear-gradient(to bottom, transparent, var(--foreground), transparent)',
          opacity: 0.06,
        }}
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-[20%] top-0 bottom-0 w-px origin-top"
        style={{
          backgroundImage: 'linear-gradient(to bottom, transparent, var(--foreground), transparent)',
          opacity: 0.08,
        }}
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-[40%] top-0 bottom-0 w-px origin-top"
        style={{
          backgroundImage: 'linear-gradient(to bottom, transparent, var(--foreground), transparent)',
          opacity: 0.04,
        }}
      />

      {/* Horizontal grid lines */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-[25%] left-0 right-0 h-px origin-left"
        style={{
          backgroundImage: 'linear-gradient(to right, transparent, var(--foreground), transparent)',
          opacity: 0.06,
        }}
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-[50%] left-0 right-0 h-px origin-right"
        style={{
          backgroundImage: 'linear-gradient(to right, transparent, var(--foreground), transparent)',
          opacity: 0.08,
        }}
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-[75%] left-0 right-0 h-px origin-left"
        style={{
          backgroundImage: 'linear-gradient(to right, transparent, var(--foreground), transparent)',
          opacity: 0.05,
        }}
      />

      {/* Geometric shapes */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute top-[15%] right-[8%] w-24 h-24 border border-foreground/15"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute top-[18%] right-[10%] w-16 h-16 border border-foreground/5"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-[25%] left-[5%] w-32 h-32 border border-foreground/12 rounded-full"
      />
      {/* <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="absolute bottom-[28%] left-[7%] w-20 h-20 border border-foreground/10 rounded-full"
      /> */}

      {/* Triangle shapes */}
      {/* <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="absolute top-[40%] left-[3%] w-16 h-16 text-foreground/12"
        viewBox="0 0 100 100"
      >
        <polygon points="50,10 90,90 10,90" fill="none" stroke="currentColor" strokeWidth="1" />
      </motion.svg> */}

      {/* <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-[15%] right-[5%] w-20 h-20 text-foreground/15"
        viewBox="0 0 100 100"
      >
        <polygon points="50,10 90,90 10,90" fill="none" stroke="currentColor" strokeWidth="1" />
      </motion.svg> */}

      {/* Small dots */}
      {variant !== "sparse" && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.6 }}
            className="absolute top-[30%] right-[20%] w-1.5 h-1.5 bg-foreground/25 rounded-full"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.7 }}
            className="absolute top-[45%] left-[15%] w-1 h-1 bg-foreground/20 rounded-full"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.8 }}
            className="absolute bottom-[40%] right-[25%] w-2 h-2 bg-foreground/15 rounded-full"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.9 }}
            className="absolute top-[70%] left-[20%] w-1.5 h-1.5 bg-foreground/20 rounded-full"
          />
        </>
      )}

      {/* Cross marks */}
      <motion.svg
        initial={{ opacity: 0, rotate: -45 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 0.6, delay: 2 }}
        className="absolute top-[55%] right-[12%] w-6 h-6 text-foreground/20"
        viewBox="0 0 24 24"
      >
        <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1" />
        <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1" />
      </motion.svg>

      <motion.svg
        initial={{ opacity: 0, rotate: 45 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 0.6, delay: 2.1 }}
        className="absolute bottom-[35%] left-[12%] w-8 h-8 text-foreground/15"
        viewBox="0 0 24 24"
      >
        <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1" />
        <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1" />
      </motion.svg>
    </div>
  );
}
