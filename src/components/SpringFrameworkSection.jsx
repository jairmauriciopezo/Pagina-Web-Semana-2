import React, { useState } from 'react';
import { springFrameworkInfo } from '../data/springData';
import CodeBlock from './CodeBlock';
import { 
  Box, 
  Minimize2, 
  Sliders, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Database, 
  Globe, 
  ShieldCheck, 
  ArrowRight,
  Info,
  AlertTriangle
} from 'lucide-react';

export default function SpringFrameworkSection() {
  const [activeModuleId, setActiveModuleId] = useState(springFrameworkInfo.coreModules[0].id);

  const activeModule = springFrameworkInfo.coreModules.find(m => m.id === activeModuleId);

  const iconMap = {
    Box: <Box className="w-5 h-5 text-spring-500" />,
    Minimize2: <Minimize2 className="w-5 h-5 text-emerald-500" />,
    Sliders: <Sliders className="w-5 h-5 text-teal-500" />,
    CheckCircle2: <CheckCircle2 className="w-5 h-5 text-cyan-500" />
  };

  const moduleIconMap = {
    'ioc-di': <Cpu className="w-4 h-4" />,
    'aop': <Layers className="w-4 h-4" />,
    'data-tx': <Database className="w-4 h-4" />,
    'spring-mvc': <Globe className="w-4 h-4" />,
    'ecosystem': <ShieldCheck className="w-4 h-4" />
  };

  return (
    <section id="spring-framework" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-300/60 dark:border-emerald-800">
              Módulo 1 • Arquitectura Base
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              ¿Qué es Spring Framework?
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-2xl text-base">
              {springFrameworkInfo.shortDesc}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            <Info className="w-4 h-4 text-spring-500" />
            <span>Versión actual de referencia: Spring Framework 6.x (Java 17+)</span>
          </div>
        </div>

        {/* Philosophy Cards */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <span>Principios de Diseño y Filosofía Core</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {springFrameworkInfo.philosophy.items.map((item, index) => (
              <div 
                key={index} 
                className="p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md hover:border-spring-500/50 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {iconMap[item.icon]}
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Core Modules Explorer */}
        <div className="mb-16 bg-white dark:bg-slate-900/80 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          <div className="p-6 md:p-8 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-spring-600 dark:text-spring-400">
                  Explorador Interactivo de Componentes
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                  Módulos Clave de Spring Framework
                </h3>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Haz clic en cada pestaña para inspeccionar su arquitectura y código
              </span>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mt-6">
              {springFrameworkInfo.coreModules.map((mod) => {
                const isActive = mod.id === activeModuleId;
                return (
                  <button
                    key={mod.id}
                    onClick={() => setActiveModuleId(mod.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-spring-600 text-white shadow-md shadow-spring-600/30'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {moduleIconMap[mod.id]}
                    <span>{mod.short}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content Body */}
          {activeModule && (
            <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Conceptual Details */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide bg-spring-100 text-spring-800 dark:bg-spring-950 dark:text-spring-300 border border-spring-300 dark:border-spring-800">
                    {activeModule.tag}
                  </span>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                    {activeModule.title}
                  </h4>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeModule.description}
                </p>

                {/* Key Points */}
                <div className="bg-slate-50 dark:bg-slate-950/70 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                    Puntos Clave de la Arquitectura
                  </h5>
                  <ul className="space-y-2.5">
                    {activeModule.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-spring-500 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Flow Diagram Banner */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 to-slate-950 text-white border border-slate-800">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-spring-400 block mb-1">
                    Diagrama del Flujo de Ejecución
                  </span>
                  <div className="text-xs font-mono text-emerald-300 flex items-center gap-1.5 flex-wrap">
                    {activeModule.diagram}
                  </div>
                </div>
              </div>

              {/* Right Column: Code Snippet */}
              <div className="lg:col-span-6">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 flex items-center justify-between">
                  <span>Ejemplo Práctico de Implementación</span>
                  <span className="font-mono text-[11px] text-spring-500">Java</span>
                </div>
                <CodeBlock 
                  code={activeModule.codeSnippet} 
                  language="java" 
                  title={`Ejemplo: ${activeModule.short}`}
                />
              </div>
            </div>
          )}
        </div>

        {/* When to use & Historical Context */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60">
            <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-lg mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              ¿Cuándo elegir Spring Framework tradicional?
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-300">
              {springFrameworkInfo.whenToUse.idealFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60">
            <h4 className="font-bold text-amber-900 dark:text-amber-200 text-lg mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              Retos Históricos (¿Por qué nació Spring Boot?)
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-300">
              {springFrameworkInfo.whenToUse.challenges.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
