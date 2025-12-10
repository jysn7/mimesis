/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Plus, X } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import GeometricBackground from "../../components/GeometricBgProps";
import { categories } from "../../data/project";

export default function AddProject() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "WEBDEV",
    difficulty: "Intermediate" as "Beginner" | "Intermediate" | "Advanced",
    timeEstimate: "",
  });

  const [technologies, setTechnologies] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([]);
  const [learningOutcomes, setLearningOutcomes] = useState<string[]>([]);

  const [newTech, setNewTech] = useState("");
  const [newFeature, setNewFeature] = useState("");
  const [newOutcome, setNewOutcome] = useState("");

  const handleAddTech = () => {
    if (newTech.trim() && !technologies.includes(newTech.trim())) {
      setTechnologies([...technologies, newTech.trim()]);
      setNewTech("");
    }
  };

  const handleAddFeature = () => {
    if (newFeature.trim() && !features.includes(newFeature.trim())) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature("");
    }
  };

  const handleAddOutcome = () => {
    if (newOutcome.trim() && !learningOutcomes.includes(newOutcome.trim())) {
      setLearningOutcomes([...learningOutcomes, newOutcome.trim()]);
      setNewOutcome("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description) {
      alert("Please fill in the required fields (title and description).");
      return;
    }

    if (technologies.length === 0 || features.length === 0 || learningOutcomes.length === 0) {
      alert("Please add at least one technology, feature, and learning outcome.");
      return;
    }

    try {
      const response = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          category: formData.category,
          difficulty: formData.difficulty,
          technologies,
          features,
          learningOutcomes,
          timeEstimate: formData.timeEstimate,
        }),
      });

      if (!response.ok) {
        const error = (await response.json()) as { message?: string };
        alert(`Error: ${error.message ?? "Failed to submit project"}`);
        return;
      }

      alert("Project submitted successfully! It will be reviewed and added to the portfolio.");
      setFormData({
        title: "",
        description: "",
        category: "Networking",
        difficulty: "Beginner",
        timeEstimate: "",
      });
      setTechnologies([]);
      setFeatures([]);
      setLearningOutcomes([]);

      setTimeout(() => router.push("/"), 2000);
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred while submitting your project. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <GeometricBackground variant="sparse" />
      <Header />

      <main className="pt-24 px-6 pb-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Back Link */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => router.push("/")}
            className="inline-flex mb-12 items-center gap-2 text-sm text-muted-foreground cursor-pointer"
            whileHover={{ x: -8, color: 'var(--foreground)' }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div whileHover={{ x: -8 }}>
              <ArrowLeft size={16} />
            </motion.div>
            Back to projects
          </motion.button>

          {/* Header Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.5rem,8vw,5rem)] leading-[0.9] text-foreground mb-4"
              >
                ADD PROJECT
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-muted-foreground max-w-md"
              >
                Contribute to the community by sharing your project idea. Help others build their portfolios.
              </motion.p>
            </div>

            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="hidden lg:flex items-center justify-end"
            >
              <svg className="w-32 h-32 text-foreground/10" viewBox="0 0 100 100">
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5, duration: 1.5 }}
                />
                <motion.line
                  x1="50"
                  y1="20"
                  x2="50"
                  y2="80"
                  stroke="currentColor"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                />
                <motion.line
                  x1="20"
                  y1="50"
                  x2="80"
                  y2="50"
                  stroke="currentColor"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                />
              </svg>
            </motion.div>
          </div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8"
          >
            {/* Left Column - Basic Info */}
            <div className="space-y-8">
              <div className="border-b border-foreground/10 pb-4 mb-4">
                <h2 className="text-xs uppercase tracking-wider text-muted-foreground">Basic Information</h2>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Project Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-transparent border rounded-lg border-foreground/20 px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors"
                  style={{ borderRadius: '0.5rem' }}
                  placeholder="Enter project title..."
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={5}
                  className="w-full bg-transparent border rounded-lg border-foreground/20 px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors resize-none"
                  style={{ borderRadius: '0.5rem' }}
                  placeholder="Describe the project idea in detail..."
                />
              </div>

              {/* Category & Difficulty */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-background border rounded-lg border-foreground/20 px-4 py-3 text-foreground focus:border-foreground focus:outline-none transition-colors appearance-none cursor-pointer"
                    style={{ borderRadius: '0.5rem' }}
                  >
                    {categories.filter(c => c !== "ALL").map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Difficulty</label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as "Beginner" | "Intermediate" | "Advanced" })}
                    className="w-full bg-background border rounded-lg border-foreground/20 px-4 py-3 text-foreground focus:border-foreground focus:outline-none transition-colors appearance-none cursor-pointer"
                    style={{ borderRadius: '0.5rem' }}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              {/* Time Estimate */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Time Estimate</label>
                <input
                  type="text"
                  value={formData.timeEstimate}
                  onChange={(e) => setFormData({ ...formData, timeEstimate: e.target.value })}
                  className="w-full bg-transparent border rounded-lg border-foreground/20 px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors"
                  style={{ borderRadius: '0.5rem' }}
                  placeholder="e.g., 3-4 weeks"
                />
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-8">
              <div className="border-b border-foreground/10 pb-4 mb-4">
                <h2 className="text-xs uppercase tracking-wider text-muted-foreground">Project Details</h2>
              </div>

              {/* Technologies */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Technologies</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newTech}
                    onChange={(e) => setNewTech(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTech())}
                    className="flex-1 bg-transparent border rounded-lg border-foreground/20 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors"
                    style={{ borderRadius: '0.5rem' }}
                    placeholder="Add technology..."
                  />
                  <motion.button
                    type="button"
                    onClick={handleAddTech}
                    className="px-4 py-2 border rounded-lg text-foreground cursor-pointer"
                    style={{
                      borderColor: 'var(--border)',
                      borderRadius: '0.5rem'
                    }}
                    whileHover={{ 
                      scale: 1.08,
                      backgroundColor: 'var(--foreground)',
                      color: 'var(--background)',
                      borderColor: 'var(--foreground)',
                      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)'
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    onMouseEnter={(e) => {
                      (e.currentTarget.style as any).borderColor = 'var(--foreground)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget.style as any).borderColor = 'var(--border)';
                    }}
                  >
                    <Plus size={16} />
                  </motion.button>
                </div>
                <div className="flex flex-wrap gap-2 min-h-10">
                  {technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs border rounded-lg border-foreground/20 text-muted-foreground flex items-center gap-2" style={{ borderRadius: '0.375rem' }}>
                      {tech}
                      <button type="button" onClick={() => setTechnologies(technologies.filter(t => t !== tech))} className="hover:text-foreground cursor-pointer">
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Key Features</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddFeature())}
                    className="flex-1 bg-transparent border rounded-lg border-foreground/20 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors"
                    style={{ borderRadius: '0.5rem' }}
                    placeholder="Add feature..."
                  />
                  <motion.button
                    type="button"
                    onClick={handleAddFeature}
                    className="px-4 py-2 border rounded-lg text-foreground cursor-pointer"
                    style={{
                      borderColor: 'var(--border)',
                      borderRadius: '0.5rem'
                    }}
                    whileHover={{ 
                      scale: 1.08,
                      backgroundColor: 'var(--foreground)',
                      color: 'var(--background)',
                      borderColor: 'var(--foreground)',
                      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)'
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    onMouseEnter={(e) => {
                      (e.currentTarget.style as any).borderColor = 'var(--foreground)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget.style as any).borderColor = 'var(--border)';
                    }}
                  >
                    <Plus size={16} />
                  </motion.button>
                </div>
                <div className="flex flex-wrap gap-2 min-h-10">
                  {features.map((feature) => (
                    <span key={feature} className="px-3 py-1 text-xs border rounded-lg border-foreground/20 text-muted-foreground flex items-center gap-2" style={{ borderRadius: '0.375rem' }}>
                      {feature}
                      <button type="button" onClick={() => setFeatures(features.filter(f => f !== feature))} className="hover:text-foreground cursor-pointer">
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Learning Outcomes */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">Learning Outcomes</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newOutcome}
                    onChange={(e) => setNewOutcome(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddOutcome())}
                    className="flex-1 bg-transparent border rounded-lg border-foreground/20 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors"
                    style={{ borderRadius: '0.5rem' }}
                    placeholder="Add learning outcome..."
                  />
                  <motion.button
                    type="button"
                    onClick={handleAddOutcome}
                    className="px-4 py-2 border rounded-lg text-foreground cursor-pointer"
                    style={{
                      borderColor: 'var(--border)',
                      borderRadius: '0.5rem'
                    }}
                    whileHover={{ 
                      scale: 1.08,
                      backgroundColor: 'var(--foreground)',
                      color: 'var(--background)',
                      borderColor: 'var(--foreground)',
                      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)'
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    onMouseEnter={(e) => {
                      (e.currentTarget.style as any).borderColor = 'var(--foreground)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget.style as any).borderColor = 'var(--border)';
                    }}
                  >
                    <Plus size={16} />
                  </motion.button>
                </div>
                <div className="flex flex-wrap gap-2 min-h-10">
                  {learningOutcomes.map((outcome) => (
                    <span key={outcome} className="px-3 py-1 text-xs border rounded-lg border-foreground/20 text-muted-foreground flex items-center gap-2" style={{ borderRadius: '0.375rem' }}>
                      {outcome}
                      <button type="button" onClick={() => setLearningOutcomes(learningOutcomes.filter(o => o !== outcome))} className="hover:text-foreground cursor-pointer">
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="lg:col-span-2 pt-8 border-t border-foreground/10">
              <motion.button
                type="submit"
                className="relative w-full py-4 font-medium text-sm uppercase tracking-wider cursor-pointer overflow-hidden group"
                style={{
                  backgroundColor: 'var(--primary)',
                  color: 'var(--primary-foreground)',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                whileHover="hover"
                whileTap={{ scale: 0.98 }}
              >
                {/* Animated background overlay */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    backgroundColor: 'var(--foreground)',
                  }}
                  initial={{ x: '-100%' }}
                  variants={{
                    hover: {
                      x: 0,
                      transition: {
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                />
                
                {/* Button text */}
                <motion.span
                  className="relative z-10 flex items-center justify-center gap-2"
                  variants={{
                    hover: {
                      color: 'var(--background)',
                    },
                  }}
                >
                  <span>Submit Project</span>
                  <motion.svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="inline-block"
                    variants={{
                      hover: {
                        x: 4,
                        transition: {
                          duration: 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                    }}
                  >
                    <path
                      d="M1 8H15M15 8L8 1M15 8L8 15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                </motion.span>

                {/* Corner accents */}
                <motion.div
                  className="absolute top-0 left-0 w-4 h-4 border-t border-l"
                  style={{ borderColor: 'var(--primary-foreground)' }}
                  initial={{ opacity: 0 }}
                  variants={{
                    hover: {
                      opacity: 1,
                      transition: { duration: 0.2 },
                    },
                  }}
                />
                <motion.div
                  className="absolute bottom-0 right-0 w-4 h-4 border-b border-r"
                  style={{ borderColor: 'var(--primary-foreground)' }}
                  initial={{ opacity: 0 }}
                  variants={{
                    hover: {
                      opacity: 1,
                      transition: { duration: 0.2 },
                    },
                  }}
                />
              </motion.button>
            </div>
          </motion.form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
