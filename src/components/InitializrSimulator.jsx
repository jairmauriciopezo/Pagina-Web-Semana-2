import React, { useState } from 'react';
import CodeBlock from './CodeBlock';
import { 
  FolderTree, 
  Terminal, 
  Check, 
  Download, 
  ExternalLink, 
  FileCode, 
  Layers, 
  Plus, 
  Trash2,
  Folder,
  FileText
} from 'lucide-react';

const availableDependencies = [
  { id: "web", name: "Spring Web", category: "Web", desc: "Crea APIs RESTful usando Spring MVC y Apache Tomcat embebido." },
  { id: "jpa", name: "Spring Data JPA", category: "SQL", desc: "Persistencia relacional con Hibernate y repositorios mágicos." },
  { id: "h2", name: "H2 Database", category: "SQL", desc: "Base de datos SQL rápida en memoria, ideal para pruebas y desarrollo." },
  { id: "lombok", name: "Lombok", category: "Developer Tools", desc: "Anotaciones para generar getters, setters, constructores y toString." },
  { id: "devtools", name: "Spring Boot DevTools", category: "Developer Tools", desc: "Reinicio automático rápido y LiveReload en caliente." },
  { id: "actuator", name: "Spring Boot Actuator", category: "Ops", desc: "Endpoints de monitoreo de salud (/health) y telemetría de producción." },
  { id: "security", name: "Spring Security", category: "Security", desc: "Autenticación, autorización y protección contra ataques comunes." }
];

export default function InitializrSimulator() {
  const [projectType, setProjectType] = useState('maven');
  const [language, setLanguage] = useState('java');
  const [bootVersion, setBootVersion] = useState('3.3.3');
  const [javaVersion, setJavaVersion] = useState('17');
  const [groupId, setGroupId] = useState('com.ejemplo');
  const [artifactId, setArtifactId] = useState('catalogo-api');
  const [selectedDeps, setSelectedDeps] = useState(['web', 'jpa', 'h2', 'actuator']);
  const [activePreviewTab, setActivePreviewTab] = useState('pom'); // 'pom' | 'tree'

  const toggleDependency = (depId) => {
    if (selectedDeps.includes(depId)) {
      setSelectedDeps(selectedDeps.filter(id => id !== depId));
    } else {
      setSelectedDeps([...selectedDeps, depId]);
    }
  };

  // Generate dynamic pom.xml
  const generatePomXml = () => {
    const depsXml = selectedDeps.map(dep => {
      switch (dep) {
        case 'web':
          return `        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>`;
        case 'jpa':
          return `        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>`;
        case 'h2':
          return `        <dependency>
            <groupId>com.h2database</groupId>
            <artifactId>h2</artifactId>
            <scope>runtime</scope>
        </dependency>`;
        case 'lombok':
          return `        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>`;
        case 'devtools':
          return `        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-devtools</artifactId>
            <scope>runtime</scope>
            <optional>true</optional>
        </dependency>`;
        case 'actuator':
          return `        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-actuator</artifactId>
        </dependency>`;
        case 'security':
          return `        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>`;
        default:
          return '';
      }
    }).filter(Boolean).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>${bootVersion}</version>
        <relativePath/>
    </parent>

    <groupId>${groupId}</groupId>
    <artifactId>${artifactId}</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>${artifactId}</name>
    <description>Proyecto Spring Boot generado</description>

    <properties>
        <java.version>${javaVersion}</java.version>
    </properties>

    <dependencies>
${depsXml}
        <!-- Starter de Pruebas Unitarias e Integración incluido por defecto -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <!-- Plugin para empaquetar el Fat JAR ejecutable -->
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>`;
  };

  const initializrOfficialUrl = `https://start.spring.io/#!type=${projectType}-project&language=${language}&platformVersion=${bootVersion}&packaging=jar&jvmVersion=${javaVersion}&groupId=${groupId}&artifactId=${artifactId}&dependencies=${selectedDeps.join(',')}`;

  return (
    <section id="initializr" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 border border-teal-300/60 dark:border-teal-800">
            Módulo 3 • Flujo de Inicio Rápido
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Simulador de Spring Initializr
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base">
            Experimenta en tiempo real cómo funciona la herramienta oficial <code className="font-mono text-spring-500 font-bold">start.spring.io</code> para crear el esqueleto de un microservicio sin fricción.
          </p>
        </div>

        {/* Initializr Studio Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Config Panel (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-slate-50/70 dark:bg-slate-950/50 border-r border-slate-200 dark:border-slate-800 space-y-6">
            
            {/* Project / Language */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                  Gestor de Proyecto
                </label>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl">
                  <button
                    onClick={() => setProjectType('maven')}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                      projectType === 'maven'
                        ? 'bg-white dark:bg-slate-900 text-spring-600 dark:text-spring-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Maven
                  </button>
                  <button
                    onClick={() => setProjectType('gradle')}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                      projectType === 'gradle'
                        ? 'bg-white dark:bg-slate-900 text-spring-600 dark:text-spring-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Gradle
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                  Lenguaje
                </label>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl">
                  <button
                    onClick={() => setLanguage('java')}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                      language === 'java'
                        ? 'bg-white dark:bg-slate-900 text-spring-600 dark:text-spring-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Java
                  </button>
                  <button
                    onClick={() => setLanguage('kotlin')}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                      language === 'kotlin'
                        ? 'bg-white dark:bg-slate-900 text-spring-600 dark:text-spring-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Kotlin
                  </button>
                </div>
              </div>
            </div>

            {/* Spring Boot & Java Version */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                  Versión Spring Boot
                </label>
                <select
                  value={bootVersion}
                  onChange={(e) => setBootVersion(e.target.value)}
                  className="w-full text-xs font-semibold py-2 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-spring-500"
                >
                  <option value="3.3.3">3.3.3 (Actual)</option>
                  <option value="3.2.9">3.2.9</option>
                  <option value="3.1.12">3.1.12</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                  Versión Java (LTS)
                </label>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl">
                  <button
                    onClick={() => setJavaVersion('17')}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                      javaVersion === '17'
                        ? 'bg-white dark:bg-slate-900 text-spring-600 dark:text-spring-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    17 LTS
                  </button>
                  <button
                    onClick={() => setJavaVersion('21')}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                      javaVersion === '21'
                        ? 'bg-white dark:bg-slate-900 text-spring-600 dark:text-spring-400 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    21 LTS
                  </button>
                </div>
              </div>
            </div>

            {/* Metadata Inputs */}
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Group ID
                </label>
                <input
                  type="text"
                  value={groupId}
                  onChange={(e) => setGroupId(e.target.value)}
                  className="w-full text-xs font-mono py-2 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-spring-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Artifact / Nombre
                </label>
                <input
                  type="text"
                  value={artifactId}
                  onChange={(e) => setArtifactId(e.target.value)}
                  className="w-full text-xs font-mono py-2 px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-spring-500"
                />
              </div>
            </div>

            {/* Dependencies Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Dependencias Seleccionadas ({selectedDeps.length})
                </label>
              </div>

              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {availableDependencies.map(dep => {
                  const isChecked = selectedDeps.includes(dep.id);
                  return (
                    <div
                      key={dep.id}
                      onClick={() => toggleDependency(dep.id)}
                      className={`p-2.5 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-2.5 ${
                        isChecked
                          ? 'bg-spring-50 dark:bg-spring-950/40 border-spring-400 dark:border-spring-700 text-slate-900 dark:text-white'
                          : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border transition-colors ${
                        isChecked
                          ? 'bg-spring-600 border-spring-600 text-white'
                          : 'border-slate-400 dark:border-slate-600'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold flex items-center justify-between">
                          <span>{dep.name}</span>
                          <span className="text-[10px] text-slate-400 font-normal">{dep.category}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                          {dep.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Link to start.spring.io */}
            <a
              href={initializrOfficialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-spring-600 hover:bg-spring-500 text-white font-bold text-xs shadow-md shadow-spring-600/30 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Abrir esta configuración en start.spring.io
            </a>
          </div>

          {/* Right Preview Panel (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Preview Tabs */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActivePreviewTab('pom')}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activePreviewTab === 'pom'
                        ? 'bg-slate-900 text-white dark:bg-spring-600 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <FileCode className="w-3.5 h-3.5" />
                    pom.xml Generado
                  </button>

                  <button
                    onClick={() => setActivePreviewTab('tree')}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activePreviewTab === 'tree'
                        ? 'bg-slate-900 text-white dark:bg-spring-600 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <FolderTree className="w-3.5 h-3.5" />
                    Árbol de Archivos
                  </button>
                </div>

                <span className="text-[11px] font-mono text-emerald-500 font-semibold">
                  {selectedDeps.length} dependencias activas
                </span>
              </div>

              {/* Tab: pom.xml */}
              {activePreviewTab === 'pom' && (
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                    Spring Boot autogestiona el ciclo de vida con <code className="text-spring-500 font-mono font-bold">spring-boot-starter-parent</code>, por lo que no es necesario indicar versiones en cada dependencia individual:
                  </p>
                  <CodeBlock
                    code={generatePomXml()}
                    language="xml"
                    title={`${artifactId}/pom.xml`}
                  />
                </div>
              )}

              {/* Tab: Project Tree */}
              {activePreviewTab === 'tree' && (
                <div className="p-5 rounded-2xl bg-[#0d1410] border border-slate-800 text-xs font-mono text-emerald-300 space-y-2">
                  <div className="text-slate-400 font-bold mb-3 flex items-center gap-2">
                    <Folder className="w-4 h-4 text-spring-400" />
                    {artifactId}/
                  </div>
                  <div className="pl-4 space-y-1.5 text-slate-300">
                    <div className="flex items-center gap-2 text-slate-400">
                      ├── <Folder className="w-3.5 h-3.5 text-emerald-400" /> src/
                    </div>
                    <div className="pl-6 space-y-1 text-slate-300">
                      <div>├── <Folder className="w-3.5 h-3.5 text-emerald-400 inline" /> main/</div>
                      <div className="pl-6 space-y-1">
                        <div>├── <Folder className="w-3.5 h-3.5 text-emerald-400 inline" /> java/{groupId.replace(/\./g, '/')}/{artifactId.replace(/-/g, '')}/</div>
                        <div className="pl-6 text-spring-400 font-bold">
                          └── <FileCode className="w-3.5 h-3.5 inline" /> Application.java (@SpringBootApplication)
                        </div>
                        <div>└── <Folder className="w-3.5 h-3.5 text-emerald-400 inline" /> resources/</div>
                        <div className="pl-6 text-cyan-300">
                          └── <FileText className="w-3.5 h-3.5 inline" /> application.properties
                        </div>
                      </div>
                      <div>└── <Folder className="w-3.5 h-3.5 text-emerald-400 inline" /> test/</div>
                      <div className="pl-6 text-slate-400">
                        └── java/.../ApplicationTests.java
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      ├── <FileCode className="w-3.5 h-3.5 text-amber-400" /> pom.xml
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      ├── mvnw & mvnw.cmd (Maven Wrapper)
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      └── .gitignore
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Initializr Concept Summary */}
            <div className="mt-6 p-4 rounded-xl bg-spring-50 dark:bg-spring-950/30 border border-spring-200 dark:border-spring-900/60 text-xs text-slate-700 dark:text-slate-300">
              <span className="font-bold text-spring-700 dark:text-spring-400 block mb-1">
                💡 ¿Qué hace especial al Maven Wrapper (mvnw)?
              </span>
              Permite que cualquier desarrollador o servidor de CI/CD (GitHub Actions, Jenkins) compile la aplicación sin tener Maven instalado localmente en su máquina operativa.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
