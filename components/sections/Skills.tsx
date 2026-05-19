"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { skills } from "@/lib/data";

const categories = ["All", "Frontend", "Backend", "DevOps"];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? skills
    : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding bg-slate-900 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="container-max relative">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">
              Technical Skills
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              My{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Tech Stack
              </span>
            </h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto">
              Technologies and tools I use to bring ideas to life — from pixel-perfect frontends to scalable backend systems.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter */}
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

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {filtered.map((skill, i) => (
            <ScrollReveal key={skill.name} delay={i * 60}>
              <SkillBar skill={skill} />
            </ScrollReveal>
          ))}
        </div>

        {/* Tech badges */}
        <ScrollReveal delay={200}>
          <div className="mt-16 text-center">
            <p className="text-slate-500 text-sm mb-6 uppercase tracking-widest">Also familiar with</p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                "Prisma", "tRPC", "Zustand", "React Query", "Storybook",
                "Vitest", "Playwright", "Figma", "Linear", "Notion",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 text-sm hover:text-white hover:border-indigo-500/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function SkillBar({ skill }: { skill: { name: string; level: number; category: string } }) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all duration-200 group">
      <div className="flex items-center justify-between mb-3">
        <span className="text-white font-medium text-sm">{skill.name}</span>
        <span className="text-indigo-400 text-sm font-semibold">{skill.level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-1000 ease-out"
          style={{ width: skill.level + "%" }}
        />
      </div>
      <div className="mt-2">
        <span className="text-xs text-slate-500 capitalize">{skill.category}</span>
      </div>
    </div>
  );
}
