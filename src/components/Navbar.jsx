import React, { useState, useEffect } from 'react';
import { Sun, Moon, Presentation, Menu, X, Code, Sparkles, BookOpen, Layers, Terminal } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode, presentationMode, setPresentationMode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Spring Framework", href: "#spring-framework", icon: Layers },
    { name: "Spring Boot", href: "#spring-boot", icon: Sparkles },
    { name: "Initializr", href: "#initializr", icon: Terminal },
    { name: "Arquitectura", href: "#arquitectura", icon: BookOpen },
    { name: "Código CRUD", href: "#codigo-crud", icon: Code },
    { name: "Quiz", href: "#quiz", icon: Presentation }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-[#0b100d]/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800/80 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-spring-500 to-spring-700 flex items-center justify-center shadow-lg shadow-spring-500/20 group-hover:scale-105 transition-transform">
            {/* Spring Leaf SVG */}
            <svg className="w-6 h-6 text-white" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 8C26.8 8 8 26.8 8 50s18.8 42 42 42c11.1 0 21.3-4.3 28.9-11.4L67.5 69.3C62.7 72.4 56.6 74.3 50 74.3c-13.4 0-24.3-10.9-24.3-24.3s10.9-24.3 24.3-24.3c10.5 0 19.5 6.7 22.9 16.2l14.1-5.8C81.5 19.8 67 8 50 8z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-emerald-600 via-spring-500 to-teal-500 bg-clip-text text-transparent">
                Spring Masterclass
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-spring-100 text-spring-800 dark:bg-spring-950/80 dark:text-spring-300 border border-spring-200 dark:border-spring-800">
                Semana 2
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Framework & Boot • Arquitectura Backend
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/70 dark:bg-slate-900/60 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-800/80">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-full text-slate-600 dark:text-slate-300 hover:text-spring-600 dark:hover:text-spring-400 hover:bg-white dark:hover:bg-slate-800 transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Presentation Mode Toggle */}
          <button
            onClick={() => setPresentationMode(!presentationMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              presentationMode
                ? 'bg-amber-500 text-white border-amber-600 shadow-md shadow-amber-500/25 ring-2 ring-amber-400/40'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-amber-400'
            }`}
            title="Activar Modo Presentación para proyector o pantalla compartida"
          >
            <Presentation className="w-4 h-4" />
            <span className="hidden md:inline">
              {presentationMode ? 'Modo Proyector ACTIVO' : 'Modo Presentación'}
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-spring-500 dark:hover:text-spring-400 transition-all hover:scale-105"
            aria-label="Cambiar tema"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-spring-50 dark:hover:bg-spring-950/40 hover:text-spring-600 dark:hover:text-spring-400"
              >
                <Icon className="w-4 h-4 text-spring-500" />
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
