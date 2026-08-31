export const annotationsCategories = [
  { id: "all", label: "Todas las Anotaciones" },
  { id: "core", label: "Boot & Core" },
  { id: "web", label: "Web & REST API" },
  { id: "di", label: "Inyección de Dependencias" },
  { id: "data", label: "Persistencia & JPA" }
];

export const annotationsList = [
  {
    name: "@SpringBootApplication",
    category: "core",
    badge: "Meta-anotación",
    purpose: "Marca la clase principal de arranque de Spring Boot.",
    description: "Combina tres anotaciones esenciales: @Configuration (define beans), @EnableAutoConfiguration (activa la autoconfiguración de Spring Boot) y @ComponentScan (escanea automáticamente componentes en el paquete actual y sus subpaquetes).",
    code: `@SpringBootApplication
public class TiendaApplication {
    public static void main(String[] args) {
        SpringApplication.run(TiendaApplication.class, args);
    }
}`,
    tip: "Colócala siempre en el paquete raíz (ej. com.empresa.proyecto) para que @ComponentScan detecte todos los controladores, servicios y repositorios."
  },
  {
    name: "@RestController",
    category: "web",
    badge: "Capa Web",
    purpose: "Declara una clase como controlador RESTful para procesar peticiones HTTP.",
    description: "Es una anotación compuesta que une @Controller y @ResponseBody. Hace que el valor devuelto por cada método se serialice automáticamente a JSON o XML en el cuerpo de la respuesta HTTP.",
    code: `@RestController
@RequestMapping("/api/v1/productos")
public class ProductoController {
    
    @GetMapping
    public List<Producto> listar() {
        return productoService.obtenerTodos(); // Devuelve JSON directamente
    }
}`,
    tip: "A diferencia de @Controller tradicional (que busca una vista HTML/JSP), @RestController siempre escribe en la respuesta HTTP directamente."
  },
  {
    name: "@Service",
    category: "di",
    badge: "Lógica de Negocio",
    purpose: "Especialización de @Component para la capa de servicios de negocio.",
    description: "Indica que la clase contiene la lógica de negocio, validaciones y reglas operativas de la aplicación. Hace que Spring registre automáticamente la clase como un Bean en el ApplicationContext.",
    code: `@Service
public class PedidoService {
    private final PedidoRepository repository;

    public PedidoService(PedidoRepository repository) {
        this.repository = repository;
    }

    public Pedido procesarPedido(PedidoRequest request) {
        // Validaciones y lógica de negocio
        return repository.save(new Pedido(request));
    }
}`,
    tip: "Es el lugar idóneo para colocar anotaciones transaccionales como @Transactional."
  },
  {
    name: "@Repository",
    category: "data",
    badge: "Acceso a Datos",
    purpose: "Marca clases o interfaces dedicadas a la capa de persistencia de datos.",
    description: "Especialización de @Component. Además de registrar el Bean en el contexto, traduce automáticamente las excepciones específicas del proveedor de BD (como JDBC o Hibernate) a la jerarquía uniforme DataAccessException de Spring.",
    code: `@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    // Métodos de consulta derivados automáticamente por Spring Data
    List<Producto> findByCategoriaAndPrecioLessThan(String categoria, Double precio);
}`,
    tip: "Al extender de JpaRepository o CrudRepository, Spring Data crea la implementación completa en tiempo de ejecución sin escribir código SQL."
  },
  {
    name: "@Autowired",
    category: "di",
    badge: "Inyección",
    purpose: "Instruye a Spring para inyectar una dependencia automáticamente.",
    description: "Puede utilizarse en constructores, métodos setter o directamente sobre campos. Resuelve el Bean correspondiente en el contenedor IoC por su tipo de dato.",
    code: `// ❌ Inyección por campo (Desaconsejada en producción):
// @Autowired private ProductoRepository repo;

// ✅ Inyección por Constructor (Recomendada oficialmente):
@Service
public class ProductoService {
    private final ProductoRepository repo; // Inmutable

    @Autowired // Opcional si solo hay un constructor en Spring 4.3+
    public ProductoService(ProductoRepository repo) {
        this.repo = repo;
    }
}`,
    tip: "La inyección por constructor es la mejor práctica porque permite campos inmutables ('final') y facilita pruebas unitarias sin levantar el contexto de Spring."
  },
  {
    name: "@GetMapping / @PostMapping / @PutMapping / @DeleteMapping",
    category: "web",
    badge: "Enrutamiento HTTP",
    purpose: "Mapean métodos de controlador a verbos HTTP específicos.",
    description: "Variantes concisas de @RequestMapping(method = RequestMethod.GET/POST/PUT/DELETE) que mejoran la legibilidad y declaran la intención RESTful del endpoint.",
    code: `@GetMapping("/{id}")
public Producto obtener(@PathVariable Long id) { ... }

@PostMapping
@ResponseStatus(HttpStatus.CREATED)
public Producto crear(@Valid @RequestBody ProductoDTO dto) { ... }

@PutMapping("/{id}")
public Producto actualizar(@PathVariable Long id, @RequestBody ProductoDTO dto) { ... }

@DeleteMapping("/{id}")
@ResponseStatus(HttpStatus.NO_CONTENT)
public void eliminar(@PathVariable Long id) { ... }`,
    tip: "Usa @ResponseStatus para definir el código HTTP correcto de respuesta (201 CREATED, 204 NO_CONTENT, etc.)."
  },
  {
    name: "@RequestBody & @PathVariable",
    category: "web",
    badge: "Parámetros HTTP",
    purpose: "Extraen datos de la petición HTTP.",
    description: "@RequestBody deserializa el cuerpo JSON de la petición en un objeto Java (usando Jackson). @PathVariable extrae variables directamente de la URI del endpoint.",
    code: `@PutMapping("/usuarios/{userId}/roles/{roleId}")
public ResponseEntity<Usuario> asignarRol(
    @PathVariable("userId") Long userId,
    @PathVariable("roleId") Long roleId,
    @RequestBody RolDetalleDTO detalles
) {
    return ResponseEntity.ok(servicio.asignar(userId, roleId, detalles));
}`,
    tip: "Combina @RequestBody con @Valid de Jakarta Validation para validar automáticamente que los campos requeridos no vengan nulos o vacíos."
  },
  {
    name: "@Entity & @Table",
    category: "data",
    badge: "Mapeo Objeto-Relacional (JPA)",
    purpose: "Mapea una clase Java a una tabla en una base de datos relacional.",
    description: "Proviene de la especificación Jakarta Persistence (JPA). @Entity indica que la clase es una entidad persistente, y @Table permite personalizar el nombre de la tabla y sus restricciones.",
    code: `@Entity
@Table(name = "productos")
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nombre;

    @Column(precision = 10, scale = 2)
    private BigDecimal precio;
    
    // Constructores, Getters y Setters
}`,
    tip: "Toda entidad JPA requiere un constructor sin argumentos (default constructor) y una clave primaria marcada con @Id."
  },
  {
    name: "@Transactional",
    category: "data",
    badge: "Transacciones",
    purpose: "Gestiona transacciones ACID de forma completamente declarativa.",
    description: "Abre una transacción antes de que inicie el método y realiza el COMMIT si termina con éxito. Si ocurre una excepción no comprobada (RuntimeException), ejecuta automáticamente un ROLLBACK.",
    code: `@Service
public class CompraService {
    @Transactional(rollbackFor = Exception.class)
    public Factura procesarCompra(CompraRequest request) {
        inventarioService.descontarStock(request.getItems());
        cobroService.procesarPago(request.getTarjeta());
        return facturaRepo.save(new Factura(request));
    }
}`,
    tip: "Para métodos de solo lectura en consultas complejas, usa @Transactional(readOnly = true) para optimizar el rendimiento en Hibernate."
  },
  {
    name: "@Configuration & @Bean",
    category: "core",
    badge: "Configuración Java",
    purpose: "Permite definir y personalizar Beans de Spring mediante código Java tipado.",
    description: "@Configuration indica que la clase define métodos fábrica marcados con @Bean, cuyo resultado será administrado y singletonizado en el contenedor IoC.",
    code: `@Configuration
public class AppConfig {

    @Bean
    public RestTemplate restTemplate(RestTemplateBuilder builder) {
        return builder
            .setConnectTimeout(Duration.ofSeconds(5))
            .setReadTimeout(Duration.ofSeconds(5))
            .build();
    }
}`,
    tip: "Reemplaza por completo los antiguos archivos applicationContext.xml de Spring tradicional."
  }
];
