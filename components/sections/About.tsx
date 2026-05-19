"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Download, MapPin, Mail, Calendar } from 'lucide-react';
import { personalInfo } from "@/lib/data";

const highlights = [
  { icon: MapPin, label: "Location", value: personalInfo.location },
  { icon: Mail, label: "Email", value: personalInfo.email },
  { icon: Calendar, label: "Experience", value: personalInfo.yearsExp + " years" },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-slate-900/50 dark:bg-slate-900/50 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />

      <div className="container-max relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">About Me</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Passionate about{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                great software
              </span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <ScrollReveal direction="right">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-square max-w-md mx-auto lg:mx-0">
                <img
                  src="https://images.contentstack.io/v3/assets/blta8f1d7388bd18005/bltefe9154175ebc712/69368ed773c8597ee2aa3390/TLP-AlexMorgan-Img1_2x.png"
                  alt="Alex Morgan working"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 bg-slate-800 border border-white/10 rounded-2xl p-4 shadow-xl hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                    <span className="text-indigo-400 text-lg font-bold">40+</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">Projects</div>
                    <div className="text-slate-400 text-xs">Successfully shipped</div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 -z-10" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-violet-600/10 border border-violet-500/20 -z-10" />
            </div>
          </ScrollReveal>

          {/* Content */}
          <div className="space-y-6">
            <ScrollReveal direction="left" delay={100}>
              <p className="text-slate-300 text-lg leading-relaxed">
                {personalInfo.bio}
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={200}>
              <p className="text-slate-400 leading-relaxed">
                {personalInfo.bioExtended}
              </p>
            </ScrollReveal>

            {/* Info grid */}
            <ScrollReveal direction="left" delay={300}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {highlights.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <div className="text-slate-500 text-xs">{label}</div>
                      <div className="text-white text-sm font-medium truncate">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* CTA */}
            <ScrollReveal direction="left" delay={400}>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <a
                  href="mailto:alex@alexmorgan.dev"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 font-semibold transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Mail className="w-4 h-4" />
                  Get in Touch
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
