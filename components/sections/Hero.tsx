"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Download, Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Sparkles } from 'lucide-react';
import { personalInfo } from "@/lib/data";

const roles = [
  "Full-Stack Engineer",
  "UI/UX Craftsman",
  "Open Source Contributor",
  "Performance Optimizer",
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/95 to-indigo-950/50" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/15 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Available for new projects</span>
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-4 animate-slide-up">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h1>

            <div className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-300 mb-6 h-10 animate-slide-up" style={{ animationDelay: "100ms" }}>
              <span>{displayed}</span>
              <span className="inline-block w-0.5 h-7 bg-indigo-400 ml-1 animate-pulse" />
            </div>

            <p className="text-slate-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 animate-slide-up" style={{ animationDelay: "200ms" }}>
              {personalInfo.tagline} I specialize in building scalable full-stack applications with React, Next.js, and Node.js — with a deep focus on performance and developer experience.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 animate-slide-up" style={{ animationDelay: "300ms" }}>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 font-semibold transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 animate-slide-up" style={{ animationDelay: "400ms" }}>
              <span className="text-slate-500 text-sm">Find me on</span>
              <div className="flex gap-3">
                {[
                  { icon: Github, href: "https://github.com/alexdev", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com/in/alexdev", label: "LinkedIn" },
                  { icon: Twitter, href: "https://twitter.com/alexdev", label: "Twitter" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/50 transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative flex-shrink-0 animate-fade-in" style={{ animationDelay: "200ms" }}>
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* Rotating ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-500/30 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-indigo-500/20" />

              {/* Profile image */}
              <div className="absolute inset-6 rounded-full overflow-hidden bg-gradient-to-br from-indigo-600 to-violet-600 shadow-2xl shadow-indigo-500/30">
                <img
                  src="https://media.licdn.com/dms/image/v2/C5603AQE-oMdEA4-lZg/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1516522176575?e=2147483647&v=beta&t=NNza9NbD-soKscrNPIBTk-qTQ2z583NAZI6yUgYwXZ0"
                  alt="Alex Morgan - Full Stack Developer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-2 -right-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-white/10 shadow-lg text-xs font-semibold text-white flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                Open to work
              </div>
              <div className="absolute -bottom-2 -left-2 px-3 py-1.5 rounded-xl bg-slate-800 border border-white/10 shadow-lg text-xs font-semibold text-indigo-300">
                6+ Years Exp.
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0 animate-slide-up" style={{ animationDelay: "500ms" }}>
          {[
            { value: personalInfo.yearsExp, label: "Years Experience" },
            { value: personalInfo.projectsShipped, label: "Projects Shipped" },
            { value: personalInfo.openSourceContribs, label: "OSS Contributions" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">{value}</div>
              <div className="text-slate-500 text-xs sm:text-sm mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-slate-500 text-xs">Scroll down</span>
        <div className="w-5 h-8 rounded-full border-2 border-slate-600 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-indigo-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
