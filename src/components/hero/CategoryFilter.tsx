/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, X } from "lucide-react";
import { useOnboarding } from "../OnboardingContext";
import { categories } from "../../data/project";
import type { Category } from "../../data/project";

interface CategoryFilterProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedTechs: string[];
  onTechChange: (techs: string[]) => void;
}

const techStacks = [
  "React",
  "Node.js",
  "Python",
  "TypeScript",
  "PostgreSQL",
  "MongoDB",
  "Flask",
  "TensorFlow",
  "Arduino",
  "Docker",
];

export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  selectedTechs,
  onTechChange,
}: CategoryFilterProps) {
  const { isOnboarding } = useOnboarding();
  const animationDelay = isOnboarding ? 5.4 : 0;
  const [techDropdownOpen, setTechDropdownOpen] = useState(false);

  const toggleTech = (tech: string) => {
    if (selectedTechs.includes(tech)) {
      onTechChange(selectedTechs.filter((t) => t !== tech));
    } else {
      onTechChange([...selectedTechs, tech]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: animationDelay + 0.6, duration: 0.5 }}
      className="px-6 py-8 space-y-6"
    >
      {/* Search Bar */}
      <div className="relative backdrop-blur rounded-lg max-w-md">
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2"
          style={{ color: 'var(--muted-foreground)' }}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects..."
          className="w-full  rounded-lg bg-transparent pl-11 pr-4 py-3 text-sm transition-colors"
          style={{
            borderWidth: '1px',
            borderColor: 'var(--border)',
            color: 'var(--foreground)',
            fontSize: '0.875rem',
          }}
          onFocus={(e) => {
            (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 1)';
          }}
          onBlur={(e) => {
            (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 0.2)';
          }}
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute rounded-lg right-4 top-1/2 -translate-y-1/2 transition-colors cursor-pointer"
            style={{ color: 'var(--muted-foreground)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--foreground)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Category Buttons */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: animationDelay + 0.7 + index * 0.03 }}
              onClick={() => onCategoryChange(category)}
              className="px-4 backdrop-blur rounded-lg py-2 text-xs font-medium cursor-pointer"
              style={activeCategory === category ? {
                backgroundColor: 'var(--foreground)',
                color: 'var(--background)',
                borderWidth: '1px',
                borderColor: 'var(--border)',
              } : {
                backgroundColor: 'transparent',
                color: 'var(--foreground)',
                borderWidth: '1px',
                borderColor: 'var(--border)',
              }}
              whileHover={activeCategory !== category ? { 
                scale: 1.05,
                borderColor: 'var(--border)'
              } : { scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={(e) => {
                if (activeCategory !== category) {
                  (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 1)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeCategory !== category) {
                  (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 0.3)';
                }
              }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-8" style={{ backgroundColor: 'var(--foreground)', opacity: 0.2 }} />

        {/* Tech Stack Dropdown */}
        <div className="relative">
          <motion.button
            onClick={() => setTechDropdownOpen(!techDropdownOpen)}
            className="flex rounded-lg items-center gap-2 px-4 py-2 text-xs font-medium cursor-pointer"
            style={selectedTechs.length > 0 ? {
              backgroundColor: 'var(--foreground)',
              color: 'var(--background)',
              borderWidth: '1px',
              borderColor: 'var(--border)',
            } : {
              backgroundColor: 'transparent',
              color: 'var(--foreground)',
              borderWidth: '1px',
              borderColor: 'var(--border)',
            }}
            whileHover={selectedTechs.length === 0 ? {
              scale: 1.05,
              borderColor: 'rgba(245, 243, 240, 1)'
            } : { scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={(e) => {
              if (selectedTechs.length === 0) {
                (e.currentTarget.style as any).borderColor = 'var(--border)';
              }
            }}
            onMouseLeave={(e) => {
              if (selectedTechs.length === 0) {
                (e.currentTarget.style as any).borderColor = 'var(--border)';
              }
            }}
          >
            STACK {selectedTechs.length > 0 && `(${selectedTechs.length})`}
            <ChevronDown
              size={14}
              className={`transition-transform duration-300 ${
                techDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </motion.button>

          <AnimatePresence>
            {techDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute  top-full left-0 mt-2 w-48 z-50 shadow-xl"
                style={{
                  backgroundColor: 'var(--card)',
                  borderWidth: '1px',
                  borderColor: 'rgba(245, 243, 240, 0.2)',
                }}
              >
                <div className="p-2 max-h-64 overflow-y-auto">
                  {techStacks.map((tech) => (
                    <button
                      key={tech}
                      onClick={() => toggleTech(tech)}
                      className="w-full text-left px-3 py-2 text-xs transition-colors cursor-pointer"
                      style={selectedTechs.includes(tech) ? {
                        backgroundColor: 'rgba(245, 243, 240, 0.1)',
                        color: 'var(--foreground)',
                      } : {
                        color: 'var(--muted-foreground)',
                      }}
                      onMouseEnter={(e) => {
                        if (!selectedTechs.includes(tech)) {
                          (e.currentTarget as HTMLElement).style.color = 'var(--foreground)';
                          (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(245, 243, 240, 0.05)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!selectedTechs.includes(tech)) {
                          (e.currentTarget as HTMLElement).style.color = 'var(--muted-foreground)';
                          (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                        }
                      }}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          style={{
                            width: '12px',
                            height: '12px',
                            borderWidth: '1px',
                            borderColor: selectedTechs.includes(tech) ? 'var(--foreground)' : 'var(--foreground)',
                            backgroundColor: selectedTechs.includes(tech) ? 'var(--foreground)' : 'transparent',
                          }}
                        />
                        {tech}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Active Filters */}
      {selectedTechs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex flex-wrap items-center gap-2"
        >
          <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Active filters:</span>
          {selectedTechs.map((tech) => (
            <button
              key={tech}
              onClick={() => toggleTech(tech)}
              className="flex rounded items-center gap-1 px-2 py-1 text-xs transition-colors cursor-pointer"
              style={{
                borderWidth: '1px',
                borderColor: 'rgba(245, 243, 240, 0.3)',
                color: 'var(--foreground)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 1)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 0.3)';
              }}
            >
              {tech}
              <X size={10} />
            </button>
          ))}
          <button
            onClick={() => onTechChange([])}
            className="text-xs transition-colors underline cursor-pointer"
            style={{ color: 'var(--muted-foreground)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--foreground)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted-foreground)')}
          >
            Clear all
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
