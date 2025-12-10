"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock, User } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import GeometricBackground from "../../components/GeometricBgProps";

type AuthMode = "login" | "signup";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
      const body =
        mode === "login"
          ? { email, password }
          : { email, password, name };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const data = (await response.json()) as { message?: string };
        setError(data.message ?? "Authentication failed");
        return;
      }

      const data = (await response.json()) as { token?: string };
      if (data.token) {
        localStorage.setItem("authToken", data.token);
        router.push("/profile");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <GeometricBackground variant="sparse" />
      <Header />

      <main className="pt-24 px-6 pb-16 relative z-10">
        <div className="max-w-md mx-auto">
          {/* Back Link */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => router.push("/")}
            className="inline-flex mb-12 items-center gap-2 text-sm text-muted-foreground cursor-pointer"
            whileHover={{ x: -8, color: "var(--foreground)" }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={16} />
            Back to home
          </motion.button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="font-display text-4xl text-foreground mb-2">
              {mode === "login" ? "Welcome Back" : "Join Us"}
            </h1>
            <p className="text-muted-foreground">
              {mode === "login"
                ? "Sign in to your account"
                : "Create an account to share your ideas"}
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400"
              >
                {error}
              </motion.div>
            )}

            {/* Name Field (Signup Only) */}
            {mode === "signup" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent border rounded-lg border-foreground/20 pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors"
                    style={{ borderRadius: "0.5rem" }}
                    placeholder="John Doe"
                    required
                  />
                </div>
              </motion.div>
            )}

            {/* Email Field */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: mode === "signup" ? 0.4 : 0.3 }}
            >
              <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Email
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border rounded-lg border-foreground/20 pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors"
                  style={{ borderRadius: "0.5rem" }}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </motion.div>

            {/* Password Field */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: mode === "signup" ? 0.5 : 0.4 }}
            >
              <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent border rounded-lg border-foreground/20 pl-10 pr-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-foreground focus:outline-none transition-colors"
                  style={{ borderRadius: "0.5rem" }}
                  placeholder="••••••••"
                  required
                />
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              className="relative w-full py-3 font-medium text-sm uppercase tracking-wider cursor-pointer overflow-hidden group rounded-lg"
              style={{
                backgroundColor: loading ? "var(--foreground)/50" : "var(--foreground)",
                color: "var(--background)",
                borderRadius: "0.5rem",
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: mode === "signup" ? 0.6 : 0.5 }}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? "Loading..." : mode === "login" ? "Sign In" : "Create Account"}
            </motion.button>

            {/* Toggle Mode */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: mode === "signup" ? 0.7 : 0.6 }}
              className="text-center text-sm text-muted-foreground"
            >
              {mode === "login" ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setError("");
                  setEmail("");
                  setPassword("");
                  setName("");
                }}
                className="text-foreground hover:underline cursor-pointer font-medium"
              >
                {mode === "login" ? "Sign up" : "Sign in"}
              </button>
            </motion.div>
          </motion.form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
