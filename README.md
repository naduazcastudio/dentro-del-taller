# Dentro del taller

Plataforma web de comercio y formación en línea para **Naduazca Studio**, un estudio creativo del Pirineo. Permite consultar y adquirir talleres en línea, talleres presenciales, láminas y servicios de diseño de marca y desarrollo web, y ofrece un panel de administración para gestionar el catálogo.

Trabajo Final del Máster universitario en Desarrollo de Sitios y Aplicaciones Web (UOC).
**Autora:** Nadia Diaz Cano · **Tutor:** Jordi Ustrell Garrigos

---

## Tecnologías

| Parte | Tecnologías |
|---|---|
| Frontend | Angular 22, TypeScript, SCSS (BEM) |
| Backend | Laravel, PHP 8.3, Laravel Sanctum (autenticación por token) |
| Base de datos | MySQL (motor InnoDB) |
| Diseño | Figma ([prototipos](https://www.figma.com/design/0NbdDC3c4tPOFGcvpSinof/WIREFRAMES)) |

## Estructura del repositorio

```
dentro-del-taller/
├── frontend/   Aplicación Angular
└── backend/    API REST en Laravel
```

Cada carpeta principal incluye su propio README con más detalle.

---

## Instalación en local

### Requisitos

- PHP 8.3 o superior y [Composer](https://getcomposer.org/)
- MySQL (en desarrollo se ha usado WampServer 3.4.0, MySQL en el puerto 3306)
- Node.js y npm, con una versión compatible con Angular 22
- Angular CLI: `npm install -g @angular/cli`

### 1. Backend (API)

1. Crear una base de datos vacía llamada `dentro_del_taller`.
2. Instalar y configurar:

```bash
cd backend
composer install
cp .env.example .env          # en Windows: copy .env.example .env
php artisan key:generate
```

3. Revisar en el archivo `.env` los datos de conexión:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=dentro_del_taller
DB_USERNAME=root
DB_PASSWORD=
APP_URL=http://127.0.0.1:8000
```

4. Crear las tablas con los datos de ejemplo, publicar la carpeta de imágenes y arrancar el servidor:

```bash
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

La API queda disponible en `http://127.0.0.1:8000/api`.

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
ng serve
```

La aplicación queda disponible en `http://localhost:4200`.

---

## Cuentas de prueba

Las crea automáticamente el comando `php artisan migrate --seed`.

| Rol | Correo | Contraseña |
|---|---|---|
| Administración | admin@dentrodeltaller.test | password |
| Cliente | cliente@dentrodeltaller.test | password |

> Estas cuentas son **solo para el entorno local**. En producción, la cuenta de administración se creará con una contraseña segura guardada fuera del código.

Para volver a dejar la base de datos local en su estado inicial: `php artisan migrate:fresh --seed` (borra todos los datos. nunca se usa en producción).

---

## Pruebas automáticas

```bash
# Frontend
cd frontend
ng test

# Backend
cd backend
php artisan test
```

---

## Estado del proyecto

**Implementado**

- Catálogo público con filtro por categorías y temáticas, y buscador
- Ficha de producto para los cuatro tipos (talleres en línea, talleres presenciales, láminas y servicios)
- Registro, inicio y cierre de sesión con roles de cliente y administración
- Panel de administración: avisos de existencias y plazas, listados por tipo, creación y edición de productos, publicación y gestión de imágenes
- Diseño adaptable (móvil, tableta y escritorio) y medidas de accesibilidad (WCAG 2.2 AA)

**Pendiente (siguientes entregas)**

- Carrito, pedidos y reservas
- Biblioteca personal con los talleres adquiridos
- Reseñas con moderación
- Gestión de los datos personales y borrado de la cuenta
- Despliegue en producción
- Revisión final de accesibilidad con lector de pantalla (NVDA)
