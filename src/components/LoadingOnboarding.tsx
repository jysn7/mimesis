"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useOnboarding } from "./OnboardingContext";

export default function LoadingOnboarding() {
  const { isOnboarding } = useOnboarding();
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOnboarding || !mounted) {
    return null;
  }

  const letters = "MIMESIS".split("");

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 flex items-center justify-center"
      style={{ 
        backgroundColor: "var(--background)",
        zIndex: 9999,
        pointerEvents: "auto"
      }}
    >
      {/* Background Grid */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1.2 }}
          className="absolute w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 24px,
              ${theme === "dark" ? "rgba(245, 243, 240, 0.03)" : "rgba(26, 26, 26, 0.03)"} 24px,
              ${theme === "dark" ? "rgba(245, 243, 240, 0.03)" : "rgba(26, 26, 26, 0.03)"} 28px
            ),
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 24px,
              ${theme === "dark" ? "rgba(245, 243, 240, 0.03)" : "rgba(26, 26, 26, 0.03)"} 24px,
              ${theme === "dark" ? "rgba(245, 243, 240, 0.03)" : "rgba(26, 26, 26, 0.03)"} 28px
            )`,
          }}
        />
      </div>

      <div className="relative w-full h-full flex items-center justify-center">
        {/* Bottom Right Content */}
        <div className="absolute bottom-16 font-display right-16 flex flex-col items-end gap-8">
          {/* Animated Text */}
          <div className="flex gap-1">
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1] as const,
                }}
                className="text-[5rem] md:text-[7rem] lg:text-[12rem] font-bold leading-none"
                style={{
                  color: "var(--foreground)",
                  fontFamily: "inherit",
                  letterSpacing: "-0.02em",
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Loader */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
            className="relative w-12 h-12"
          >
            <svg
              viewBox="0 0 48 48"
              fill="none"
              className="w-full h-full"
              stroke="currentColor"
              strokeWidth="2"
              style={{ color: "var(--foreground)" }}
            >
              <circle cx="24" cy="24" r="20" opacity="0.2" />
              <circle
                cx="24"
                cy="24"
                r="20"
                strokeDasharray="31.4 125.6"
                strokeDashoffset="0"
              />
            </svg>
          </motion.div>
        </div>

        {/* Optional Center Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: `radial-gradient(circle, var(--foreground) 0%, transparent 70%)`,
            filter: "blur(80px)",
          }}
        />
      </div>
    </motion.div>
  );
}
