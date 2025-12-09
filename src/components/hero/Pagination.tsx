/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-member-access */
"use client";

import { motion } from "framer-motion";
import { useOnboarding } from "../OnboardingContext";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const { isOnboarding } = useOnboarding();
  const animationDelay = isOnboarding ? 5.4 : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: animationDelay + 1 }}
      className="flex items-center justify-center gap-4 py-12 px-6"
    >
      <motion.button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 text-xs font-medium cursor-pointer"
        style={{
          borderWidth: '1px',
          borderColor: 'rgba(245, 243, 240, 0.3)',
          color: 'var(--foreground)',
          opacity: currentPage === 1 ? '0.3' : '1',
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
        }}
        whileHover={currentPage !== 1 ? { 
          scale: 1.05,
          backgroundColor: 'rgba(245, 243, 240, 0.1)'
        } : {}}
        whileTap={currentPage !== 1 ? { scale: 0.95 } : {}}
        onMouseEnter={(e) => {
          if (currentPage !== 1) {
            (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--foreground)';
            (e.currentTarget as HTMLElement).style.color = 'var(--background)';
            (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 1)';
          }
        }}
        onMouseLeave={(e) => {
          if (currentPage !== 1) {
            (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
            (e.currentTarget as HTMLElement).style.color = 'var(--foreground)';
            (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 0.3)';
          }
        }}
      >
        PREV
      </motion.button>

      <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{currentPage}</span>

      <motion.button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 text-xs font-medium cursor-pointer"
        style={{
          borderWidth: '1px',
          borderColor: 'rgba(245, 243, 240, 0.3)',
          color: 'var(--foreground)',
          opacity: currentPage === totalPages ? '0.3' : '1',
          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
        }}
        whileHover={currentPage !== totalPages ? { 
          scale: 1.05,
          backgroundColor: 'rgba(245, 243, 240, 0.1)'
        } : {}}
        whileTap={currentPage !== totalPages ? { scale: 0.95 } : {}}
        onMouseEnter={(e) => {
          if (currentPage !== totalPages) {
            (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--foreground)';
            (e.currentTarget as HTMLElement).style.color = 'var(--background)';
            (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 1)';
          }
        }}
        onMouseLeave={(e) => {
          if (currentPage !== totalPages) {
            (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
            (e.currentTarget as HTMLElement).style.color = 'var(--foreground)';
            (e.currentTarget.style as any).borderColor = 'rgba(245, 243, 240, 0.3)';
          }
        }}
      >
        NEXT
      </motion.button>
    </motion.div>
  );
}
