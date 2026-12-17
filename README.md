# MangaSimple

Aplicación Vue 3 para buscar mangas en Kitsu, estructurada con vistas, componentes,
Pinia y Vue Router.

## Conceptos incluidos

1. Vue Router permite navegar entre las pantallas de inicio, búsqueda y favoritos.
2. El componente `cmpFiltre` contiene el formulario y vincula el campo con `v-model`.
3. Los eventos `@submit`, `@click` y `emit` ejecutan las funciones de búsqueda y favoritos.
4. El servicio `communicationManager` usa `fetch`, `async/await` y parámetros URL.
5. Pinia controla el estado de carga y la aplicación muestra `public/loading.gif`.
6. Los resultados finales se pueden mostrar u ocultar desde un botón.

## Ejecutar

```sh
npm install
npm run dev
```

La búsqueda usa `fetch` y el endpoint de mangas de Kitsu:
`https://kitsu.io/api/edge/manga`.
