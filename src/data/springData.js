export const springFrameworkInfo = {
  title: "¿Qué es Spring Framework?",
  badge: "El Fundamento Empresarial",
  shortDesc: "El estándar de facto para el desarrollo empresarial en Java desde 2002. Creado originalmente por Rod Johnson como alternativa ligera y flexible a los complejos y rígidos Enterprise JavaBeans (EJB).",
  philosophy: {
    title: "Filosofía y Principios de Diseño",
    items: [
      {
        title: "No Invasivo (POJO First)",
        desc: "Permite construir aplicaciones utilizando objetos Java simples (Plain Old Java Objects) sin forzar a las clases a heredar de interfaces complejas del framework.",
        icon: "Box"
      },
      {
        title: "Bajo Acoplamiento & Alta Cohesión",
        desc: "Separa estrictamente la lógica de negocio de la configuración y de las dependencias externas mediante Inversión de Control (IoC).",
        icon: "Minimize2"
      },
      {
        title: "Convención sobre Configuración",
        desc: "Reduce el código boilerplate permitiendo a los desarrolladores concentrarse en el valor del negocio en lugar de la infraestructura.",
        icon: "Sliders"
      },
      {
        title: "Testabilidad de Primera Clase",
        desc: "Al utilizar inyección de dependencias, las clases son naturalmente fáciles de aislar y probar con mocks en tests unitarios e integrados.",
        icon: "CheckCircle2"
      }
    ]
  },
  coreModules: [
    {
      id: "ioc-di",
      title: "Inversión de Control (IoC) & Inyección de Dependencias (DI)",
      short: "IoC & Inyección de Dependencias",
      tag: "El Núcleo",
      description: "El contenedor IoC (`ApplicationContext`) administra el ciclo de vida, configuración y ensamblado de los objetos de la aplicación conocidos como 'Beans'. En lugar de que un objeto instancie sus dependencias con `new`, el contenedor las inyecta en tiempo de ejecución.",
      keyPoints: [
        "BeanFactory: Contenedor ligero básico para instanciación y resolución.",
        "ApplicationContext: Contenedor empresarial completo (i18n, eventos, AOP).",
        "Tipos de inyección: Por constructor (recomendada por inmutabilidad), por setter y por campo (@Autowired)."
      ],
      diagram: "User ➔ [ApplicationContext / IoC Container] ➔ Inyecta Dependencias ➔ Bean Listo",
      codeSnippet: `// Inyección por Constructor (Buena Práctica Oficial)
@Service
public class OrderService {
    private final PaymentRepository paymentRepo;

    // Spring inyecta automáticamente la instancia sin necesidad de @Autowired explícito
    public OrderService(PaymentRepository paymentRepo) {
        this.paymentRepo = paymentRepo;
    }
}`
    },
    {
      id: "aop",
      title: "Programación Orientada a Aspectos (Spring AOP)",
      short: "Spring AOP (Aspectos)",
      tag: "Intereses Transversales",
      description: "Permite modularizar aspectos transversales (cross-cutting concerns) como transacciones, logging, auditoría y seguridad sin contaminar la lógica de negocio principal.",
      keyPoints: [
        "Aspect: Módulo que encapsula un comportamiento transversal.",
        "Join Point: Punto en la ejecución del programa (ej. invocación de método).",
        "Advice: Acción tomada en un Join Point (@Before, @After, @Around).",
        "Pointcut: Expresión que define dónde debe aplicarse el Advice."
      ],
      diagram: "[Petición] ➔ [Interceptor AOP (@Around / Log)] ➔ [Método del Servicio] ➔ [Fin / Commit]",
      codeSnippet: `@Aspect
@Component
public class LoggingAspect {
    @Around("execution(* com.example.service.*.*(..))")
    public Object logExecutionTime(ProceedingJoinPoint joinPoint) throws Throwable {
        long start = System.currentTimeMillis();
        Object proceed = joinPoint.proceed();
        long executionTime = System.currentTimeMillis() - start;
        System.out.println(joinPoint.getSignature() + " ejecutado en " + executionTime + "ms");
        return proceed;
    }
}`
    },
    {
      id: "data-tx",
      title: "Acceso a Datos y Transaccionalidad",
      short: "Spring Data & Transacciones",
      tag: "Persistencia",
      description: "Abstracción consistente para bases de datos relacionales (JDBC, JPA, Hibernate) y NoSQL (MongoDB, Redis, Cassandra). Proporciona gestión declarativa de transacciones mediante `@Transactional`.",
      keyPoints: [
        "Gestión declarativa de transacciones con rollback automático en RuntimeExceptions.",
        "JdbcTemplate: Elimina código de bajo nivel (abrir/cerrar conexiones, manejo de SQLException).",
        "Spring Data Repositories: Generación automática de consultas por nombre de método (Query Methods)."
      ],
      diagram: "[Service @Transactional] ➔ [Spring Data Repository] ➔ [Hibernate / JPA] ➔ [Base de Datos]",
      codeSnippet: `@Service
public class BankAccountService {
    @Transactional // Si falla cualquier operación, se hace Rollback automático
    public void transfer(Long fromId, Long toId, BigDecimal amount) {
        accountRepo.debit(fromId, amount);
        accountRepo.credit(toId, amount);
    }
}`
    },
    {
      id: "spring-mvc",
      title: "Spring MVC (Modelo-Vista-Controlador)",
      short: "Spring MVC",
      tag: "Capa Web & REST",
      description: "Framework web robusto basado en el patrón Front Controller mediante el `DispatcherServlet`. Enruta peticiones HTTP a controladores dedicados y devuelve vistas HTML o representaciones JSON/XML.",
      keyPoints: [
        "DispatcherServlet: Punto central de entrada de todas las peticiones.",
        "HandlerMapping: Determina qué Controller debe atender la petición.",
        "HttpMessageConverter: Convierte automáticamente objetos Java a JSON (vía Jackson) y viceversa."
      ],
      diagram: "[Cliente HTTP] ➔ [DispatcherServlet] ➔ [HandlerMapping] ➔ [Controller] ➔ [JSON Response]",
      codeSnippet: `@RestController
@RequestMapping("/api/v1/users")
public class UserController {
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return userService.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}`
    },
    {
      id: "ecosystem",
      title: "El Gran Ecosistema Spring",
      short: "Ecosistema Global",
      tag: "Amplitud",
      description: "Spring no es solo una librería aislada, es una familia completa de soluciones para cualquier reto en la industria de software moderno.",
      keyPoints: [
        "Spring Security: Autenticación, autorización, OAuth2, JWT y protección CSRF/CORS.",
        "Spring Cloud: Patrones para microservicios distribuidos (API Gateway, Config Server, Circuit Breakers).",
        "Spring Batch: Procesamiento masivo por lotes de millones de registros de alto rendimiento.",
        "Spring Integration & Kafka: Mensajería asíncrona orientada a eventos."
      ],
      diagram: "[Spring Core] ➔ [Security] ➔ [Data] ➔ [Cloud] ➔ [Batch] ➔ [Kafka / Messaging]",
      codeSnippet: `// Ejemplo Spring Security 6 / Spring Boot 3
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/public/**").permitAll()
                .anyRequest().authenticated()
            )
            .httpBasic(Customizer.withDefaults())
            .build();
    }
}`
    }
  ],
  whenToUse: {
    title: "¿Para qué se usa y cuándo elegir Spring Framework?",
    idealFor: [
      "Sistemas empresariales complejos que requieren personalización exhaustiva a nivel de configuración.",
      "Migración y modernización progresiva de monolitos legados basados en Java EE / Jakarta EE.",
      "Arquitecturas donde se necesita control granular sobre el contenedor servlet externo (WildFly, WebSphere, WebLogic).",
      "Proyectos que requieren integración fina con múltiples fuentes de datos heterogeneous y transacciones JTA distribuidas."
    ],
    challenges: [
      "Configuración inicial verbosa (históricamente dependiente de grandes archivos XML o clases @Configuration extensas).",
      "Curva de aprendizaje pronunciada para configurar manualmente DispatcherServlet, ViewResolvers y DataSource.",
      "Necesidad de compilar en archivo .WAR e instalar/configurar manualmente servidores de aplicaciones externos."
    ]
  }
};

export const springBootInfo = {
  title: "¿Qué es Spring Boot?",
  badge: "La Revolución del Desarrollo Ágil",
  shortDesc: "Lanzado en 2014 por Pivotal (ahora VMware / Broadcom), Spring Boot transforma radicalmente la experiencia de desarrollo con Spring al proporcionar una plataforma 'opinionated' lista para producción, sin configuración pesada.",
  problemSolved: "En el Spring tradicional, configurar una simple API REST podía requerir días escribiendo archivos XML, configurando beans de conexión a bases de datos, resolutores de vistas y empaquetando un archivo WAR para desplegarlo en un servidor Tomcat externo. Spring Boot reduce todo esto a minutos.",
  pillars: [
    {
      id: "autoconfig",
      title: "1. Auto-Configuración Inteligente",
      subtitle: "@EnableAutoConfiguration",
      description: "Examina las dependencias presentes en el classpath y las propiedades configuradas para configurar automáticamente los Beans necesarios. Si detecta el driver H2 y Spring Data JPA, configura automáticamente el DataSource y EntityManager sin escribir una sola línea de código.",
      icon: "Cpu",
      badge: "Cero XML"
    },
    {
      id: "embedded-servers",
      title: "2. Servidores Embebidos",
      subtitle: "Apache Tomcat, Jetty o Undertow",
      description: "La aplicación ya no se empaqueta como un WAR para instalarse en un servidor externo. El servidor web viene embebido dentro de la aplicación, empaquetándose como un único archivo JAR ejecutable ('Fat JAR' / 'Uber JAR'). Se ejecuta simplemente con `java -jar app.jar`.",
      icon: "Server",
      badge: "Just Run"
    },
    {
      id: "starters",
      title: "3. Starters de Dependencias",
      subtitle: "spring-boot-starter-*",
      description: "Descriptores de dependencias agrupadas que eliminan el 'infierno de versiones' (Dependency Hell). Un solo starter incluye todas las librerías necesarias con versiones rigurosamente probadas y compatibles entre sí.",
      icon: "PackageCheck",
      badge: "Curaduría Oficial"
    },
    {
      id: "actuator",
      title: "4. Spring Boot Actuator",
      subtitle: "Métricas y Salud Listas para Producción",
      description: "Proporciona endpoints HTTP integrados para auditar, monitorear y supervisar el estado de la aplicación en producción (`/actuator/health`, `/actuator/metrics`, `/actuator/env`, `/actuator/loggers`). Se integra directamente con Prometheus, Grafana y Datadog.",
      icon: "Activity",
      badge: "Production Ready"
    }
  ],
  startersList: [
    {
      name: "spring-boot-starter-web",
      purpose: "Construcción de aplicaciones web y APIs RESTful usando Spring MVC y Apache Tomcat embebido."
    },
    {
      name: "spring-boot-starter-data-jpa",
      purpose: "Persistencia de datos usando Spring Data JPA, Hibernate y HikariCP como pool de conexiones."
    },
    {
      name: "spring-boot-starter-security",
      purpose: "Seguridad completa, autenticación básica, formularios de login y protección web por defecto."
    },
    {
      name: "spring-boot-starter-actuator",
      purpose: "Monitoreo, estado de salud (health check), consumo de memoria y telemetría de producción."
    },
    {
      name: "spring-boot-starter-test",
      purpose: "Batería completa de testing con JUnit 5, Mockito, AssertJ y Spring TestContext Framework."
    }
  ]
};

export const comparisonData = [
  {
    feature: "Objetivo Principal",
    springFramework: "Proporcionar un marco modular empresarial completo con IoC, DI y AOP.",
    springBoot: "Proporcionar una manera rápida, productiva y sin fricción de crear aplicaciones listas para producción.",
    winner: "boot"
  },
  {
    feature: "Filosofía de Configuración",
    springFramework: "Configuración manual explícita (vía XML o clases Java con @Configuration).",
    springBoot: "Convención sobre configuración con Auto-configuración inteligente (@SpringBootApplication).",
    winner: "boot"
  },
  {
    feature: "Servidor Web y Ejecución",
    springFramework: "Requiere servidor externo (Tomcat, WildFly). Se empaqueta en archivo .WAR.",
    springBoot: "Servidor embebido (Tomcat/Jetty). Se ejecuta como JAR autónomo con `java -jar`.",
    winner: "boot"
  },
  {
    feature: "Gestión de Dependencias",
    springFramework: "Manual: debes buscar y coordinar individualmente cada librería y versión en Maven/Gradle.",
    springBoot: "Starters agrupados (`spring-boot-starter-*`) que garantizan compatibilidad de versiones.",
    winner: "boot"
  },
  {
    feature: "Monitoreo en Producción",
    springFramework: "Requiere codificar o integrar librerías de terceros manualmente.",
    springBoot: "Incluido de serie con Spring Boot Actuator (`/actuator/health`, `/metrics`, etc.).",
    winner: "boot"
  },
  {
    feature: "Tiempo de Inicio de un Proyecto",
    springFramework: "Horas o días configurando infraestructura y dependencias.",
    springBoot: "Minutos gracias a Spring Initializr (`start.spring.io`).",
    winner: "boot"
  },
  {
    feature: "Casos de Uso Ideales",
    springFramework: "Monolitos legados gigantes, control exhaustivo de bajo nivel o servidores JEE específicos.",
    springBoot: "Microservicios modernos, APIs REST, arquitecturas Cloud-Native y Serverless.",
    winner: "tie"
  }
];
