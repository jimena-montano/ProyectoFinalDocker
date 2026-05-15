CREATE DATABASE IF NOT EXISTS cv_db;
USE cv_db;

CREATE TABLE IF NOT EXISTS datos_personales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    ciudad VARCHAR(100),
    foto VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS formacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200),
    institucion VARCHAR(200),
    anio INT
);

INSERT INTO datos_personales (nombre, apellido, ciudad, foto) 
VALUES ('Jimena', 'Montano Claros', 'Cochabamba', '/assets/CVimage.png');

INSERT INTO formacion (titulo, institucion, anio) 
VALUES ('Licenciatura en Ingenieria de Sistemas', 'UMSS', 2010),
       ('Quality Assurance Engineer Intern', 'Jalasoft', 2012),
       ('Quality Assurance Engineer', 'Jalasoft', 2013),
       ('Black Box Testing', 'Jalasoft', 2023);