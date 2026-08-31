export const quizQuestions = [
  {
    id: 1,
    question: "¿Cuál es la diferencia primordial entre Spring Framework y Spring Boot?",
    options: [
      "Spring Boot reemplaza por completo el código de Spring Framework con una sintaxis diferente.",
      "Spring Boot es una extensión que añade auto-configuración, servidores embebidos y starters para evitar la configuración manual de Spring Framework.",
      "Spring Framework solo funciona para aplicaciones de escritorio y Spring Boot para aplicaciones web.",
      "Spring Boot no permite usar inyección de dependencias ni anotaciones."
    ],
    correctAnswer: 1,
    explanation: "Spring Boot NO reemplaza a Spring Framework; se construye sobre él. Su objetivo es eliminar el código boilerplate y la configuración manual (XML o Java) proporcionando auto-configuración y un servidor web embebido (Tomcat)."
  },
  {
    id: 2,
    question: "¿Qué tres anotaciones combina la meta-anotación @SpringBootApplication?",
    options: [
      "@Controller, @Service y @Repository",
      "@Configuration, @EnableAutoConfiguration y @ComponentScan",
      "@Bean, @Autowired y @Transactional",
      "@RestController, @RequestMapping y @ResponseBody"
    ],
    correctAnswer: 1,
    explanation: "@SpringBootApplication es un atajo muy potente que incluye @Configuration (declara la clase como fuente de beans), @EnableAutoConfiguration (activa la magia de autoconfiguración de Boot) y @ComponentScan (escanea automáticamente componentes en el paquete actual y sus hijos)."
  },
  {
    id: 3,
    question: "¿Por qué en Spring moderno se recomienda la inyección de dependencias por CONSTRUCTOR en lugar de @Autowired sobre campos?",
    options: [
      "Porque los constructores hacen que la aplicación arranque 10 veces más rápido.",
      "Porque permite declarar las dependencias como 'final' (inmutables) y facilita escribir pruebas unitarias sin necesidad del contenedor de Spring.",
      "Porque Spring Boot 3 ha eliminado por completo la anotación @Autowired.",
      "Porque la inyección por campo solo funciona con bases de datos MySQL."
    ],
    correctAnswer: 1,
    explanation: "La inyección por constructor promueve la inmutabilidad (variables `final`), evita dependencias circulares ocultas y permite crear instancias de la clase en tests unitarios simples pasando mocks directamente en el constructor, sin levantar un contexto pesado de Spring."
  },
  {
    id: 4,
    question: "¿Cuál es el propósito principal de un 'Starter' en Spring Boot (ej. spring-boot-starter-web)?",
    options: [
      "Iniciar el servidor Tomcat desde la línea de comandos de Windows.",
      "Agrupar un conjunto curado y compatible de dependencias comunes bajo un solo descriptor Maven/Gradle, evitando conflictos de versiones.",
      "Generar automáticamente la base de datos SQL a partir de archivos JSON.",
      "Comprimir los archivos de imagen y CSS para producción."
    ],
    correctAnswer: 1,
    explanation: "Los starters eliminan el 'Dependency Hell'. Al incluir `spring-boot-starter-web`, obtienes Spring MVC, Jackson, Tomcat embebido, logback y validación, con versiones probadas y garantizadas de ser compatibles entre sí."
  },
  {
    id: 5,
    question: "¿Para qué sirve el módulo Spring Boot Actuator en un entorno empresarial?",
    options: [
      "Para compilar el código Java a lenguaje ensamblador nativo.",
      "Para generar interfaces de usuario gráficas en HTML y CSS de forma automática.",
      "Para proporcionar endpoints de monitoreo, telemetría y salud (/health, /metrics) listos para producción.",
      "Para encriptar las contraseñas de la base de datos en tiempo real."
    ],
    correctAnswer: 2,
    explanation: "Spring Boot Actuator expone endpoints de observabilidad esenciales en producción (como `/actuator/health`, `/actuator/metrics`), que son consumidos por Kubernetes, Prometheus y sistemas de alerta para supervisar la salud del microservicio."
  }
];

export const conclusionsData = [
  {
    title: "Evolución y Madurez",
    description: "Spring pasó de ser una alternativa ligera a EJB en 2002 a convertirse en el ecosistema backend más robusto, seguro y adoptado por más del 65% de las empresas Fortune 500.",
    icon: "ShieldCheck"
  },
  {
    title: "Productividad Extrema",
    description: "Spring Boot resolvió el mayor dolor de cabeza histórico de Java: la complejidad de configuración. Hoy en día se puede levantar una API REST en producción en cuestión de minutos.",
    icon: "Zap"
  },
  {
    title: "Estándar de Microservicios",
    description: "La combinación de Spring Boot con Spring Cloud y Spring Boot 3 (con soporte para GraalVM Native Images) posiciona a Java en la vanguardia de arquitecturas Cloud-Native y contenedores ligeros.",
    icon: "Layers"
  },
  {
    title: "Comunidad y Respaldo",
    description: "Respaldado por Broadcom/VMware y una inmensa comunidad global activa, garantizando soporte a largo plazo, parches continuos de seguridad y evolución constante.",
    icon: "Users"
  }
];

export const officialResources = [
  {
    name: "Sitio Oficial de Spring",
    url: "https://spring.io/",
    description: "Portal principal del ecosistema con noticias, eventos y proyectos."
  },
  {
    name: "Spring Framework Documentation",
    url: "https://spring.io/projects/spring-framework",
    description: "Referencia técnica completa del core, IoC, AOP, Data Access y Spring MVC."
  },
  {
    name: "Spring Boot Documentation",
    url: "https://spring.io/projects/spring-boot",
    description: "Guía oficial de características, starters, auto-configuración y Actuator."
  },
  {
    name: "Spring Initializr",
    url: "https://start.spring.io/",
    description: "Herramienta interactiva oficial para generar proyectos Spring Boot en segundos."
  },
  {
    name: "Guías Oficiales 'Getting Started'",
    url: "https://spring.io/guides",
    description: "Tutoriales prácticos paso a paso para construir APIs REST, seguridad y microservicios."
  }
];
