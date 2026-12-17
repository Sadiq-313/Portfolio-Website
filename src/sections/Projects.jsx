import React, { useState } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects, filterOptions } from "../data/projects.js";

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("All Projects");
  const [showAll, setShowAll] = useState(false);

  // Filter projects by matching technology tag or category
  const filteredProjects = projects.filter((project) => {
    if (selectedFilter === "All Projects") return true;
    if (selectedFilter === "Full Stack" || selectedFilter === "Web3") return project.category === selectedFilter;
    return project.technologies.includes(selectedFilter);
  });

  return (
    <section id="projects" className="py-20 lg:py-28 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          badge="Featured Work"
          title="Featured Projects"
          subtitle="Real projects from my GitHub — full-stack MERN platforms, Web3 smart contracts, and frontend applications."
        />

        {/* Filter Controls (Segmented Tabs with interactive button state) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {filterOptions.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => { setSelectedFilter(filter); setShowAll(false); }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "bg-[#0d1117] text-slate-400 hover:text-white border border-slate-800/80 hover:border-slate-700"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {(showAll ? filteredProjects : filteredProjects.slice(0, 2)).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* See More / See Less */}
        {filteredProjects.length > 2 && (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors shadow-lg shadow-blue-500/20"
            >
              {showAll ? "See Less" : `See More Projects (${filteredProjects.length - 2} more)`}
            </button>
          </div>
        )}

        {/* Empty state if filter doesn't match */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-[#0d1117] border border-slate-800 rounded-2xl p-8">
            <p className="text-sm text-slate-400">
              No projects found matching the filter "{selectedFilter}".
            </p>
            <button
              onClick={() => setSelectedFilter("All Projects")}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
