"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setIsAnimating(true);
    
    // Switch theme immediately
    setTheme(theme === "dark" ? "light" : "dark");
    
    // Create animated overlay with fade effect
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${theme === "dark" ? "#0A0A0A" : "#E8E4DF"};
      opacity: 1;
      z-index: 9999;
      pointer-events: none;
    `;
    
    document.body.appendChild(overlay);

    // Fade out the overlay to reveal the new theme
    overlay.animate(
      [
        { opacity: 1 },
        { opacity: 0 }
      ],
      {
        duration: 400,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'forwards'
      }
    );

    // Cleanup after animation
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        document.body.removeChild(overlay);
      }
      setIsAnimating(false);
    }, 400);
  };

  if (!mounted) {
    return (
      <div className="w-10 h-10" />
    );
  }

  return (
    <motion.button
      onClick={toggleTheme}
      disabled={isAnimating}
      className="relative p-2 rounded-full cursor-pointer"
      style={{
        backgroundColor: 'var(--background)',
        borderWidth: '1px',
        borderColor: 'var(--border)',
      }}
      whileHover={{
        scale: 1.05,
        borderColor: 'var(--foreground)',
      }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
          }}
        >
          {theme === "dark" ? (
            <Moon size={18} style={{ color: 'var(--foreground)' }} />
          ) : (
            <Sun size={18} style={{ color: 'var(--foreground)' }} />
          )}
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
}
