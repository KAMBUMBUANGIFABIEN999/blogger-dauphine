package fr.dauphine.miage.blog.web;
import java.util.Map;
import org.springframework.web.bind.annotation.*;
@RestController
public class PingController {
    @GetMapping("/api/ping")
    public Map<String, String> ping() {
        return Map.of(
                "message", "Backend Dauphine opérationnel"
        );
    }
}
