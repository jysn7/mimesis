"use client";

import { Suspense } from "react";
import ProjectDetailContent from "./ProjectDetailContent";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import GeometricBackground from "../../components/GeometricBgProps";

export default function ProjectDetail() {
  return (
    <div className="min-h-screen bg-background relative">
      <GeometricBackground variant="sparse" />
      <Header />

      <main className="pt-24 px-6 pb-16 relative z-10">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-muted-foreground">Loading project...</div>
          </div>
        }>
          <ProjectDetailContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
