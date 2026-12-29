package fr.dauphine.miage.blog.dto;
public record CreatePostRequest(
        Integer id,
        String title,
        String content,
        Integer categoryId
) {}