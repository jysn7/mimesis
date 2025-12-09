"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
// import { ThumbsUp, ThumbsDown } from "lucide-react"; // TODO: Uncomment when like/dislike feature is enabled
import type { Project } from "../../data/project";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [isHovering, setIsHovering] = useState(false);
  // TODO: Uncomment when like/dislike feature is enabled
  // const [likes, setLikes] = useState(0);
  // const [dislikes, setDislikes] = useState(0);
  // const [userLike, setUserLike] = useState<"like" | "dislike" | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.1 * (index % 9),
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link
        href={`/project-detail?id=${project.id}`}
        className="group rounded-lg block relative overflow-hidden transition-all duration-500 hover:shadow-lg hover:scale-105 cursor-pointer"
        style={{
          backgroundColor: 'var(--card)',
          borderWidth: '1px',
          borderColor: 'var(--border)',
        }}
        onMouseEnter={(e) => {
          setIsHovering(true);
          const el = e.currentTarget as HTMLElement;
          el.style.backgroundColor = 'rgba(21, 21, 21, 0.6)';
          el.style.borderColor = 'rgba(245, 243, 240, 0.4)';
        }}
        onMouseLeave={(e) => {
          setIsHovering(false);
          const el = e.currentTarget as HTMLElement;
          el.style.backgroundColor = 'var(--card)';
          el.style.borderColor = 'rgba(245, 243, 240, 0.2)';
        }}
      >
        {/* Main Content */}
        <div className="p-5 min-h-[200px] flex flex-col">
          {/* Category + Difficulty */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              {project.category}
            </span>

            <span
              className={`text-[10px] px-2 py-0.5 rounded border ${
                project.difficulty === "Beginner"
                  ? "border-green-500/50 text-green-400"
                  : project.difficulty === "Intermediate"
                  ? "border-yellow-500/50 text-yellow-400"
                  : "border-red-500/50 text-red-400"
              }`}
            >
              {project.difficulty}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display text-lg leading-tight mb-2 transition-colors" style={{ color: 'var(--foreground)' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--cream)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--foreground)')}>
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-muted-foreground line-clamp-2 mb-4 grow">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[10px] border border-foreground/15 text-muted-foreground"
              >
                {tech}
              </span>
            ))}

            {project.technologies.length > 3 && (
              <span className="px-2 py-0.5 text-[10px] text-muted-foreground">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          {/* Time Estimate */}
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <Clock size={10} />
            {project.timeEstimate}
          </div>

          {/* Like/Dislike Buttons */}
        {/* <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <motion.button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (userLike === "like") {
                setLikes(Math.max(0, likes - 1));
                setUserLike(null);
              } else {
                if (userLike === "dislike") {
                  setDislikes(Math.max(0, dislikes - 1));
                }
                setLikes(likes + 1);
                setUserLike("like");
              }
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-md transition-all duration-300 flex items-center gap-1"
            style={{
              backgroundColor: userLike === "like" ? "rgba(34, 197, 94, 0.2)" : "rgba(245, 243, 240, 0.1)",
              borderWidth: "1px",
              borderColor: userLike === "like" ? "rgba(34, 197, 94, 0.5)" : "transparent",
            }}
          >
            <ThumbsUp
              size={16}
              style={{ color: userLike === "like" ? "rgb(34, 197, 94)" : "var(--muted-foreground)" }}
            />
            {likes > 0 && (
              <span className="text-xs" style={{ color: userLike === "like" ? "rgb(34, 197, 94)" : "var(--muted-foreground)" }}>
                {likes}
              </span>
            )}
          </motion.button>

          <motion.button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (userLike === "dislike") {
                setDislikes(Math.max(0, dislikes - 1));
                setUserLike(null);
              } else {
                if (userLike === "like") {
                  setLikes(Math.max(0, likes - 1));
                }
                setDislikes(dislikes + 1);
                setUserLike("dislike");
              }
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-md transition-all duration-300 flex items-center gap-1"
            style={{
              backgroundColor: userLike === "dislike" ? "rgba(239, 68, 68, 0.2)" : "rgba(245, 243, 240, 0.1)",
              borderWidth: "1px",
              borderColor: userLike === "dislike" ? "rgba(239, 68, 68, 0.5)" : "transparent",
            }}
          >
            <ThumbsDown
              size={16}
              style={{ color: userLike === "dislike" ? "rgb(239, 68, 68)" : "var(--muted-foreground)" }}
            />
            {dislikes > 0 && (
              <span className="text-xs" style={{ color: userLike === "dislike" ? "rgb(239, 68, 68)" : "var(--muted-foreground)" }}>
                {dislikes}
              </span>
            )}
          </motion.button>
        </div> */}
        </div>

        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{
            backgroundColor: 'var(--foreground)',
            opacity: isHovering ? 0.95 : 0,
            pointerEvents: isHovering ? 'auto' : 'none',
          }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="text-center">
            <span className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--background)' }}>
              View Project
              <motion.span
                initial={{ x: 0, y: 0 }}
                whileHover={{ x: 4, y: -4 }}
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </span>
          </div>
        </motion.div>

        {/* Corner Decoration */}
        <div className="absolute bottom-2 right-2 w-2 h-2 transition-colors duration-300" style={{ borderRight: '1px solid', borderBottom: '1px solid', borderColor: 'var(--foreground)', opacity: 0.2 }} />

        
      </Link>
    </motion.div>
  );
}
