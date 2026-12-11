USE students_management;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(30) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(15),
    gender VARCHAR(20),
    department VARCHAR(100),
    year INT,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO students
(student_id, full_name, email, phone, gender, department, year, address)
VALUES
('STU001', 'Arun Kumar', 'arun@example.com', '9876543210', 'Male', 'CSE', 2, 'Coimbatore'),
('STU002', 'Priya', 'priya@example.com', '9876543211', 'Female', 'AIDS', 2, 'Chennai'),
('STU003', 'Rahul', 'rahul@example.com', '9876543212', 'Male', 'ECE', 3, 'Salem');