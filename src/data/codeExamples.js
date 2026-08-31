export const crudFiles = [
  {
    id: "controller",
    filename: "ProductController.java",
    layer: "Capa Web / REST",
    badge: "Controlador",
    description: "Expone los endpoints HTTP (/api/v1/products), recibe las solicitudes del cliente, valida las entradas y delega la ejecución al servicio.",
    code: `package com.example.demo.controller;

import com.example.demo.model.Product;
import com.example.demo.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService productService;

    // Inyección de dependencias por constructor
    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // 1. Obtener todos los productos
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        List<Product> products = productService.findAll();
        return ResponseEntity.ok(products);
    }

    // 2. Obtener producto por ID
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return productService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 3. Crear nuevo producto
    @PostMapping
    public ResponseEntity<Product> createProduct(@Valid @RequestBody Product product) {
        Product savedProduct = productService.save(product);
        return new ResponseEntity<>(savedProduct, HttpStatus.CREATED);
    }

    // 4. Actualizar producto existente
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id, 
            @Valid @RequestBody Product product) {
        return productService.update(id, product)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 5. Eliminar producto
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        boolean deleted = productService.deleteById(id);
        if (deleted) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}`
  },
  {
    id: "service",
    filename: "ProductService.java",
    layer: "Lógica de Negocio",
    badge: "Servicio",
    description: "Contiene la lógica de dominio, reglas de negocio, orquestación de llamadas y delimitación transaccional con @Transactional.",
    code: `package com.example.demo.service;

import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Transactional(readOnly = true)
    public List<Product> findAll() {
        return productRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Product> findById(Long id) {
        return productRepository.findById(id);
    }

    @Transactional
    public Product save(Product product) {
        // Regla de negocio: validar que el stock no sea negativo
        if (product.getStock() < 0) {
            throw new IllegalArgumentException("El stock no puede ser negativo");
        }
        return productRepository.save(product);
    }

    @Transactional
    public Optional<Product> update(Long id, Product updatedProduct) {
        return productRepository.findById(id).map(existingProduct -> {
            existingProduct.setName(updatedProduct.getName());
            existingProduct.setPrice(updatedProduct.getPrice());
            existingProduct.setStock(updatedProduct.getStock());
            existingProduct.setCategory(updatedProduct.getCategory());
            return productRepository.save(existingProduct);
        });
    }

    @Transactional
    public boolean deleteById(Long id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return true;
        }
        return false;
    }
}`
  },
  {
    id: "repository",
    filename: "ProductRepository.java",
    layer: "Acceso a Datos / Persistencia",
    badge: "Repositorio JPA",
    description: "Interfaz que extiende JpaRepository. Spring Data JPA implementa automáticamente en tiempo de ejecución las operaciones CRUD y consultas personalizadas.",
    code: `package com.example.demo.repository;

import com.example.demo.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Spring Data genera la consulta SQL analizando el nombre del método (Query Method):
    List<Product> findByCategoryIgnoreCase(String category);

    // Consulta personalizada usando JPQL:
    @Query("SELECT p FROM Product p WHERE p.price BETWEEN :min AND :max ORDER BY p.price ASC")
    List<Product> findByPriceRange(@Param("min") BigDecimal min, @Param("max") BigDecimal max);
}`
  },
  {
    id: "model",
    filename: "Product.java",
    layer: "Modelo de Dominio / Entidad",
    badge: "Entidad JPA",
    description: "Representa el objeto de negocio y se mapea directamente a la tabla relacional 'products' mediante Jakarta Persistence API (JPA).",
    code: `package com.example.demo.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre es obligatorio")
    @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
    @Column(nullable = false, length = 100)
    private String name;

    @NotNull(message = "El precio es obligatorio")
    @DecimalMin(value = "0.01", message = "El precio debe ser mayor a 0")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Min(value = 0, message = "El stock no puede ser menor a 0")
    @Column(nullable = false)
    private Integer stock;

    @Column(nullable = false)
    private String category;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // Constructores, Getters y Setters...
    public Product() {}

    public Product(String name, BigDecimal price, Integer stock, String category) {
        this.name = name;
        this.price = price;
        this.stock = stock;
        this.category = category;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }
    public Integer getStock() { return stock; }
    public void setStock(Integer stock) { this.stock = stock; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}`
  },
  {
    id: "properties",
    filename: "application.properties",
    layer: "Configuración",
    badge: "Properties",
    description: "Archivo de configuración centralizado. Define el puerto del servidor embebido, base de datos H2 en memoria y exposición de endpoints de Actuator.",
    code: `# Puerto del servidor embebido Tomcat
server.port=8080

# Configuración de Base de Datos en Memoria H2 (Zero-Install)
spring.datasource.url=jdbc:h2:mem:tiendadb;DB_CLOSE_DELAY=-1
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# Consola Web interactiva de H2 (accesible en http://localhost:8080/h2-console)
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# Hibernate / JPA
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Spring Boot Actuator (Monitoreo en Producción)
management.endpoints.web.exposure.include=health,info,metrics
management.endpoint.health.show-details=always`
  }
];

export const simulatedEndpoints = [
  {
    method: "GET",
    endpoint: "/api/v1/products",
    title: "Listar todos los productos",
    description: "Devuelve el listado completo de productos registrados.",
    requestBody: null,
    statusCode: 200,
    statusText: "OK",
    executionFlow: [
      "1. Petición HTTP GET recibida por Tomcat embebido en puerto 8080",
      "2. DispatcherServlet enruta la petición a ProductController.getAllProducts()",
      "3. ProductController invoca ProductService.findAll() con @Transactional(readOnly = true)",
      "4. ProductService llama a ProductRepository.findAll()",
      "5. Spring Data JPA ejecuta SQL: 'SELECT * FROM products'",
      "6. Jackson HttpMessageConverter serializa la lista de entidades a JSON"
    ],
    response: [
      { id: 1, name: "Laptop Dell XPS 15", price: 1499.99, stock: 12, category: "Electrónica" },
      { id: 2, name: "Teclado Mecánico RGB", price: 89.50, stock: 45, category: "Periféricos" },
      { id: 3, name: "Monitor 4K 27 Pulgadas", price: 349.00, stock: 8, category: "Monitores" }
    ]
  },
  {
    method: "GET",
    endpoint: "/api/v1/products/1",
    title: "Obtener producto por ID",
    description: "Busca un producto específico por su identificador primario.",
    requestBody: null,
    statusCode: 200,
    statusText: "OK",
    executionFlow: [
      "1. DispatcherServlet extrae la variable de ruta '1' mediante @PathVariable",
      "2. ProductController invoca ProductService.findById(1L)",
      "3. ProductRepository busca en caché de primer nivel de Hibernate o ejecuta 'SELECT * FROM products WHERE id = 1'",
      "4. Retorna Optional<Product>. Si existe, responde 200 OK con el cuerpo JSON"
    ],
    response: {
      id: 1,
      name: "Laptop Dell XPS 15",
      price: 1499.99,
      stock: 12,
      category: "Electrónica",
      createdAt: "2026-08-31T14:30:00"
    }
  },
  {
    method: "POST",
    endpoint: "/api/v1/products",
    title: "Crear nuevo producto",
    description: "Inserta un nuevo producto validando sus campos con Jakarta Validation.",
    requestBody: {
      name: "Auriculares Inalámbricos Pro",
      price: 129.99,
      stock: 30,
      category: "Audio"
    },
    statusCode: 201,
    statusText: "CREATED",
    executionFlow: [
      "1. Jackson deserializa el JSON recibido en la instancia Product",
      "2. Validador de Jakarta comprueba las anotaciones @NotBlank, @DecimalMin y @Min",
      "3. ProductService.save() verifica la regla de negocio (stock >= 0)",
      "4. ProductRepository.save() ejecuta SQL: 'INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)'",
      "5. Retorna el producto con su ID generado y código HTTP 201 CREATED"
    ],
    response: {
      id: 4,
      name: "Auriculares Inalámbricos Pro",
      price: 129.99,
      stock: 30,
      category: "Audio",
      createdAt: "2026-08-31T16:20:00"
    }
  },
  {
    method: "DELETE",
    endpoint: "/api/v1/products/1",
    title: "Eliminar producto",
    description: "Elimina el registro de la base de datos.",
    requestBody: null,
    statusCode: 204,
    statusText: "NO CONTENT",
    executionFlow: [
      "1. ProductController recibe @PathVariable Long id = 1",
      "2. ProductService comprueba si existe con productRepository.existsById(1L)",
      "3. Ejecuta DELETE transaccional: 'DELETE FROM products WHERE id = 1'",
      "4. Responde con HTTP 204 (No Content) indicando eliminación exitosa"
    ],
    response: null
  },
  {
    method: "GET",
    endpoint: "/actuator/health",
    title: "Health Check con Spring Boot Actuator",
    description: "Comprueba el estado operativo de la aplicación y sus dependencias.",
    requestBody: null,
    statusCode: 200,
    statusText: "OK",
    executionFlow: [
      "1. Solicitud al endpoint nativo de Spring Boot Actuator",
      "2. HealthEndpoint ejecuta los HealthContributors registrados (DiskSpace, DataSource, etc.)",
      "3. Verifica que la base de datos H2 responde a consultas ping",
      "4. Serializa el estado global de salud a JSON para Kubernetes o herramientas de monitoreo"
    ],
    response: {
      status: "UP",
      components: {
        db: {
          status: "UP",
          details: {
            database: "H2",
            validationQuery: "isValid()"
          }
        },
        diskSpace: {
          status: "UP",
          details: {
            total: 512000000000,
            free: 284000000000,
            threshold: 10485760
          }
        },
        ping: {
          status: "UP"
        }
      }
    }
  }
];
