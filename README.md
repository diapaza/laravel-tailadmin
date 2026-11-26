# Laravel TailAdmin

Aplicación SPA construida con **Laravel 12**, **Vue 3**, **TypeScript**, **Vite** y **Tailwind CSS v4**, basada en el diseño de TailAdmin.

## Stack tecnológico

- **Backend:** PHP `^8.2`, Laravel `^12.0`
- **Frontend:** Vue `^3.5`, Vue Router `^5.1`, Pinia `^3.0`, TypeScript `^6.0`
- **Estilos y build:** Tailwind CSS `^4.3`, Vite `^7.0`
- **Base de datos por defecto:** SQLite

## Requisitos previos

Asegúrate de tener instalados los siguientes programas antes de comenzar:

- [Git](https://git-scm.com/)
- [PHP >= 8.2](https://www.php.net/) (con extensiones comunes de Laravel y `pdo_sqlite`)
- [Composer](https://getcomposer.org/)
- [Node.js >= 20](https://nodejs.org/) y **npm**

## Descarga e instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/diapaza/laravel-tailadmin.git
cd laravel-tailadmin
```

### 2. Instalar y configurar el proyecto

Puedes elegir entre la **instalación rápida** o la **instalación paso a paso**.

#### Opción A: Instalación rápida (recomendada)

El proyecto incluye un script de Composer que instala dependencias de PHP y Node, crea el archivo `.env`, genera la `APP_KEY`, ejecuta las migraciones y compila los assets:

```bash
composer setup
```

#### Opción B: Instalación manual paso a paso

1. Instalar dependencias de PHP:

   ```bash
   composer install
   ```

2. Instalar dependencias de Node.js:

   ```bash
   npm install
   ```

3. Crear el archivo de entorno `.env` a partir de `.env.example`:

   - **Linux / macOS / Git Bash:**
     ```bash
     cp .env.example .env
     ```
   - **Windows (PowerShell):**
     ```powershell
     Copy-Item .env.example .env
     ```

4. Generar la clave de la aplicación:

   ```bash
   php artisan key:generate
   ```

5. Crear la base de datos SQLite (si no existe) y ejecutar las migraciones:

   - **Linux / macOS / Git Bash:**
     ```bash
     touch database/database.sqlite
     ```
   - **Windows (PowerShell):**
     ```powershell
     New-Item -ItemType File -Path database/database.sqlite -Force
     ```

   Luego ejecuta:

   ```bash
   php artisan migrate
   ```

> **Nota:** Si prefieres usar MySQL o PostgreSQL, edita las variables `DB_*` en tu archivo `.env` antes de correr `php artisan migrate`.

## Levantar el entorno de desarrollo

### Opción A: Un solo comando (Laravel + Vite + Queue + Logs)

```bash
composer dev
```

Este comando ejecuta de forma concurrente:

- `php artisan serve` (servidor Laravel)
- `npm run dev` (servidor de desarrollo de Vite con HMR)
- `php artisan queue:listen` (colas)
- `php artisan pail` (visor de logs)

### Opción B: En terminales separadas

Si prefieres controlar cada servicio por separado, abre dos terminales en la raíz del proyecto:

**Terminal 1 — Servidor Laravel:**

```bash
php artisan serve
```

**Terminal 2 — Servidor frontend (Vite / npm):**

```bash
npm run dev
```

Una vez levantados ambos servidores, abre la aplicación en tu navegador en:

```text
http://127.0.0.1:8000
```

## Compilar para producción

Para generar los assets optimizados en `public/build`:

```bash
npm run build
```

## Otros comandos útiles

| Acción                        | Comando             |
| ----------------------------- | ------------------- |
| Ejecutar pruebas (PHPUnit)    | `composer test`     |
| Formatear código PHP (Pint)   | `./vendor/bin/pint` |
| Verificar linter (ESLint)     | `npm run lint`      |
| Corregir errores de linter    | `npm run lint:fix`  |
| Formatear frontend (Prettier) | `npm run format`    |
| Verificar tipos TypeScript    | `npm run typecheck` |

## Licencia

Este proyecto está bajo la licencia [MIT](https://opensource.org/licenses/MIT).
