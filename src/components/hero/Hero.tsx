"use client";

import { motion } from "framer-motion";
import { useOnboarding } from "../OnboardingContext";

export default function Hero() {
  const { isOnboarding } = useOnboarding();

  // Delay all animations by 5s (onboarding duration) + 400ms fade
  const animationDelay = isOnboarding ? 5.4 : 0;

  return (
    <section className="relative min-h-[60vh] flex flex-col justify-center pt-24 pb-12 mb-32 px-12">
      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: animationDelay,
          duration: 0.8, 
          ease: [0.16, 1, 0.3, 1] 
        }}
        className="font-display font-semibold tracking-tight text-[clamp(5rem,18vw,14rem)] leading-[0.85]  text-foreground"
      >
        MIMESIS
      </motion.h1>

      {/* Decorative Line and Content */}
      <div className="mt-8 flex items-start gap-8 max-w-4xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: animationDelay + 0.4, duration: 0.6 }}
          className="text-sm pl-4 mt-14 text-muted-foreground"
        >
          Start building what matters.
        </motion.p>

        {/* Connecting Lines SVG */}
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: animationDelay + 0.6, duration: 0.8 }}
          className="w-16 h-24 shrink-0"
          viewBox="0 0 60 100"
        >
          <motion.circle
            cx="10"
            cy="10"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-muted-foreground"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: animationDelay + 0.8 }}
          />
          <motion.line
            x1="10"
            y1="14"
            x2="10"
            y2="86"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 2"
            className="text-muted-foreground"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: animationDelay + 0.9, duration: 0.6 }}
          />
          <motion.circle
            cx="10"
            cy="90"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-muted-foreground"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: animationDelay + 1.4 }}
          />
        </motion.svg>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: animationDelay + 0.5, duration: 0.6 }}
          className="text-sm text-muted-foreground max-w-[200px] leading-relaxed"
        >
          Mimesis is a curated library of innovative, real-world project ideas
          crafted specifically for individuals in the IT sector.
        </motion.p>
      </div>

      {/* Decorative elements */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: animationDelay + 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-12 top-24 bottom-12 w-px bg-linear-to-b from-transparent via-muted-foreground/30 to-transparent origin-top hidden lg:block"
      />

      {/* Additional decorative shapes */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: animationDelay + 1.2, duration: 0.6 }}
        className="absolute bottom-8 right-24 w-3 h-3 border border-foreground/30 rotate-45 hidden lg:block"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: animationDelay + 1.3, duration: 0.6 }}
        className="absolute bottom-12 right-32 w-2 h-2 bg-foreground/20 rounded-full hidden lg:block"
      />
    </section>
  );
}
