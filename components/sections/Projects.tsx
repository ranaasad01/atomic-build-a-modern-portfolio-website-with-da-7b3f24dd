"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects, categories } from "@/lib/data";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? projects.slice(0, 6)
    : projects.filter((p) => p.category === activeCategory).slice(0, 6);

  return (
    <section id="projects" className="section-padding bg-slate-900/50 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />

      <div className="container-max relative">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Featured{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto">
              A selection of projects I&apos;ve built — from AI-powered platforms to design systems and developer tools.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Tabs */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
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
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 80}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        {/* View All CTA */}
        <ScrollReveal delay={200}>
          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 font-semibold transition-all duration-200 hover:-translate-y-0.5 group"
            >
              View All Projects
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
