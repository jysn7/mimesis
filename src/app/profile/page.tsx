"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, LogOut, Settings, Trash2, CheckCircle, Clock, XCircle, ArrowRight } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import GeometricBackground from "../../components/GeometricBgProps";

interface UserProfile {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

interface Idea {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"ideas" | "settings">("ideas");

  useEffect(() => {
    // Mock data initialization
    const demoUser: UserProfile = {
      id: "1",
      email: "user@example.com",
      name: "John Developer",
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    };

    const demoIdeas: Idea[] = [
      {
        id: "1",
        title: "Build a Real-time Chat App",
        description: "Create a chat application using WebSockets and React",
        category: "WEBDEV",
        difficulty: "Intermediate",
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        status: "approved",
      },
      {
        id: "2",
        title: "Machine Learning Image Classifier",
        description: "Build an ML model to classify images using TensorFlow",
        category: "AI/ML",
        difficulty: "Advanced",
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        status: "pending",
      },
      {
        id: "3",
        title: "Smart Home IoT System",
        description: "Design an IoT-based smart home system using microcontrollers",
        category: "MICROCONTROLLERS",
        difficulty: "Intermediate",
        createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
        status: "approved",
      },
    ];

    setUser(demoUser);
    setIdeas(demoIdeas);
    setLoading(false);
  }, []);

  const handleLogout = () => {
    console.log("Mock logout - would clear auth token");
    // localStorage.removeItem("authToken");
    void router.push("/");
  };

  const handleDeleteIdea = (ideaId: string) => {
    console.log("Mock delete idea:", ideaId);
    if (!confirm("Are you sure you want to delete this idea?")) return;
    setIdeas(ideas.filter((idea) => idea.id !== ideaId));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background relative flex items-center justify-center">
        <GeometricBackground variant="sparse" />
        <div className="text-center relative z-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-2 border-foreground/20 border-t-foreground rounded-full mx-auto mb-4"
          />
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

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
            transition={{ duration: 0.5 }}            onClick={() => void router.push("/")}
            className="inline-flex mb-8 items-center gap-2 text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            whileHover={{ x: -8 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={16} />
            Back to projects
          </motion.button>

          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 rounded-lg p-8 lg:p-12 bg-foreground text-background relative overflow-hidden group"
            style={{ borderRadius: "0.5rem" }}
          >
            {/* Decorative Background Elements */}
            <motion.div
              className="absolute top-0 right-0 w-96 h-96 bg-background/10 rounded-full blur-3xl -z-10"
              animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
              style={{ borderRadius: "9999px" }}
            />
            
            {/* User Info */}
            <div className="lg:col-span-2 relative z-10">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <span className="text-xs uppercase tracking-widest text-background/60 font-semibold">Profile</span>
              </motion.div>
              <h1 className="font-display text-[clamp(2.5rem,10vw,4.5rem)] leading-[0.9] text-background mb-4 mt-2">
                {user.name}
              </h1>
              <p className="text-lg text-background/80 mb-10 max-w-xl">{user.email}</p>
              
              {/* Stats */}
              <div className="flex items-center gap-8 flex-wrap">
                <motion.div whileHover={{ scale: 1.05 }} className="group/stat">
                  <p className="text-xs uppercase tracking-wider text-background/60 mb-2 font-semibold">Member Since</p>
                  <p className="text-2xl font-display text-background group-hover/stat:text-background/90 transition-colors">
                    {new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                  </p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="group/stat">
                  <p className="text-xs uppercase tracking-wider text-background/60 mb-2 font-semibold">Ideas Posted</p>
                  <p className="text-2xl font-display text-background group-hover/stat:text-background/90 transition-colors">{ideas.length}</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="group/stat">
                  <p className="text-xs uppercase tracking-wider text-background/60 mb-2 font-semibold">Status</p>
                  <div className="flex items-center gap-2">
                    <motion.div
                      className="w-3 h-3 bg-green-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      style={{ borderRadius: "9999px" }}
                    />
                    <p className="text-lg font-medium text-background">Active</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 lg:justify-end relative z-10">
              <motion.button
                onClick={handleLogout}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-background text-foreground rounded-lg hover:bg-background/95 active:scale-95 transition-all font-semibold shadow-lg hover:shadow-xl"
                style={{ borderRadius: "0.5rem" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogOut size={16} />
                Logout
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("settings")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-background/20 rounded-lg text-background hover:bg-background/30 transition-all font-semibold border-2 border-background/40 hover:border-background/60"
                style={{ borderRadius: "0.5rem" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Settings size={16} />
                Settings
              </motion.button>
            </div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex gap-2 mb-8 bg-card/40 p-1 rounded-lg w-fit border border-foreground/10"
            style={{ borderRadius: "0.5rem" }}
          >
            <button
              onClick={() => setActiveTab("ideas")}
              className={`px-6 py-3 text-sm uppercase tracking-wider font-semibold transition-all rounded-lg ${
                activeTab === "ideas"
                  ? "bg-foreground text-background shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ borderRadius: "0.375rem" }}
            >
              My Ideas ({ideas.length})
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`px-6 py-3 text-sm uppercase tracking-wider font-semibold transition-all rounded-lg ${
                activeTab === "settings"
                  ? "bg-foreground text-background shadow-lg"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ borderRadius: "0.375rem" }}
            >
              Settings
            </button>
          </motion.div>

          {/* Ideas Tab */}
          {activeTab === "ideas" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {ideas.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border rounded-lg border-dashed border-foreground/20 p-12 bg-card/20 text-center"
                  style={{ borderRadius: "0.5rem" }}
                >
                  <div className="mb-4">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="inline-block"
                    >
                      <ArrowRight size={32} className="text-muted-foreground" />
                    </motion.div>
                  </div>
                  <p className="text-muted-foreground mb-2 text-lg">No ideas yet</p>
                  <p className="text-muted-foreground text-sm mb-6">
                    Share your first project idea with the community
                  </p>
                  <motion.button
                    onClick={() => void router.push("/add-project")}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-lg font-medium"
                    style={{ borderRadius: "0.5rem" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Post Your First Idea
                    <ArrowRight size={16} />
                  </motion.button>
                </motion.div>
              ) : (
                ideas.map((idea, idx) => (
                  <motion.div
                    key={idea.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group border rounded-lg border-foreground/10 p-6 bg-card/30 hover:border-foreground/20 hover:bg-card/50 transition-all"
                    style={{ borderRadius: "0.5rem" }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          {idea.status === "approved" && (
                            <CheckCircle size={18} className="text-green-400" />
                          )}
                          {idea.status === "pending" && (
                            <Clock size={18} className="text-yellow-400" />
                          )}
                          {idea.status === "rejected" && (
                            <XCircle size={18} className="text-red-400" />
                          )}
                          <span
                            className={`text-xs px-2 py-1 rounded-lg font-medium ${
                              idea.status === "approved"
                                ? "bg-green-500/10 text-green-400 border border-green-500/20"
                                : idea.status === "rejected"
                                ? "bg-red-500/10 text-red-400 border border-red-500/20"
                                : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                            }`}
                            style={{ borderRadius: "0.375rem" }}
                          >
                            {idea.status.charAt(0).toUpperCase() + idea.status.slice(1)}
                          </span>
                        </div>
                        <h3 className="font-display text-xl text-foreground mb-2 group-hover:text-foreground transition-colors">
                          {idea.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {idea.description}
                        </p>
                        <div className="flex items-center gap-4 flex-wrap">
                          <span className="text-xs text-muted-foreground bg-foreground/5 px-3 py-1 rounded-lg" style={{ borderRadius: "0.375rem" }}>
                            {idea.category}
                          </span>
                          <span className="text-xs text-muted-foreground bg-foreground/5 px-3 py-1 rounded-lg" style={{ borderRadius: "0.375rem" }}>
                            {idea.difficulty}
                          </span>
                          <span className="text-xs text-muted-foreground ml-auto">
                            {new Date(idea.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <motion.button
                        onClick={() => handleDeleteIdea(idea.id)}
                        className="p-2 text-muted-foreground hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors ml-4"
                        style={{ borderRadius: "0.375rem" }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Trash2 size={18} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl"
            >
              <div className="space-y-6">
                {/* Account Settings */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="border rounded-lg border-foreground/10 p-8 bg-linear-to-br from-card/50 to-card/20"
                  style={{ borderRadius: "0.5rem" }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <motion.div
                      className="p-3 bg-foreground/10 rounded-lg"
                      style={{ borderRadius: "0.375rem" }}
                    >
                      <Settings size={24} className="text-foreground" />
                    </motion.div>
                    <h2 className="font-display text-2xl text-foreground">Account Information</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="pb-4 border-b border-foreground/5">
                      <label className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                        Full Name
                      </label>
                      <p className="text-foreground mt-2 text-lg">{user.name}</p>
                    </div>
                    <div className="pb-4 border-b border-foreground/5">
                      <label className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                        Email Address
                      </label>
                      <p className="text-foreground mt-2 text-lg">{user.email}</p>
                    </div>
                    <div className="pb-4 border-b border-foreground/5">
                      <label className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                        Member Since
                      </label>
                      <p className="text-foreground mt-2 text-lg">
                        {new Date(user.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="pb-4 border-b border-foreground/5">
                      <label className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                        Total Ideas
                      </label>
                      <p className="text-foreground mt-2 text-lg">{ideas.length}</p>
                    </div>
                  </div>
                  <motion.button
                    className="px-6 py-2 border rounded-lg border-foreground/20 text-foreground hover:border-foreground hover:bg-foreground/5 transition-colors"
                    style={{ borderRadius: "0.5rem" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Edit Profile
                  </motion.button>
                </motion.div>

                {/* Preferences */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="border rounded-lg border-foreground/10 p-8 bg-card/30"
                  style={{ borderRadius: "0.5rem" }}
                >
                  <h2 className="font-display text-xl text-foreground mb-6">Preferences</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-foreground/5 rounded-lg" style={{ borderRadius: "0.375rem" }}>
                      <label className="text-sm text-foreground cursor-pointer">Email notifications</label>
                      <input type="checkbox" defaultChecked className="cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-foreground/5 rounded-lg" style={{ borderRadius: "0.375rem" }}>
                      <label className="text-sm text-foreground cursor-pointer">Marketing emails</label>
                      <input type="checkbox" className="cursor-pointer" />
                    </div>
                  </div>
                </motion.div>

                {/* Danger Zone */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="border rounded-lg border-red-500/20 p-8 bg-red-500/5"
                  style={{ borderRadius: "0.5rem" }}
                >
                  <h2 className="font-display text-xl text-red-400 mb-2">Danger Zone</h2>
                  <p className="text-sm text-muted-foreground mb-6">
                    Permanently delete your account and all associated data. This action cannot be undone.
                  </p>
                  <motion.button
                    className="px-6 py-2 border rounded-lg border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors"
                    style={{ borderRadius: "0.5rem" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Delete Account
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
