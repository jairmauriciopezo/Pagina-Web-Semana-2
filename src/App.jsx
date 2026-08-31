import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SpringFrameworkSection from './components/SpringFrameworkSection';
import SpringBootSection from './components/SpringBootSection';
import InitializrSimulator from './components/InitializrSimulator';
import ArchitectureWorkflow from './components/ArchitectureWorkflow';
import CodePlayground from './components/CodePlayground';
import ConclusionsQuiz from './components/ConclusionsQuiz';
import Footer from './components/Footer';

export default function App() {
  // Theme state: dark by default for modern dev look
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return true; // default dark
  });

  // Presentation Mode for Projectors / Presentations
  const [presentationMode, setPresentationMode] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    if (presentationMode) {
      document.body.classList.add('presentation-mode');
    } else {
      document.body.classList.remove('presentation-mode');
    }
  }, [presentationMode]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0b100d] dark:text-slate-100 transition-colors duration-300 font-sans">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        presentationMode={presentationMode}
        setPresentationMode={setPresentationMode}
      />

      <main className="flex-1">
        <Hero presentationMode={presentationMode} />
        <SpringFrameworkSection />
        <SpringBootSection />
        <InitializrSimulator />
        <ArchitectureWorkflow />
        <CodePlayground />
        <ConclusionsQuiz />
      </main>

      <Footer />
    </div>
  );
}
