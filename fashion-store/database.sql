CREATE DATABASE fashionstore;
USE fashionstore;

CREATE TABLE users(
 id INT AUTO_INCREMENT PRIMARY KEY,
 email VARCHAR(100),
 password VARCHAR(100)
);

CREATE TABLE products(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 price INT
);

INSERT INTO products(name,price) VALUES
('T-Shirt',799),
('Jeans',1499),
('Shirt',999),
('Shoes',2499),
('Watch',1999),
('Jacket',2999),
('Handbag',1799),
('Sunglasses',899);