"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-sm"
      style={{
        backgroundColor: 'var(--background)',
        opacity: 0.8,
      }}
    >
      <Link
        href="/"
        className="font-display text-2xl py-1.5 px-3 rounded-lg transition-opacity cursor-pointer"
        style={{ color: 'var(--background)', backgroundColor: 'var(--foreground)'}}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
      >
        M
      </Link>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <Link
          href="/auth"
          className="px-4 py-2 text-sm font-medium rounded-lg transition-colors"
          style={{
            color: 'var(--foreground)',
            borderWidth: '1px',
            borderColor: 'var(--border)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--accent)';
            e.currentTarget.style.borderColor = 'var(--accent)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.borderColor = 'var(--border)';
          }}
        >
          Sign In
        </Link>
        <motion.div
          className="relative overflow-hidden"
          whileHover="hover"
          initial="initial"
        >
          <Link
            href="/add-project"
            className="relative flex rounded-lg items-center gap-2 px-4 py-2 text-sm font-medium cursor-pointer z-10"
            style={{
              borderWidth: '1px',
              borderColor: 'var(--border)',
              color: 'var(--foreground)',
            }}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 rounded-lg"
              style={{
                backgroundColor: 'var(--foreground)',
              }}
              variants={{
                initial: { scale: 0, opacity: 0 },
                hover: {
                  scale: 1,
                  opacity: 1,
                  transition: {
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            />
            
            {/* Text content */}
            <motion.span
              className="relative z-10"
              variants={{
                hover: {
                  color: 'var(--background)',
                  transition: { duration: 0.2 },
                },
              }}
            >
              Add project
            </motion.span>
            
            <motion.div
              variants={{
                initial: { x: 0 },
                hover: {
                  x: 4,
                  transition: {
                    duration: 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              <ArrowRight size={16} className="relative z-10" />
            </motion.div>

            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 rounded-lg bg-linear-to-r from-transparent via-white to-transparent opacity-0"
              style={{ transform: 'translateX(-100%)' }}
              variants={{
                hover: {
                  opacity: [0, 0.2, 0],
                  x: ['0%', '200%'],
                  transition: {
                    duration: 0.8,
                    ease: 'easeInOut',
                  },
                },
              }}
            />
          </Link>
        </motion.div>
      </div>
    </motion.header>
  );
}
