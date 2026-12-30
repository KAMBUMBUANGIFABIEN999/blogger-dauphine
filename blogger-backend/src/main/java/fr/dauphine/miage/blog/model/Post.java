package fr.dauphine.miage.blog.model;
import jakarta.persistence.*;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
@Entity
@Table(name = "post")
public class Post {
    @Id
    private Integer id;
    @Column(nullable = false, length = 500)
    private String title;
    @Column(nullable = false, columnDefinition = "text")
    private String content;
    @Column(name = "created_date", nullable = false)
    private OffsetDateTime createdDate;
    @ManyToOne(optional = false)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;
    protected Post() {}
    public Post(Integer id, String title, String content, Category category) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.category = category;
    }
    @PrePersist
    void prepareDate() {
        if (createdDate == null) {
            createdDate = OffsetDateTime.now(ZoneOffset.UTC);
        }
    }
    public Integer getId() { return id; }
    public String getTitle() { return title; }
    public String getContent() { return content; }
    public OffsetDateTime getCreatedDate() {
        return createdDate;
    }
    public Category getCategory() { return category; }

    public void update(String title, String content, Category category) {
        this.title = title;
        this.content = content;
        this.category = category;
    }
}

