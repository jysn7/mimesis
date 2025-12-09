"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useOnboarding } from "../OnboardingContext";
import ProjectCard from "./ProjectCard";
import type { Project } from "../../data/project";

interface ProjectGridProps {
  projects: Project[];
}

const ProjectGrid = ({ projects }: ProjectGridProps) => {
  const { isOnboarding } = useOnboarding();
  const animationDelay = isOnboarding ? 5.4 : 0;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: animationDelay + 0.8 }}
      className="px-6 py-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

export default ProjectGrid;
