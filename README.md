# Proyecto Final

Backend de una aplicación de e-commerce desarrollado con **Node.js**, **Express**, **MongoDB Atlas** y **Handlebars**.
Este proyecto permite gestionar **productos y carritos de compra**, incluyendo filtrado, paginación, ordenamiento y operaciones completas sobre el carrito.

# Tecnologías utilizadas

* **Node.js**
* **Express**
* **MongoDB Atlas**
* **Mongoose**
* **Handlebars**
* **Socket.io**
* **Postman**

---

# Funcionalidades principales

## Productos

* Crear productos
* Obtener todos los productos
* Paginación
* Filtro por categoría o disponibilidad
* Ordenamiento por precio
* Actualizar productos
* Eliminar productos

Endpoint principal:

```
GET /api/products
```

Ejemplo con parámetros:

```
/api/products?limit=5&page=1&sort=asc&query=electronics
```

## Carrito de compras

Funcionalidades:

* Crear carrito
* Agregar productos
* Actualizar cantidad de productos
* Eliminar productos
* Vaciar carrito
* Obtener carrito con productos completos usando **populate**

Endpoints principales:

```
POST   /api/carts
GET    /api/carts/:cid
POST   /api/carts/:cid/products/:pid
PUT    /api/carts/:cid
PUT    /api/carts/:cid/products/:pid
DELETE /api/carts/:cid/products/:pid
DELETE /api/carts/:cid
```

# Vistas

El proyecto incluye vistas dinámicas utilizando **Handlebars**.

### Catálogo de productos

```
/products
```

Permite:

* ver productos
* agregar productos al carrito
* navegar entre páginas

---

### Detalle de producto

```
/products/:pid
```

Muestra:

* información completa del producto
* opción para agregar al carrito

---

### Carrito

```
/carts/:cid
```

Permite:

* visualizar productos del carrito
* eliminar productos
* vaciar carrito

---

# Pruebas de API

Las pruebas de la API se realizaron con **Postman**.

La colección de Postman se encuentra en el repositorio:

```
/postman_collection.json
```

---

# Persistencia de datos

La aplicación utiliza **MongoDB Atlas** como base de datos principal mediante **Mongoose**.

Modelos implementados:

### Product

```
title
description
code
price
status
stock
category
thumbnails
```

### Cart

```
products
 ├─ product (ObjectId referencia a Product)
 └─ quantity
```

---

# Autora

**Natalia A. Falcon**

Proyecto desarrollado como **Entrega Final del curso de Backend con Node.js**.

---
