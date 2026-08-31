import React, { useState } from 'react';
import { crudFiles, simulatedEndpoints } from '../data/codeExamples';
import CodeBlock from './CodeBlock';
import { 
  Play, 
  Terminal, 
  Send, 
  Layers, 
  FileCode, 
  CheckCircle, 
  Activity, 
  CornerDownRight, 
  Info,
  Clock
} from 'lucide-react';

export default function CodePlayground() {
  const [activeFileId, setActiveFileId] = useState(crudFiles[0].id);
  const [selectedEndpointIndex, setSelectedEndpointIndex] = useState(0);
  const [isExecuting, setIsExecuting] = useState(false);
  const [simulatedResponse, setSimulatedResponse] = useState(simulatedEndpoints[0]);
  const [executionStep, setExecutionStep] = useState(simulatedEndpoints[0].executionFlow.length);

  const activeFile = crudFiles.find(f => f.id === activeFileId);
  const currentEndpoint = simulatedEndpoints[selectedEndpointIndex];

  const handleExecuteRequest = () => {
    setIsExecuting(true);
    setExecutionStep(0);
    
    // Simulate step by step animation
    const stepsCount = currentEndpoint.executionFlow.length;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setExecutionStep(step);
      if (step >= stepsCount) {
        clearInterval(interval);
        setIsExecuting(false);
        setSimulatedResponse(currentEndpoint);
      }
    }, 280);
  };

  const getMethodBadgeClass = (method) => {
    switch (method) {
      case 'GET': return 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 border-blue-300 dark:border-blue-800';
      case 'POST': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800';
      case 'PUT': return 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300 border-amber-300 dark:border-amber-800';
      case 'DELETE': return 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300 border-red-300 dark:border-red-800';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <section id="codigo-crud" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spring-100 dark:bg-spring-950/60 text-spring-700 dark:text-spring-300 text-xs font-bold uppercase tracking-wider mb-3 border border-spring-300/60 dark:border-spring-800">
            Módulo 5 • Práctica y Código Real
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            API REST CRUD Completa con Spring Boot 3
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base">
            Inspecciona el código fuente de producción para una API REST de productos y experimenta con el simulador de peticiones HTTP en tiempo real.
          </p>
        </div>

        {/* Top Part: Multi-file Code Viewer */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden mb-16">
          
          {/* File Tabs Header */}
          <div className="p-4 sm:p-6 bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto">
              {crudFiles.map(file => {
                const isActive = file.id === activeFileId;
                return (
                  <button
                    key={file.id}
                    onClick={() => setActiveFileId(file.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
                      isActive
                        ? 'bg-slate-900 text-white dark:bg-spring-600 dark:text-white shadow-md'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <FileCode className="w-3.5 h-3.5" />
                    <span>{file.filename}</span>
                  </button>
                );
              })}
            </div>

            {activeFile && (
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Capa:</span>
                <span className="px-2.5 py-0.5 rounded-full font-bold bg-spring-100 text-spring-800 dark:bg-spring-950 dark:text-spring-300 border border-spring-300 dark:border-spring-800">
                  {activeFile.layer}
                </span>
              </div>
            )}
          </div>

          {/* Active File Explanation Banner */}
          {activeFile && (
            <div className="px-6 py-3.5 bg-emerald-50/50 dark:bg-emerald-950/10 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-spring-600 dark:text-spring-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white">Propósito de {activeFile.filename}: </span>
                <span>{activeFile.description}</span>
              </div>
            </div>
          )}

          {/* Code Viewer Body */}
          <div className="p-4 sm:p-6">
            {activeFile && (
              <CodeBlock
                code={activeFile.code}
                language={activeFile.id === 'properties' ? 'properties' : 'java'}
                title={`src/main/.../${activeFile.filename}`}
              />
            )}
          </div>
        </div>

        {/* Bottom Part: Live REST API Simulator Sandbox */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
          <div className="p-6 md:p-8 bg-gradient-to-r from-slate-900 to-slate-950 text-white border-b border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-spring-400 mb-1">
                  <Activity className="w-4 h-4" />
                  Laboratorio de Peticiones en Vivo
                </div>
                <h3 className="text-2xl sm:text-3xl font-black">
                  Simulador de Ejecución de Endpoints REST
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                Observa cómo Spring despacha la petición paso a paso
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            
            {/* Left: Endpoint Selector & Request Trigger (5 cols) */}
            <div className="lg:col-span-5 p-6 space-y-4">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Selecciona un Endpoint de Prueba
              </label>

              <div className="space-y-2">
                {simulatedEndpoints.map((ep, index) => {
                  const isSelected = selectedEndpointIndex === index;
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        setSelectedEndpointIndex(index);
                        setSimulatedResponse(ep);
                        setExecutionStep(ep.executionFlow.length);
                      }}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-spring-50 dark:bg-spring-950/40 border-spring-500 shadow-sm'
                          : 'bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-black border ${getMethodBadgeClass(ep.method)}`}>
                          {ep.method}
                        </span>
                        <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                          {ep.endpoint}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {ep.title}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Send Button */}
              <button
                onClick={handleExecuteRequest}
                disabled={isExecuting}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-spring-600 hover:bg-spring-500 disabled:bg-slate-400 text-white font-bold text-sm shadow-lg shadow-spring-600/30 transition-all cursor-pointer"
              >
                {isExecuting ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin" />
                    <span>Ejecutando en el Contenedor IoC...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Enviar Petición HTTP Virtual</span>
                  </>
                )}
              </button>
            </div>

            {/* Right: Real-time Execution Flow & Response (7 cols) */}
            <div className="lg:col-span-7 p-6 space-y-6">
              {/* Execution Steps */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-spring-500" />
                    Traza de Ejecución Interna de Spring
                  </h4>
                  {isExecuting && (
                    <span className="text-[11px] font-semibold text-spring-500 animate-pulse">
                      Procesando...
                    </span>
                  )}
                </div>

                <div className="space-y-2 font-mono text-xs">
                  {currentEndpoint.executionFlow.map((step, idx) => {
                    const isVisible = idx < executionStep;
                    return (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-xl border transition-all ${
                          isVisible
                            ? 'bg-slate-900 text-emerald-300 border-slate-800 shadow-sm'
                            : 'opacity-30 border-dashed border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <CornerDownRight className="w-3.5 h-3.5 text-spring-400 shrink-0 mt-0.5" />
                          <span>{step}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* HTTP Response Box */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Respuesta HTTP del Servidor
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                      HTTP {simulatedResponse.statusCode} {simulatedResponse.statusText}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0d1410] p-4 font-mono text-xs text-emerald-400 max-h-60 overflow-y-auto">
                  <pre>
                    {simulatedResponse.response !== null
                      ? JSON.stringify(simulatedResponse.response, null, 2)
                      : '// 204 No Content (Recurso eliminado correctamente)'}
                  </pre>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
