# 🍃 Spring Framework & Spring Boot | Plataforma Web Interactiva para Exposición

Aplicación web moderna, interactiva y de alto rendimiento diseñada como apoyo visual y técnico para una **exposición académica sobre Spring Framework y Spring Boot** (Semana 2 - Arquitectura de Software Backend).

Desarrollada con **React 18**, **Vite** y **Tailwind CSS**, 100% optimizada para despliegue instantáneo en **Vercel**.

---

## 🎯 Características Principales

1. **Secciones de Contenido Técnico Exhaustivo:**
   - **Hero Académico:** Título principal, métricas de impacto, modo presentación para proyector y accesos rápidos.
   - **¿Qué es Spring Framework?:** Filosofía de diseño (POJO, IoC, DI, AOP, Testabilidad), contenedor `ApplicationContext`, ciclo de vida de los Beans, arquitectura de Spring MVC y cuándo utilizarlo.
   - **¿Qué es Spring Boot?:** Solución al infierno de configuración de Spring tradicional. Los 4 pilares: Auto-configuración (`@EnableAutoConfiguration`), Servidores Embebidos (Tomcat en Fat JAR), Starters y Spring Boot Actuator.
   - **Matriz Comparativa Interactiva:** Tabla detallada filtrable entre *Spring Framework Tradicional* vs *Spring Boot Moderno*.
   - **Simulador Interactivo de Spring Initializr (`start.spring.io`):** Generador visual donde puedes elegir Maven/Gradle, Java 17/21, versión de Boot y dependencias (Web, JPA, H2, Lombok, DevTools, Actuator, Security) con vista previa en tiempo real del archivo `pom.xml` generado y el árbol de directorios del proyecto.
   - **Arquitectura Multicapa & Diccionario de Anotaciones:** Inspección visual del flujo `Controller` ➔ `Service` ➔ `Repository` ➔ `DB`, acompañado de un buscador y catálogo de anotaciones clave (`@SpringBootApplication`, `@RestController`, `@Autowired`, `@Service`, `@Repository`, `@Transactional`, etc.).
   - **Código CRUD REST API Completo (Spring Boot 3 + Java 17):** Pestañas con resaltado de sintaxis y botón de copiado de `ProductController.java`, `ProductService.java`, `ProductRepository.java`, `Product.java` y `application.properties`.
   - **Laboratorio / Simulador de Peticiones REST en Vivo:** Ejecución virtual de endpoints (`GET`, `POST`, `DELETE`, `/actuator/health`) mostrando la traza interna paso a paso por las capas de Spring y la respuesta JSON devuelta.
   - **Conclusiones & Quiz Interactivo:** Cuestionario de 5 preguntas de opción múltiple para dinamizar la exposición con la audiencia, retroalimentación técnica inmediata y celebración con confetti.

2. **Diseño & Experiencia:**
   - **Modo Presentación / Proyector:** Botón en la barra de navegación que ajusta el tamaño de fuente y la escala visual para una visualización óptima en proyectores de aula o pantallas compartidas en Meet/Zoom/Teams.
   - **Modo Oscuro / Claro:** Selector con persistencia en `localStorage`.
   - **Diseño Responsivo:** Adaptado para teléfonos móviles, tablets y monitores de alta resolución.
   - **Botones de Copiado de Código:** Con confirmación visual instantánea.

---

## 🛠️ Stack Tecnológico

- **Frontend:** [React 18](https://react.dev/) + [Vite 6](https://vite.dev/)
- **Estilos:** [Tailwind CSS 3](https://tailwindcss.com/) con paleta oficial de Spring (`#6db33f`)
- **Iconos:** [Lucide React](https://lucide.dev/)
- **Efectos:** [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Despliegue:** [Vercel](https://vercel.com/) (configuración `vercel.json` incluida)

---

## 🚀 Guía de Ejecución Local

### Prerrequisitos
- Tener instalado **Node.js** (versión 18.0 o superior recomendada).
- Gestor de paquetes **npm** (incluido con Node.js).

### Pasos:

1. **Clonar o situarse en el directorio del proyecto:**
   ```bash
   cd "Pagina Web Semana 2"
   ```

2. **Instalar las dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   La aplicación se abrirá en tu navegador en [http://localhost:3000](http://localhost:3000) (o el puerto indicado en la consola con hot reload instantáneo).

4. **Compilar para producción (Build):**
   ```bash
   npm run build
   ```
   Genera los archivos estáticos listos para producción en la carpeta `dist/`.

5. **Previsualizar el build de producción en local:**
   ```bash
   npm run preview
   ```

---

## ☁️ Guía de Despliegue en Vercel

Este proyecto está optimizado y preparado al 100% para desplegarse en Vercel en menos de 2 minutos.

### Método 1: Conectar repositorio de GitHub (Recomendado)

1. **Sube este proyecto a tu GitHub:**
   ```bash
   git init
   git add .
   git commit -m "feat: aplicacion web interactiva spring framework y boot"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

2. **Ir a Vercel:**
   - Entra en [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
   - Haz clic en el botón **"Add New..."** ➔ **"Project"**.
   - Selecciona el repositorio de GitHub que acabas de subir y presiona **"Import"**.

3. **Configurar el Proyecto:**
   - **Framework Preset:** Vercel detectará automáticamente **Vite**.
   - **Root Directory:** `./` (o déjalo por defecto).
   - **Build Command:** `npm run build` (automático).
   - **Output Directory:** `dist` (automático).

4. **Desplegar:**
   - Haz clic en **"Deploy"**.
   - En 30-45 segundos tendrás tu URL pública (ejemplo: `https://tu-proyecto.vercel.app`) con certificado SSL gratuito y CDN mundial.

---

### Método 2: Despliegue directo mediante Vercel CLI

Si prefieres desplegar directamente desde la terminal de tu máquina sin pasar por GitHub:

1. **Instalar Vercel CLI globalmente (si no lo tienes):**
   ```bash
   npm install -g vercel
   ```

2. **Iniciar sesión en Vercel:**
   ```bash
   vercel login
   ```

3. **Desplegar en producción:**
   ```bash
   vercel --prod
   ```
   - Responde a las preguntas de la terminal con las opciones por defecto (`Y`, seleccionar tu cuenta y nombre de proyecto).
   - Al terminar, la terminal te imprimirá directamente la URL pública de producción.

---

## 📂 Estructura del Proyecto

```
Pagina Web Semana 2/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/         # Componentes modulares
│   │   ├── Navbar.jsx              # Barra fija con tema y modo proyector
│   │   ├── Hero.jsx                # Portada académica y estadísticas
│   │   ├── SpringFrameworkSection.jsx # Teoría, filosofía, módulos y arquitectura MVC
│   │   ├── SpringBootSection.jsx   # 4 Pilares, Starters y Comparativa interactiva
│   │   ├── InitializrSimulator.jsx # Simulador interactivo de start.spring.io
│   │   ├── ArchitectureWorkflow.jsx# Arquitectura por capas y diccionario de anotaciones
│   │   ├── CodePlayground.jsx      # Visor de código CRUD + Simulador REST
│   │   ├── ConclusionsQuiz.jsx     # Conclusiones, recursos oficiales y Quiz
│   │   ├── CodeBlock.jsx           # Bloque de código reutilizable con copy
│   │   └── Footer.jsx              # Pie de página académico
│   ├── data/               # Datos estructurados y ejemplos
│   │   ├── springData.js           # Teoría, comparativa y módulos
│   │   ├── annotationsData.js      # Diccionario de anotaciones con código
│   │   ├── codeExamples.js         # Archivos Java CRUD y peticiones simuladas
│   │   └── quizData.js             # Preguntas del quiz y recursos
│   ├── App.jsx             # Componente raíz y orquestador de estado
│   ├── index.css           # Estilos Tailwind y modo presentación
│   └── main.jsx            # Punto de entrada de React
├── index.html              # HTML base con fuentes Inter y JetBrains Mono
├── package.json            # Dependencias y scripts de build
├── vite.config.js          # Configuración de Vite y React
├── tailwind.config.js      # Configuración de Tailwind y colores Spring
├── postcss.config.js       # Plugins de PostCSS
├── vercel.json             # Reglas de enrutamiento SPA y cabeceras de Vercel
└── README.md               # Documentación y guía de despliegue
```

---

## 📚 Enlaces de Referencia Oficiales

- **Spring Framework:** [https://spring.io/projects/spring-framework](https://spring.io/projects/spring-framework)
- **Spring Boot:** [https://spring.io/projects/spring-boot](https://spring.io/projects/spring-boot)
- **Spring Initializr:** [https://start.spring.io/](https://start.spring.io/)
- **Spring Guides:** [https://spring.io/guides](https://spring.io/guides)
