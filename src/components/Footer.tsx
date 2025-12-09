"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Github, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import { useOnboarding } from './OnboardingContext';

const Footer = () => {
  const { isOnboarding } = useOnboarding();
  const animationDelay = isOnboarding ? 5.4 : 0;

  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-16 px-6 rounded-t-4xl mt-12 relative overflow-hidden"
      style={{
        backgroundColor: 'var(--foreground)',
        color: 'var(--background)',
      }}
    >
      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[20%] top-0 bottom-0 w-px" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, var(--background), transparent)', opacity: 0.1 }} />
        <div className="absolute left-[40%] top-0 bottom-0 w-px" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, var(--background), transparent)', opacity: 0.05 }} />
        <div className="absolute right-[30%] top-0 bottom-0 w-px" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, var(--background), transparent)', opacity: 0.1 }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main footer content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-5">
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: animationDelay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(3rem,12vw,8rem)] leading-[0.85] mb-6"
            >
              MIMESIS
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: animationDelay + 0.2, duration: 0.6 }}
              className="text-sm max-w-xs leading-relaxed"
              style={{ color: 'var(--muted-background)' }}
            >
              A curated library of innovative, real-world project ideas crafted specifically for individuals in the IT sector.
            </motion.p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: animationDelay + 0.3, duration: 0.5 }}
            >
              <h3 className="text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--background)', opacity: 0.6 }}>Navigate</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/" className="text-sm transition-colors inline-flex items-center gap-1 group cursor-pointer" style={{ color: 'var(--background)', opacity: 0.8 }} onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')} onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.8')}>
                    Browse Projects
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/add-project" className="text-sm transition-colors inline-flex items-center gap-1 group cursor-pointer" style={{ color: 'var(--background)', opacity: 0.8 }} onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')} onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.8')}>
                    Submit Idea
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: animationDelay + 0.4, duration: 0.5 }}
            >
              <h3 className="text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--background)', opacity: 0.6 }}>Categories</h3>
              <ul className="space-y-3">
                <li><span className="text-sm" style={{ color: 'var(--background)', opacity: 0.8 }}>Web Development</span></li>
                <li><span className="text-sm" style={{ color: 'var(--background)', opacity: 0.8 }}>Data Science</span></li>
                <li><span className="text-sm" style={{ color: 'var(--background)', opacity: 0.8 }}>AI/ML</span></li>
                <li><span className="text-sm" style={{ color: 'var(--background)', opacity: 0.8 }}>Security</span></li>
              </ul>
            </motion.div>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: animationDelay + 0.5, duration: 0.5 }}
            >
              <h3 className="text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--background)', opacity: 0.6 }}>Connect</h3>
              <div className="flex gap-4 mb-6">
                <a href="#" className="w-10 h-10 flex items-center justify-center hover:shadow-md transition-all duration-300 cursor-pointer" style={{ border: '1px solid', borderColor: 'var(--border)' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--background)'; e.currentTarget.style.color = 'var(--foreground)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--background)'; }}>
                  <Github size={18} />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center hover:shadow-md transition-all duration-300 cursor-pointer" style={{ border: '1px solid', borderColor: 'var(--border)' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--background)'; e.currentTarget.style.color = 'var(--foreground)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--background)'; }}>
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center hover:shadow-md transition-all duration-300 cursor-pointer" style={{ border: '1px solid', borderColor: 'var(--border)' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--background)'; e.currentTarget.style.color = 'var(--foreground)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--background)'; }}>
                  <Mail size={18} />
                </a>
              </div>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                Have a project idea? <br />
                <Link href="/add-project" className="underline transition-colors cursor-pointer" style={{ color: 'var(--background)' }} onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')} onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}>
                  Share it with the community
                </Link>
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: animationDelay + 0.6, duration: 0.6 }}
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--muted-background)' }}>
            © 2024 Mimesis. Built for the community.
          </p>
          <p className="text-xs" style={{ color: 'var(--muted-background)' }}>
            Designed & Developed by <span className="font-medium" style={{ color: 'var(--background)' }}>JLDEV</span>
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
