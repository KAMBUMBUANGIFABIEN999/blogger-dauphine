package fr.dauphine.miage.blog.model;
import jakarta.persistence.*;
@Entity
@Table(name = "category")
public class Category {
    @Id
    private Integer id;
    @Column(nullable = false, unique = true, length = 100)
    private String name;
    protected Category() {}
    public Integer getId() { return id; }
    public String getName() { return name; }
}
