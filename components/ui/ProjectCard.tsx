"use client";

import Link from "next/link";
import { ExternalLink, Code2 as Github, ArrowRight } from 'lucide-react';
import { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <div className="group relative flex flex-col bg-white/5 dark:bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 backdrop-blur-sm">
      {/* Image */}
      <div className="relative overflow-hidden aspect-video bg-slate-800">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
        {project.featured && (
          <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-indigo-600/90 text-white text-xs font-semibold backdrop-blur-sm">
            Featured
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="View on GitHub"
              className="w-8 h-8 rounded-lg bg-slate-900/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-indigo-600 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label="View live demo"
              className="w-8 h-8 rounded-lg bg-slate-900/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-indigo-600 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="text-xs font-medium text-indigo-400 uppercase tracking-wider">
            {project.category}
          </span>
          <span className="text-xs text-slate-500">{project.year}</span>
        </div>

        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 text-xs font-medium border border-indigo-500/20"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2 py-0.5 rounded-md bg-white/5 text-slate-400 text-xs">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        <Link
          href={"/projects/" + project.slug}
          className="flex items-center gap-1 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group/link"
        >
          View Case Study
          <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
