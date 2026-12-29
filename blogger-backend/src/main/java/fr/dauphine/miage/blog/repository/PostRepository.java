package fr.dauphine.miage.blog.repository;
import fr.dauphine.miage.blog.model.Post;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface PostRepository
        extends JpaRepository<Post, Integer> {
    List<Post> findAllByOrderByIdAsc();
}
