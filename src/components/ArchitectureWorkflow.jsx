import React, { useState } from 'react';
import { annotationsCategories, annotationsList } from '../data/annotationsData';
import CodeBlock from './CodeBlock';
import { 
  Layers, 
  Search, 
  ArrowRight, 
  Database, 
  Globe, 
  ShieldCheck, 
  Cpu, 
  CheckCircle,
  HelpCircle,
  Lightbulb
} from 'lucide-react';

const layers = [
  {
    id: "controller",
    name: "Controller Layer",
    annotation: "@RestController",
    icon: Globe,
    color: "from-blue-500 to-indigo-600",
    role: "Punto de entrada de peticiones HTTP. Deserializa JSON, valida cabeceras/parámetros y delega la ejecución al Service.",
    rule: "Nunca debe contener lógica de negocio ni comunicarse directamente con la base de datos."
  },
  {
    id: "service",
    name: "Service Layer",
    annotation: "@Service",
    icon: Cpu,
    color: "from-emerald-500 to-teal-600",
    role: "Núcleo de la aplicación. Implementa la lógica de negocio, validaciones complejas y delimita transacciones (@Transactional).",
    rule: "Orquesta llamadas entre múltiples repositorios y clientes externos."
  },
  {
    id: "repository",
    name: "Repository Layer",
    annotation: "@Repository",
    icon: Database,
    color: "from-amber-500 to-orange-600",
    role: "Acceso a datos persistentes. Spring Data JPA provee operaciones CRUD automáticas sin escribir sentencias SQL manuales.",
    rule: "Solo maneja consultas a la base de datos y mapeo de registros."
  },
  {
    id: "entity",
    name: "Entity & DTOs",
    annotation: "@Entity / Record",
    icon: Layers,
    color: "from-purple-500 to-pink-600",
    role: "Entidad JPA mapeada a tablas de la base de datos relacional y DTOs (Data Transfer Objects) para desacoplar el contrato de la API.",
    rule: "Protege la estructura interna de la base de datos de ser expuesta sin filtros."
  }
];

export default function ArchitectureWorkflow() {
  const [selectedLayer, setSelectedLayer] = useState(layers[0]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAnnotation, setSelectedAnnotation] = useState(annotationsList[0]);

  const filteredAnnotations = annotationsList.filter(ann => {
    const matchesCategory = activeCategory === 'all' || ann.category === activeCategory;
    const matchesSearch = ann.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ann.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ann.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="arquitectura" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-300/60 dark:border-emerald-800">
            Módulo 4 • Arquitectura y Anotaciones
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Estructura Estándar y Anotaciones Clave
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base">
            Comprende el flujo de datos unidireccional y el diccionario de anotaciones esenciales que orquestan el comportamiento del framework.
          </p>
        </div>

        {/* Layered Architecture Explorer */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-spring-500" />
              Arquitectura Multicapa Empresarial
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Flujo: Petición HTTP ➔ Controller ➔ Service ➔ Repository ➔ DB
            </span>
          </div>

          {/* Interactive Layer Pills / Pipeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {layers.map((layer) => {
              const Icon = layer.icon;
              const isSelected = selectedLayer.id === layer.id;
              return (
                <div
                  key={layer.id}
                  onClick={() => setSelectedLayer(layer)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-white dark:bg-slate-900 border-spring-500 shadow-lg ring-2 ring-spring-400/20 -translate-y-1'
                      : 'bg-white/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${layer.color} flex items-center justify-center text-white shadow-md`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-spring-600 dark:text-spring-400 bg-spring-50 dark:bg-spring-950/60 px-2 py-0.5 rounded border border-spring-200 dark:border-spring-800">
                      {layer.annotation}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    {layer.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {layer.role}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Layer Detail Focus Banner */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-spring-600 dark:text-spring-400">
                  Capa Seleccionada:
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {selectedLayer.name} ({selectedLayer.annotation})
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {selectedLayer.role}
              </p>
              <div className="text-xs text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1.5 pt-1">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>Regla de Oro: {selectedLayer.rule}</span>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-2 font-mono text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0">
              <span>Client HTTP</span>
              <ArrowRight className="w-3.5 h-3.5 text-spring-500" />
              <span>Controller</span>
              <ArrowRight className="w-3.5 h-3.5 text-spring-500" />
              <span>Service</span>
              <ArrowRight className="w-3.5 h-3.5 text-spring-500" />
              <span>Repository</span>
              <ArrowRight className="w-3.5 h-3.5 text-spring-500" />
              <span>DB</span>
            </div>
          </div>
        </div>

        {/* Annotations Dictionary */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          <div className="p-6 md:p-8 bg-slate-50/80 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                  Diccionario Interactivo de Anotaciones
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Explora las anotaciones más importantes con código de ejemplo y mejores prácticas.
                </p>
              </div>

              {/* Search Box */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar anotación..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-spring-500"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mt-5">
              {annotationsCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === cat.id
                      ? 'bg-spring-600 text-white shadow-md shadow-spring-600/30'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Master Detail View: List on left, Inspector on right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            {/* Left list (5 cols) */}
            <div className="lg:col-span-5 p-4 sm:p-6 max-h-[550px] overflow-y-auto space-y-2">
              {filteredAnnotations.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  No se encontraron anotaciones con ese término de búsqueda.
                </div>
              ) : (
                filteredAnnotations.map(ann => {
                  const isSelected = selectedAnnotation.name === ann.name;
                  return (
                    <div
                      key={ann.name}
                      onClick={() => setSelectedAnnotation(ann)}
                      className={`p-3.5 rounded-xl cursor-pointer transition-all border ${
                        isSelected
                          ? 'bg-spring-50 dark:bg-spring-950/40 border-spring-500 dark:border-spring-700 shadow-sm'
                          : 'bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                          {ann.name}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                          {ann.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {ann.purpose}
                      </p>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right inspector (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-spring-600 dark:text-spring-400">
                    {selectedAnnotation.badge}
                  </span>
                  <h4 className="text-2xl font-mono font-black text-slate-900 dark:text-white mt-0.5">
                    {selectedAnnotation.name}
                  </h4>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                {selectedAnnotation.purpose}
              </p>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {selectedAnnotation.description}
              </p>

              {/* Code Snippet */}
              <div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block mb-1">
                  Ejemplo en Código Java:
                </span>
                <CodeBlock
                  code={selectedAnnotation.code}
                  language="java"
                  title={selectedAnnotation.name}
                />
              </div>

              {/* Pro-Tip Box */}
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-300">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Consejo de Arquitectura: </span>
                  <span>{selectedAnnotation.tip}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
