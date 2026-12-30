package fr.dauphine.miage.blog.dto;
import jakarta.validation.constraints.*;
public record CreatePostRequest(
        @NotNull(message = "Identifiant obligatoire.")
        @Positive(message = "Identifiant positif requis.")
        Integer id,
        @NotBlank(message = "Le titre est obligatoire.")
        @Size(max = 500, message = "Titre : 500 caractères maximum.")
        String title,
        @NotBlank(message = "Le contenu est obligatoire.")
        String content,
        @NotNull(message = "Catégorie obligatoire.")
        @Positive(message = "Identifiant de catégorie positif requis.")
        Integer categoryId
) {}