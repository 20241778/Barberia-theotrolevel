package com.otrolevel.barberia;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class PublicCatalogController {
    private final AdminModuloService service;
    public PublicCatalogController(AdminModuloService service) { this.service = service; }
    @GetMapping("/catalogo")
    public List<Map<String, Object>> catalogo() { return service.catalogoPublico(); }
}
