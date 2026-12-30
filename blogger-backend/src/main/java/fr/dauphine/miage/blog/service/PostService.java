package fr.dauphine.miage.blog.service;
import fr.dauphine.miage.blog.dto.UpdatePostRequest;
import fr.dauphine.miage.blog.dto.CreatePostRequest;
import fr.dauphine.miage.blog.model.Post;
import fr.dauphine.miage.blog.repository.*;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
@Service
public class PostService {
    private final PostRepository posts;
    private final CategoryRepository categories;
    public PostService(PostRepository posts,
                       CategoryRepository categories) {
        this.posts = posts;
        this.categories = categories;
    }
    @Transactional(readOnly = true)
    public List<Post> findAll() {
        return posts.findAllByOrderByIdAsc();
    }
    @Transactional(readOnly = true)
    public Post findOne(Integer id) {
        return posts.findById(id).orElseThrow(
                () -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Article introuvable"
                )
        );
    }
    @Transactional
    public Post create(CreatePostRequest request) {
        if (request.id() == null
                || request.categoryId() == null
                || request.title() == null
                || request.title().isBlank()
                || request.content() == null
                || request.content().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Informations obligatoires manquantes");
        }
        if (posts.existsById(request.id())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Identifiant déjà utilisé");
        }
        var category = categories.findById(request.categoryId())
                .orElseThrow(
                        () -> new ResponseStatusException(
                                HttpStatus.BAD_REQUEST,
                                "Catégorie inexistante"
                        )
                );
        Post post = new Post(
                request.id(), request.title(),
                request.content(), category
        );
        return posts.save(post);
    }
    @Transactional
    public Post update(Integer id, UpdatePostRequest request) {
        Post post = findOne(id);
        var category = categories.findById(request.categoryId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Catégorie inexistante"));
        post.update(request.title(), request.content(), category);
        return posts.save(post);
    }
    @Transactional
    public void delete(Integer id) {
        Post post = findOne(id);
        posts.delete(post);
    }
}

