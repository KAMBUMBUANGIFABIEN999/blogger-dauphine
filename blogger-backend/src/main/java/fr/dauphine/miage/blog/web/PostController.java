package fr.dauphine.miage.blog.web;
import fr.dauphine.miage.blog.dto.CreatePostRequest;
import fr.dauphine.miage.blog.model.Post;
import fr.dauphine.miage.blog.service.PostService;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/posts")
public class PostController {
    private final PostService service;
    public PostController(PostService service) {
        this.service = service;
    }
    @GetMapping
    public List<Post> findAll() {
        return service.findAll();
    }
    @GetMapping("/{id}")
    public Post findOne(@PathVariable Integer id) {
        return service.findOne(id);
    }
    @PostMapping
    public ResponseEntity<Post> create(
            @RequestBody CreatePostRequest request) {
        Post created = service.create(request);
        return ResponseEntity
                .created(URI.create(
                        "/api/posts/" + created.getId()
                ))
                .body(created);}
}

