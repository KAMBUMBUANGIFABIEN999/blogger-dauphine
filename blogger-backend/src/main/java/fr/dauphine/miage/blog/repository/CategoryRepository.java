package fr.dauphine.miage.blog.repository;
import fr.dauphine.miage.blog.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CategoryRepository
        extends JpaRepository<Category, Integer> {
}
