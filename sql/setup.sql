-- Выполняй в новой отдельной учебной базе.
CREATE DATABASE IF NOT EXISTS exam_auto_cars
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE exam_auto_cars;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  login VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  phone_number VARCHAR(15) NOT NULL,
  email VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  class VARCHAR(150) NOT NULL,
  body VARCHAR(150) NOT NULL,
  start_date VARCHAR(10) NOT NULL,
  start_time VARCHAR(5) NOT NULL,
  delivery_method VARCHAR(150) NOT NULL,
  payment_method VARCHAR(150) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);