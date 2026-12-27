SELECT p.id, p.title, c.name AS category
FROM post AS p
JOIN category AS c ON c.id = p.category_id
ORDER BY p.id;
UPDATE post
SET title = 'Bien débuter avec Java'
WHERE id = 1;
SELECT id, title FROM post WHERE id = 1;