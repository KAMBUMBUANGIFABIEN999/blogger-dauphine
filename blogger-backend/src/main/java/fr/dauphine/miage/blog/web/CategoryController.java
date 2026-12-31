package fr.dauphine.miage.blog.web;
import fr.dauphine.miage.blog.model.Category;
import fr.dauphine.miage.blog.service.CategoryService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    private final CategoryService service;
    public CategoryController(CategoryService service) {
        this.service = service;
    }
    @GetMapping
    public List<Category> findAll() { return service.findAll(); }
}
