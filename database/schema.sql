-- Create the database for the College Student Management System.
CREATE DATABASE IF NOT EXISTS students_management;

-- Select the database that will contain the student records.
USE students_management;

-- Create the students table and its required fields.
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(30) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(15),
    gender VARCHAR(20),
    department VARCHAR(100),
    `year` INT,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add fictional sample students for development and demonstration.
INSERT INTO students
    (student_id, full_name, email, phone, gender, department, `year`, address)
VALUES
    ('STU-2026-001', 'Aarav Mehta', 'aarav.mehta@example.com', '555-0101', 'Male', 'Computer Science', 1, '14 Cedar Lane, Riverton'),
    ('STU-2026-002', 'Maya Iyer', 'maya.iyer@example.com', '555-0102', 'Female', 'Biology', 2, '82 Maple Street, Lakeview'),
    ('STU-2026-003', 'Jordan Lee', 'jordan.lee@example.com', '555-0103', 'Non-binary', 'Mathematics', 3, '7 Willow Court, Fairhaven');
