import React from 'react';
import { ArrowRight, Layers, Sparkles, Terminal, CheckCircle, ExternalLink, ShieldCheck, Zap } from 'lucide-react';

export default function Hero({ presentationMode }) {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-spring-500/20 via-teal-500/15 to-transparent blur-3xl rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-spring-400/10 blur-2xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Academic Banner */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-spring-100/90 dark:bg-spring-950/60 border border-spring-300/80 dark:border-spring-800 text-spring-800 dark:text-spring-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
          <Sparkles className="w-4 h-4 text-spring-600 dark:text-spring-400" />
          <span>Exposición Académica & Técnica • Semana 2</span>
          <span className="w-1 h-1 rounded-full bg-spring-400" />
          <span className="font-normal text-slate-600 dark:text-slate-400">Arquitectura de Software Empresarial</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white max-w-5xl mx-auto leading-[1.15]">
          Dominando{' '}
          <span className="bg-gradient-to-r from-emerald-600 via-spring-500 to-teal-500 bg-clip-text text-transparent">
            Spring Framework
          </span>{' '}
          &{' '}
          <span className="bg-gradient-to-r from-spring-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
            Spring Boot
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          De la Inversión de Control (IoC) y la separación por capas empresariales a la revolución de los microservicios con auto-configuración, servidores embebidos y despliegue continuo.
        </p>

        {/* Action CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="#spring-framework"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-spring-600 hover:bg-spring-500 text-white font-semibold text-sm shadow-lg shadow-spring-600/30 hover:shadow-spring-500/40 hover:-translate-y-0.5 transition-all"
          >
            <Layers className="w-4 h-4" />
            Explorar Spring Framework
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#spring-boot"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700/60 shadow-sm hover:-translate-y-0.5 transition-all"
          >
            <Sparkles className="w-4 h-4 text-spring-400" />
            Ver Revolución Spring Boot
          </a>
          <a
            href="#codigo-crud"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 shadow-sm hover:-translate-y-0.5 transition-all"
          >
            <Terminal className="w-4 h-4 text-emerald-500" />
            Simulador de API en Vivo
          </a>
        </div>

        {/* Academic Presentation Notice */}
        {presentationMode && (
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 text-xs font-semibold animate-pulse">
            <span>📢 Modo Proyector Activo: Tipografía maximizada y contraste alto para auditorio.</span>
          </div>
        )}

        {/* Highlights / Stats Grid */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800/80 shadow-sm text-left group hover:border-spring-400/60 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">20+ Años</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
              Estándar de facto en el desarrollo empresarial Java
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800/80 shadow-sm text-left group hover:border-spring-400/60 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-spring-100 dark:bg-spring-950/60 text-spring-600 dark:text-spring-400 flex items-center justify-center mb-3">
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">Cero XML</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
              Auto-configuración inteligente basada en classpath
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800/80 shadow-sm text-left group hover:border-spring-400/60 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-3">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">Embebido</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
              Tomcat/Jetty incluido en un único Fat JAR ejecutable
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800/80 shadow-sm text-left group hover:border-spring-400/60 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-cyan-100 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-3">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">Actuator</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
              Métricas, observabilidad y health checks de producción
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
