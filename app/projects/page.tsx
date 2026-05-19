"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, ExternalLink, Code2 as Github } from 'lucide-react';
import { projects, categories } from "@/lib/data";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = projects.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-900 pt-24 pb-20">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>

          <div className="max-w-2xl">
            <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Portfolio</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-4">
              All{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              A comprehensive showcase of my work — from enterprise SaaS platforms and design systems to mobile apps and developer tools. Each project represents a unique challenge and learning experience.
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-10">
            {[
              { value: projects.length.toString(), label: "Total Projects" },
              { value: projects.filter((p) => p.featured).length.toString(), label: "Featured" },
              { value: [...new Set(projects.map((p) => p.category))].length.toString(), label: "Categories" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-3xl font-extrabold text-white">{value}</div>
                <div className="text-slate-500 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={
                  "px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 " +
                  (activeCategory === cat
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                    : "bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/10")
                }
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 text-xs opacity-70">
                    ({projects.filter((p) => p.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 text-sm transition-all"
            />
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <ScrollReveal key={project.slug} delay={i * 60}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-slate-600 text-6xl mb-4">🔍</div>
            <h3 className="text-white font-bold text-xl mb-2">No projects found</h3>
            <p className="text-slate-400">Try adjusting your search or filter criteria.</p>
            <button
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-4 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Featured Projects Highlight */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <ScrollReveal>
          <div className="p-8 rounded-2xl bg-gradient-to-r from-indigo-600/10 to-violet-600/10 border border-indigo-500/20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-white font-bold text-xl mb-2">Want to see more?</h3>
                <p className="text-slate-400">
                  Check out my GitHub for more open-source projects, experiments, and contributions.
                </p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <a
                  href="https://github.com/alexdev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 border border-white/10"
                >
                  <Github className="w-4 h-4" />
                  GitHub Profile
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-indigo-500/25"
                >
                  <ExternalLink className="w-4 h-4" />
                  Hire Me
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
