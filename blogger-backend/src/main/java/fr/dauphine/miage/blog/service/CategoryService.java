package fr.dauphine.miage.blog.service;
import fr.dauphine.miage.blog.model.Category;
import fr.dauphine.miage.blog.repository.CategoryRepository;
import java.util.List;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service
public class CategoryService {
    private final CategoryRepository categories;
    public CategoryService(CategoryRepository categories) {
        this.categories = categories;
    }
    @Transactional(readOnly = true)
    public List<Category> findAll() {
        return categories.findAll(Sort.by("id"));
    }
}
