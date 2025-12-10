"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Layers, Target, Zap } from "lucide-react";
import type { Project } from "../../data/project";
import { projects } from "../../data/project";

export default function ProjectDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = (searchParams?.get("id")) ?? "";
  const project = projects.find((p: Project) => p.id === id);

  if (!project) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h1 className="font-display text-4xl text-foreground mb-4">Project Not Found</h1>
          <button
            onClick={() => router.push("/")}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Link */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        onClick={() => router.push("/")}
        className="inline-flex rounded-lg items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12"
      >
        <ArrowLeft size={16} />
        Back to projects
      </motion.button>

      {/* Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* Main Title Section */}
        <div className="lg:col-span-8">
          {/* Category & Difficulty */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {project.category}
            </span>
            <span
              className={`text-xs px-3 py-1 rounded border ${
                project.difficulty === "Beginner"
                  ? "border-green-500/50 text-green-400"
                  : project.difficulty === "Intermediate"
                  ? "border-yellow-500/50 text-yellow-400"
                  : "border-red-500/50 text-red-400"
              }`}
            >
              {project.difficulty}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.5rem,8vw,5rem)] leading-[0.9] text-foreground mb-8"
          >
            {project.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-lg text-muted-foreground leading-relaxed max-w-2xl"
          >
            {project.description}
          </motion.p>
        </div>

        {/* Side Info Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="lg:col-span-4"
        >
          <div className="border backdrop-blur rounded-lg border-foreground/20 p-6 bg-card/50" style={{ borderRadius: '0.5rem' }}>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-foreground/10">
              <Clock size={18} className="text-muted-foreground" />
              <div>
                <span className="text-xs text-muted-foreground block">Estimated time</span>
                <span className="text-sm text-foreground font-medium">{project.timeEstimate}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Difficulty</span>
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 ${
                        (project.difficulty === "Beginner" && level <= 1) ||
                        (project.difficulty === "Intermediate" && level <= 2) ||
                        (project.difficulty === "Advanced" && level <= 3)
                          ? project.difficulty === "Beginner"
                            ? "bg-green-400"
                            : project.difficulty === "Intermediate"
                            ? "bg-yellow-400"
                            : "bg-red-400"
                          : "bg-foreground/10"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Category</span>
                <p className="text-sm text-foreground mt-1">{project.category}</p>
              </div>
            </div>

            {/* <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-6 py-3 bg-foreground text-background text-sm font-medium flex items-center justify-center gap-2 hover:bg-foreground/90 transition-colors"
            >
              Start Building
              <ArrowUpRight size={14} />
            </motion.button> */}
          </div>
        </motion.div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="border rounded-lg backdrop-blur  border-foreground/10 p-6 bg-card/30"
          style={{ borderRadius: '0.5rem' }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center" style={{ borderRadius: '0.375rem' }}>
              <Layers size={18} className="text-foreground" />
            </div>
            <h3 className="font-display text-lg text-foreground">Technologies</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech: string, idx: number) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + idx * 0.05 }}
                className="px-3 py-1.5 text-xs border border-foreground/20 text-muted-foreground hover:border-foreground/50 hover:text-foreground transition-colors cursor-default"
                style={{ borderRadius: '0.375rem' }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="border rounded-lg backdrop-blur  border-foreground/10 p-6 bg-card/30"
          style={{ borderRadius: '0.5rem' }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center" style={{ borderRadius: '0.375rem' }}>
              <Zap size={18} className="text-foreground" />
            </div>
            <h3 className="font-display text-lg text-foreground">Key Features</h3>
          </div>
          <ul className="space-y-3">
            {project.features.map((feature: string, idx: number) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + idx * 0.05 }}
                className="text-sm text-muted-foreground flex items-start gap-3"
              >
                <span className="w-1.5 h-1.5 bg-foreground/40 rounded-full mt-2 shrink-0" style={{ borderRadius: '9999px' }} />
                {feature}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Learning Outcomes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="border backdrop-blur rounded-lg border-foreground/10 p-6 bg-card/30 md:col-span-2 lg:col-span-1"
          style={{ borderRadius: '0.5rem' }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 border border-foreground/20 flex items-center justify-center" style={{ borderRadius: '0.375rem' }}>
              <Target size={18} className="text-foreground" />
            </div>
            <h3 className="font-display text-lg text-foreground">Learning Outcomes</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {project.learningOutcomes.map((outcome: string, idx: number) => (
              <motion.div
                key={outcome}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + idx * 0.05 }}
                className="text-sm text-muted-foreground p-3 bg-secondary/50 border rounded-lg border-foreground/5"
                style={{ borderRadius: '0.5rem' }}
              >
                {outcome}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Decorative bottom element */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mt-16 h-px bg-linear-to-r from-transparent via-foreground/20 to-transparent origin-center"
      />
    </div>
  );
}
