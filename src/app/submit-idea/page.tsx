/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/prefer-nullish-coalescing, @typescript-eslint/no-unsafe-argument */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import GeometricBackground from "../../components/GeometricBgProps";

type SubmissionStatus = "idle" | "loading" | "success" | "error";

export default function SubmitIdea() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "WEBDEV",
    difficulty: "Intermediate",
  });

  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/ideas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage("✨ Idea submitted successfully! Thank you for contributing.");
        setFormData({
          title: "",
          description: "",
          category: "WEBDEV",
          difficulty: "Intermediate",
        });
        // Reset after 3 seconds
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
        setMessage(data.message || "Failed to submit idea");
      }
    } catch (error) {
      setStatus("error");
      setMessage("An error occurred while submitting your idea");
      console.error("Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <GeometricBackground />
      <Header />

      <main className="flex-1 w-full px-6 py-16">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <Link href="/">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-foreground transition-colors mb-12"
            >
              <ArrowLeft size={20} />
              Back to Projects
            </motion.button>
          </Link>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <h1 className="font-display text-[clamp(3rem,12vw,6rem)] leading-[0.85] text-foreground mb-4">
              SUBMIT AN IDEA
            </h1>
            <p className="text-muted-foreground max-w-xl">
              Have an innovative project idea? Share it with our community and
              help others learn and grow.
            </p>
          </motion.div>

          {/* Status Messages */}
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-green-500/10 border border-green-500/30 flex items-center gap-3"
            >
              <CheckCircle size={20} className="text-green-500" />
              <p className="text-green-400">{message}</p>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-red-500/10 border border-red-500/30 flex items-center gap-3"
            >
              <AlertCircle size={20} className="text-red-500" />
              <p className="text-red-400">{message}</p>
            </motion.div>
          )}

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Title Input */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-3">
                Project Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Enter your project title"
                disabled={status === "loading"}
                className="w-full bg-card border border-foreground/20 px-4 py-3 text-foreground placeholder-muted-foreground focus:border-foreground focus:outline-none transition-colors disabled:opacity-50"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-3">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Describe your project idea in detail..."
                rows={6}
                disabled={status === "loading"}
                className="w-full bg-card border border-foreground/20 px-4 py-3 text-foreground placeholder-muted-foreground focus:border-foreground focus:outline-none transition-colors resize-none disabled:opacity-50"
              />
            </div>

            {/* Category and Difficulty Row */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  disabled={status === "loading"}
                  className="w-full bg-card border border-foreground/20 px-4 py-3 text-foreground focus:border-foreground focus:outline-none transition-colors appearance-none cursor-pointer disabled:opacity-50"
                >
                  <option value="WEBDEV">Web Development</option>
                  <option value="NETWORKING">Networking</option>
                  <option value="MICROCONTROLLERS">Microcontrollers</option>
                  <option value="DATA SCIENCE">Data Science</option>
                  <option value="MOBILE">Mobile</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="SECURITY">Security</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-3">
                  Difficulty
                </label>
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                  disabled={status === "loading"}
                  className="w-full bg-card border border-foreground/20 px-4 py-3 text-foreground focus:border-foreground focus:outline-none transition-colors appearance-none cursor-pointer disabled:opacity-50"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={status === "loading"}
              whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
              whileTap={{ scale: status === "loading" ? 1 : 0.98 }}
              className="w-full bg-cream text-cream-foreground py-4 px-6 font-display uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-opacity-80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Send size={18} />
                  </motion.div>
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Submit Idea
                </>
              )}
            </motion.button>
          </motion.form>

          {/* Note about authentication */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-12 p-4 border border-muted text-muted-foreground text-sm"
          >
            <p>
              💡 <strong>Note:</strong> Authentication via Clerk will be required to submit ideas. 
              Your submission will be reviewed by our team before appearing on the site.
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
