export const dynamic = "force-dynamic";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Code2 as Github, Calendar, Tag, CheckCircle, ArrowRight } from 'lucide-react';
import { projects } from "@/lib/data";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title + " — Alex Morgan",
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-900 pt-24 pb-20">
      {/* Back Navigation */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Projects
        </Link>
      </div>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-800 shadow-2xl shadow-black/50">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
          {project.featured && (
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-indigo-600/90 text-white text-sm font-semibold backdrop-blur-sm">
              Featured Project
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Meta */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-sm font-semibold border border-indigo-500/20">
                  {project.category}
                </span>
                <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  {project.year}
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                {project.title}
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Overview */}
            <div>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <div className="w-1 h-6 rounded-full bg-indigo-500" />
                Project Overview
              </h2>
              <p className="text-slate-400 leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            {/* Challenges */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <div className="w-1 h-6 rounded-full bg-violet-500" />
                Key Challenges
              </h2>
              <p className="text-slate-400 leading-relaxed">
                {project.challenges}
              </p>
            </div>

            {/* Outcome */}
            <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                Results & Impact
              </h2>
              <p className="text-slate-300 leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Links */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-white font-bold mb-4">Project Links</h3>
              <div className="space-y-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-indigo-500/25"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Github className="w-4 h-4" />
                    View Source
                  </a>
                )}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <Tag className="w-4 h-4 text-indigo-400" />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-300 text-sm font-medium border border-indigo-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Info */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-white font-bold mb-4">Project Info</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-slate-500 text-xs uppercase tracking-wider mb-1">Category</dt>
                  <dd className="text-white text-sm font-medium">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 text-xs uppercase tracking-wider mb-1">Year</dt>
                  <dd className="text-white text-sm font-medium">{project.year}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 text-xs uppercase tracking-wider mb-1">Status</dt>
                  <dd className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-emerald-400 text-sm font-medium">Live</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/10">
            <h2 className="text-2xl font-bold text-white mb-8">Related Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProjects.map((related) => (
                <Link
                  key={related.slug}
                  href={"/projects/" + related.slug}
                  className="group flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="w-20 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-800">
                    <img
                      src={related.image}
                      alt={related.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold text-sm group-hover:text-indigo-300 transition-colors truncate">
                      {related.title}
                    </h3>
                    <p className="text-slate-500 text-xs mt-1 line-clamp-2">{related.description}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 flex-shrink-0 mt-1 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-indigo-600/10 to-violet-600/10 border border-indigo-500/20 text-center">
          <h3 className="text-white font-bold text-xl mb-2">Interested in working together?</h3>
          <p className="text-slate-400 mb-6">
            I&apos;m always open to discussing new projects and opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5"
            >
              Get In Touch
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-slate-300 hover:text-white hover:bg-white/5 font-semibold transition-all duration-200 hover:-translate-y-0.5"
            >
              <ArrowLeft className="w-4 h-4" />
              All Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
