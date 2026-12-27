INSERT INTO category (id, name)
VALUES (1, 'Java'), (2, 'Math');
INSERT INTO post (id, title, content, category_id)
VALUES
(1, 'Programmation Java', 'Variables et conditions.', 1),
(2, 'Algèbre linéaire', 'Matrices et systèmes linéaires.', 2),
(3, 'Java orienté objet', 'Classes et objets.', 1);