# Guion de la vídeo-memoria (máx. 20 min, narrada por una persona, no por IA)

Subir a OneDrive corporativo (@comunidadunir), compartir públicamente y comprobar el enlace en ventana de incógnito. El enlace va en el aula virtual; el MP4 pesa más de 50 MB.

## 1. Introducción (1 min)
Proyecto transversal Relatos de Papel, grupo 29, qué se ha construido (SPA en React).

## 2. Componentes y enrutador (4 min) — `src/components/`
Mostrar el árbol y explicar brevemente:
App (providers + rutas) · Menu · Footer · MainContent (layout con `<Outlet/>`) · Landing · Login · Home · SearchBar · BookCard · BookDetail · Cart · Checkout · Profile · OrderItem · PrivateRoute · NotFound (16 componentes).
Enrutador: React Router (`react-router-dom` 7, API compatible con v6). Rutas: `/`, `/login`, `/home`, `/books/:bookId`, `/checkout` y `/profile` (las dos últimas protegidas con `PrivateRoute`, que guarda la ruta pedida en `state.from`).

## 3. Hooks (4 min)
- `useState`: Login (formulario), Home (búsqueda y género), `CartProvider`, `AuthProvider`.
- `useEffect`: `useBooks` y `useBook` (carga simulada con temporizador y limpieza).
- `useContext`: Menu, Cart, BookDetail, Checkout, Profile, PrivateRoute, Login.
- `useMemo`: Home (filtro) y `useOrders`.
- Custom hooks: `useLogin` (login/logout y estado de carga/error), `useBooks`, `useBook`, `useOrders`. Explicar qué valor aporta cada uno (separar la lógica de los componentes y reutilizarla).

## 4. Vistas en local (6 min)
`npm install` y `npm run dev`. Recorrer: landing → catálogo (búsqueda por título, filtros) → ficha (único sitio donde se añade al carrito) → carrito lateral → checkout sin sesión (redirige a login) → login (credenciales `lector` / `123456`) → checkout → pago (alerta, vacía el carrito, vuelve a la principal) → perfil con 5 pedidos.
Por vista, comentar los estilos CSS destacables (variables de color en `index.css`, rejilla `auto-fill` del catálogo, panel de carrito con `position: fixed` y `transform`, diseño adaptable con media queries).

## 5. Uso de IA (3 min)
Seguir `docs/uso-ia.md`: prompts, resultados, % correctas e incorrectas, líneas generadas y tiempo ahorrado.

## 6. Despliegue en Vercel (1 min)
Mostrar la URL pública funcionando, también al recargar `/home` (por el rewrite de `vercel.json`).
