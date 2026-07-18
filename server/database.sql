-- Create the recruitment database
CREATE DATABASE IF NOT EXISTS ibr_recruitment;
USE ibr_recruitment;

-- Create recruits table
CREATE TABLE IF NOT EXISTS recruits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  age INT NOT NULL,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_enrolled_at (enrolled_at)
);

-- Optional: Create a stats view
CREATE OR REPLACE VIEW recruitment_stats AS
SELECT 
  COUNT(*) as total_recruits,
  AVG(age) as average_age,
  MIN(enrolled_at) as first_enrollment,
  MAX(enrolled_at) as latest_enrollment
FROM recruits;
