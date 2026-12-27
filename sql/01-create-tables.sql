CREATE TABLE category (
id INTEGER PRIMARY KEY,
name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE post (
    id INTEGER PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    content TEXT NOT NULL,
    created_date TIMESTAMPTZ NOT NULL
        DEFAULT CURRENT_TIMESTAMP,
    category_id INTEGER NOT NULL,
    CONSTRAINT fk_post_category
        FOREIGN KEY (category_id)
        REFERENCES category(id));