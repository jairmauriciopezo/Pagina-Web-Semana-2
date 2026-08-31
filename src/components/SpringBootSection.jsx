import React, { useState } from 'react';
import { springBootInfo, comparisonData } from '../data/springData';
import { 
  Cpu, 
  Server, 
  PackageCheck, 
  Activity, 
  Check, 
  X, 
  ArrowRight, 
  Zap, 
  Layers, 
  Terminal, 
  Sparkles,
  GitCompare,
  ExternalLink
} from 'lucide-react';

export default function SpringBootSection() {
  const [filterComparison, setFilterComparison] = useState('all'); // all, winner-boot, tie

  const pillarIconMap = {
    Cpu: <Cpu className="w-6 h-6 text-spring-500" />,
    Server: <Server className="w-6 h-6 text-teal-500" />,
    PackageCheck: <PackageCheck className="w-6 h-6 text-emerald-500" />,
    Activity: <Activity className="w-6 h-6 text-cyan-500" />
  };

  const filteredComparison = comparisonData.filter(item => {
    if (filterComparison === 'boot') return item.winner === 'boot';
    if (filterComparison === 'tie') return item.winner === 'tie';
    return true;
  });

  return (
    <section id="spring-boot" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spring-100 dark:bg-spring-950/60 text-spring-700 dark:text-spring-300 text-xs font-bold uppercase tracking-wider mb-3 border border-spring-300/60 dark:border-spring-800">
            Módulo 2 • La Solución Ágil
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            ¿Qué es Spring Boot?
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            {springBootInfo.shortDesc}
          </p>

          {/* Problem vs Solution Banner */}
          <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-left flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-spring-100 dark:bg-spring-950 text-spring-600 dark:text-spring-400 flex items-center justify-center shrink-0 mt-0.5">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                El Problema que Resuelve:
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {springBootInfo.problemSolved}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Spring Boot */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-spring-500" />
              Los 4 Pilares de Spring Boot
            </h3>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 hidden sm:block">
              Arquitectura 'Opinionated' lista para producción
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {springBootInfo.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl hover:border-spring-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      {pillarIconMap[pillar.icon]}
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-spring-100 text-spring-800 dark:bg-spring-950 dark:text-spring-300 border border-spring-300 dark:border-spring-800">
                      {pillar.badge}
                    </span>
                  </div>

                  <h4 className="text-lg font-black text-slate-900 dark:text-white mb-1">
                    {pillar.title}
                  </h4>
                  <div className="font-mono text-xs text-spring-600 dark:text-spring-400 mb-3 font-semibold">
                    {pillar.subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {pillar.id === 'starters' && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Starters más utilizados:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {springBootInfo.startersList.map(st => (
                        <span key={st.name} className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {st.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Comparison Matrix */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          <div className="p-6 md:p-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 text-white border-b border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-spring-400 mb-1">
                  <GitCompare className="w-4 h-4" />
                  Comparativa Exhaustiva
                </div>
                <h3 className="text-2xl sm:text-3xl font-black">
                  Spring Framework vs. Spring Boot
                </h3>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-2 bg-slate-800/90 p-1 rounded-xl border border-slate-700">
                <button
                  onClick={() => setFilterComparison('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    filterComparison === 'all'
                      ? 'bg-spring-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Todas ({comparisonData.length})
                </button>
                <button
                  onClick={() => setFilterComparison('boot')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    filterComparison === 'boot'
                      ? 'bg-spring-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Ventajas Boot
                </button>
                <button
                  onClick={() => setFilterComparison('tie')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    filterComparison === 'tie'
                      ? 'bg-spring-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Casos Específicos
                </button>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-4 px-6 w-1/4">Característica / Criterio</th>
                  <th className="py-4 px-6 w-3/8 text-slate-700 dark:text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-slate-400" />
                      Spring Framework Tradicional
                    </span>
                  </th>
                  <th className="py-4 px-6 w-3/8 text-spring-600 dark:text-spring-400 bg-spring-50/50 dark:bg-spring-950/20">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Spring Boot Moderno
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredComparison.map((row, idx) => (
                  <tr 
                    key={idx} 
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white align-top">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400 align-top leading-relaxed">
                      {row.springFramework}
                    </td>
                    <td className="py-4 px-6 text-slate-900 dark:text-emerald-200 bg-spring-50/30 dark:bg-spring-950/10 align-top leading-relaxed font-medium">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-spring-500 shrink-0 mt-0.5" />
                        <span>{row.springBoot}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
