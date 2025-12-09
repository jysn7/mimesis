"use client";

import { useState, useMemo } from "react";
import Header from "../components/Header";
import Hero from "../components/hero/Hero";
import CategoryFilter from "../components/hero/CategoryFilter";
import ProjectGrid from "../components/hero/ProjectGrid";
import Pagination from "../components/hero/Pagination";
import Footer from "../components/Footer";
import GeometricBackground from "../components/GeometricBgProps";
import type { Category } from "../data/project";
import { projects } from "../data/project";

const PROJECTS_PER_PAGE = 9;

export default function IndexPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);

  const filteredProjects = useMemo(() => {
    let result = projects;

    // Filter by category
    if (activeCategory !== "ALL") {
      result = result.filter((project) => project.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (project) =>
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.technologies.some((tech) =>
            tech.toLowerCase().includes(query)
          )
      );
    }

    // Filter by selected technologies
    if (selectedTechs.length > 0) {
      result = result.filter((project) =>
        selectedTechs.some((tech) =>
          project.technologies.some((pTech) =>
            pTech.toLowerCase().includes(tech.toLowerCase())
          )
        )
      );
    }

    return result;
  }, [activeCategory, searchQuery, selectedTechs]);

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);

  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * PROJECTS_PER_PAGE;
    return filteredProjects.slice(start, start + PROJECTS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleTechChange = (techs: string[]) => {
    setSelectedTechs(techs);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <GeometricBackground />
      <Header />
      <main className="relative z-10">
        <Hero />
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          selectedTechs={selectedTechs}
          onTechChange={handleTechChange}
        />
        <ProjectGrid projects={paginatedProjects} />
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
