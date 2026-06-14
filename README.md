# Registro Civil de Mascotas

## Objetivo
Aplicación Full Stack para el Registro Civil de Mascotas del Ministerio de las Mascotas (Gobierno de Chile).  
Permite registrar, consultar y eliminar mascotas asociadas al RUT de su dueño mediante una API REST y un frontend interactivo.

## Funcionalidades
- **GET /mascotas**: Lista todas las mascotas registradas.
- **GET /mascotas/nombre/:nombre**: Busca mascota por nombre exacto.
- **GET /mascotas/rut/:rut**: Busca todas las mascotas de un dueño por RUT.
- **POST /mascotas**: Registra una nueva mascota (nombre y RUT).
- **DELETE /mascotas/nombre/:nombre**: Elimina una mascota por nombre exacto.
- **DELETE /mascotas/rut/:rut**: Elimina todas las mascotas asociadas a un RUT.
- Frontend con **Axios** y manejo de errores.

## Tecnologías
- Node.js + Express
- Axios (CDN)
- JSON como almacenamiento
- HTML, CSS, JavaScript vanilla

## Autor
**Paulo**  
GitHub: [PAULOBRADPIT](https://github.com/PAULOBRADPIT)

## Repositorio
[https://github.com/PAULOBRADPIT/registro-mascotas](https://github.com/PAULOBRADPIT/registro-mascotas)