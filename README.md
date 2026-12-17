# MangaSimple

Aplicación Vue 3 para buscar mangas en Kitsu y guardar favoritos. La interfaz mantiene
una pantalla directa de búsqueda y otra pantalla sencilla para los favoritos.

## Conceptos incluidos

- Vue Router navega entre búsqueda (`/` o `/buscar`) y favoritos (`/favoritos`).
- `cmpFiltre` usa Composition API, `ref`, `v-model` y un evento `submit`.
- `paginaBuscar` inicia la búsqueda y controla el estado compartido mediante Pinia.
- `communicationManager` consulta la API con `fetch`, `async/await` y parámetros URL.
- **Punto 5:** `public/loading.gif` se muestra mientras `loading` está activo; un botón permite ocultarlo o volver a mostrarlo durante la búsqueda, y desaparece al finalizar.
- El botón permite mostrar u ocultar los resultados.
- Los botones de las fichas emiten eventos para agregar o quitar favoritos.

## Ejecutar

```sh
npm install
npm run dev
npm run build
```

La búsqueda usa `https://kitsu.io/api/edge/manga`.
