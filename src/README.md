# Prueba Técnica: Gestión de Anexos Contables (CRUD)

Este repositorio contiene la solución a la prueba técnica para implementar un CRUD (Crear, Leer, Actualizar, Eliminar) completo para la gestión de Anexos Contables.

La aplicación frontend está construida con **Vue 3** y tipada con **TypeScript**, utilizando **Vite** como *bundler* y entorno de desarrollo. Toda la lógica de persistencia de datos (la capa de servicios) ha sido **mockeada** para simular las llamadas a una API backend, cumpliendo con los requisitos del ejercicio.



## Tecnologías Utilizadas

* **Build Tool:** **Vite**
* **Framework:** Vue 3 (Composition API)
* **Lenguaje:** TypeScript 4+
* **Estilos:** Tailwind CSS (Asumido por la estructura del código)
* **Control de Estado:** Vue Reactivity (`ref`, `reactive`)
* **Servicios:** Capa de servicios simulada (`src/mocks/annexesMocks.ts`)


## Estructura del Proyecto

Los componentes clave que implementan la lógica de la prueba son:

1.  **`src/components/AnexoModal.vue`**: Contiene la lógica del formulario y la tabla de líneas del anexo, gestionando la creación y edición.
2.  **`src/services/anexosService.ts`**: Define la capa de servicios, donde se simulan las llamadas a la API mediante las funciones de `mocking`.
3.  **`src/mocks/annexesMocks.ts`**: Contiene los datos simulados y la lógica de las funciones `mock` (simulación de tiempo de respuesta, creación, edición, y la obtención detallada de las líneas del anexo).


## Cómo Ejecutar el Proyecto

Sigue estos pasos en tu terminal para poner en marcha la aplicación.

### Prerrequisitos

Asegúrate de tener instalado **Node.js** (versión 16+) y **npm** o **Yarn** / **pnpm**.

### Pasos

1.  **Clonar el Repositorio** (o descargar el ZIP):

    ```bash
    git clone [ENLACE DE TU REPOSITORIO]
    cd nombre-del-proyecto
    ```

2.  **Instalar Dependencias:**

    ```bash
    npm install
    # o si usas yarn: yarn install
    ```

3.  **Ejecutar la Aplicación (Usando el comando estándar de Vite):**

    ```bash
    npm run dev
    # o si usas yarn: yarn dev
    ```

El proyecto se iniciará en modo desarrollo, generalmente en `http://localhost:5173`. Todos los datos mostrados serán los provistos por la capa de mocking.


**¡Gracias por revisar mi solución!**