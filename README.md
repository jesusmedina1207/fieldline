# Tienda Fieldline – Guía rápida

## Archivos (todos van en la misma carpeta)
- `index.html` → la tienda que ve el cliente
- `admin.html` → tu panel para editar (sin login)
- `store.js` → código compartido
- `datos.json` → **el contenido de la tienda** (productos, slides, ajustes)
- `essential.jpeg` → foto de ejemplo usada en el Hoodie Oversize

## Novedades
- **Colores por modelo**: cada producto es un modelo con varios colores (cada uno con su foto). En el admin: *Productos → Colores del modelo → + Agregar otro color*.
  - Zapatos: el cliente elige el color con circulitos.
  - Playeras, sudaderas y joyería: flechas ‹ › para cambiar de color.
- **Ampliar foto**: al tocar o dar clic en la imagen se abre en grande (clic/toque otra vez = acercar, flechas o deslizar = cambiar color, Esc o ✕ = cerrar).
- **Logo FL en 3D** girando sobre su eje (se detiene si el dispositivo tiene "reducir movimiento" activado).
- **Joyería**: nueva categoría (para Van Cleef). El producto "Van Cleef Alhambra" es solo un ejemplo: edítalo o bórralo.
- **Filtro Hombre / Mujer**: cada producto tiene género (Hombre, Mujer o Unisex; Unisex aparece en ambos filtros).
- El mensaje de WhatsApp ahora incluye el color elegido.

## Cómo editar y publicar
1. Abre `admin.html` en tu computadora (doble clic).
2. Edita slides, productos y ajustes. Pon tu número de WhatsApp en **Ajustes**.
   - Para varias fotos a la vez usa **Productos → Subir muchas fotos de golpe**.
3. Pulsa **⬇ Descargar datos.json** (botón de arriba).
4. Sube ese archivo a GitHub y reemplaza el anterior.
5. En 1 a 2 minutos la tienda muestra los cambios.

Para ver cómo queda antes de publicar, abre `index.html` en tu computadora: mostrará tu borrador.

## Subirlo a GitHub Pages (primera vez)
1. Crea una cuenta en github.com y un repositorio nuevo, público (por ejemplo `tienda`).
2. Pulsa **Add file → Upload files** y arrastra todos los archivos.
3. Ve a **Settings → Pages**. En "Branch" elige `main` y la carpeta `/ (root)`, y guarda.
4. Tu tienda quedará en `https://TU-USUARIO.github.io/tienda/`.
5. El admin estará en `https://TU-USUARIO.github.io/tienda/admin.html`.
   Si quieres que sea más difícil de encontrar, renombra `admin.html` a algo como `panel-x7k2q.html`.

## Consejos
- Usa pocas fotos y ligeras: se reducen solas, pero mientras más hay, más pesado es `datos.json`.
- Fotos de productos: verticales. Fotos del slider: horizontales.
- Si cambias de computadora, usa **Ajustes → Traer lo publicado** para cargar lo que está en línea.
