# Around The U.S. · Proyecto 13

Galería de lugares construida con React, JavaScript y Vite. Este proyecto migra a JSX el perfil, la galería y las ventanas emergentes de Around The U.S. Los estilos se organizan con la metodología BEM.

## Funcionalidad

- Muestra un perfil y dos tarjetas de ejemplo, Yosemite Valley y Lake Louise.
- Permite abrir cada foto en una vista ampliada con el nombre del lugar.
- Incluye ventanas para agregar un lugar, editar el perfil y cambiar el avatar. Estos formularios son de demostración y el guardado queda pendiente.
- Permite confirmar o cancelar la eliminación de una tarjeta. La eliminación dura hasta que recargas la página.

## Ejecutar el proyecto

Necesitas Node.js 20.19.x o posterior dentro de la versión 20, o Node.js 22.12 o posterior, y npm. Desde la raíz del repositorio clonado, ejecuta:

```bash
cd web_project_around_react
npm ci
npm run dev
```

Vite abre la aplicación en el navegador. El puerto configurado es el 3000. Si está ocupado, usa la dirección que Vite imprime en la terminal.

## Verificar el código

Desde la carpeta que contiene `package.json`, ejecuta:

```bash
npm run lint
npm run build
```

La compilación se guarda en `dist/`.
