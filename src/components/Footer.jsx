import React from 'react';
import { Sparkles, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070b09] py-12 text-xs text-slate-500 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand & Course */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-spring-600 flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-slate-900 dark:text-white">
              Spring Framework & Spring Boot Masterclass
            </div>
            <div className="text-[11px] text-slate-400">
              Exposición Académica • Semana 2 • Ingeniería de Software
            </div>
          </div>
        </div>

        {/* Center: Tech Stack */}
        <div className="flex items-center gap-4 text-[11px]">
          <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono">
            React 18 + Vite
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono">
            Tailwind CSS
          </span>
          <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-spring-500">
            Vercel Ready
          </span>
        </div>

        {/* Right: Sources & Year */}
        <div className="flex items-center gap-4 text-[11px]">
          <a
            href="https://spring.io"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-spring-500 transition-colors"
          >
            <span>spring.io</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span>•</span>
          <span>© {new Date().getFullYear()} Material Académico</span>
        </div>

      </div>
    </footer>
  );
}
