-- EPMS database init
-- Run this in MySQL (adjust root credentials outside)

CREATE DATABASE IF NOT EXISTS epms;
USE epms;

-- Employee table
CREATE TABLE IF NOT EXISTS department (
  DepartementCode VARCHAR(10) PRIMARY KEY,
  DepartementName VARCHAR(100) NOT NULL,
  GrossSalary DECIMAL(12,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS employee (
  employeeNumber VARCHAR(20) PRIMARY KEY,
  FirstName VARCHAR(50) NOT NULL,
  LastName VARCHAR(50) NOT NULL,
  Position VARCHAR(100),
  Address VARCHAR(200),
  Telephone VARCHAR(30),
  Gender VARCHAR(20),
  hiredDate DATE,
  departmentCode VARCHAR(10) NOT NULL,
  CONSTRAINT fk_employee_department
    FOREIGN KEY (departmentCode) REFERENCES department(DepartementCode)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS salary (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employeeNumber VARCHAR(20) NOT NULL,
  TotalDeduction DECIMAL(12,2) NOT NULL,
  NetSalary DECIMAL(12,2) NOT NULL,
  month VARCHAR(7) NOT NULL,
  CONSTRAINT fk_salary_employee
    FOREIGN KEY (employeeNumber) REFERENCES employee(employeeNumber)
    ON UPDATE CASCADE
    ON DELETE CASCADE
);

-- Session login table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  passwordHash VARCHAR(255) NOT NULL
);

-- Seed departments
INSERT INTO department (DepartementCode, DepartementName, GrossSalary) VALUES
('CW','Carwash',300000),
('ST','Stock',200000),
('MC','Mechanic',450000),
('ADMS','Administration Staff',600000)
ON DUPLICATE KEY UPDATE
  DepartementName=VALUES(DepartementName),
  GrossSalary=VALUES(GrossSalary);

-- Seed user: username=admin, password=admin123
INSERT INTO users (username, passwordHash) VALUES
('admin', '$2b$10$JgbonhK2WCehGoJZMTFnTedZB5oIk95Iuvxdp8UV4ZzbNYwkGIoN2')
ON DUPLICATE KEY UPDATE passwordHash = VALUES(passwordHash);


