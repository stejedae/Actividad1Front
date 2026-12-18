# Guion de la vídeo-memoria (máximo 20 minutos)

Es un guion de apoyo, no un texto para leer. Cuenta cada punto con tus palabras y tu voz: la vídeo-memoria no puede estar narrada ni generada por IA, y una entrega así se suspende sin revisarla. Si el grupo se reparte la grabación, que cada persona hable de lo que ha hecho.

Duración prevista: unos 18 minutos, para tener margen.

| Bloque | Minutos |
|---|---|
| 1. Introducción | 1 |
| 2. Componentes y enrutador | 4 |
| 3. Hooks | 4 |
| 4. Vistas en local y estilos | 6 |
| 5. Uso de IA | 2 |
| 6. Despliegue en Vercel | 1 |

## Antes de grabar
- Terminal abierta en la carpeta del proyecto, editor con `src/` desplegado y el navegador en `http://localhost:5173`.
- Servidor parado (lo arrancas en directo en el bloque 4) y `node_modules` instalado para que `npm run dev` arranque rápido.
- Navegador en una ventana limpia, sin sesión iniciada y con el carrito vacío.
- Credenciales de prueba a mano: `lector` / `123456`.
- Teams o la herramienta que uses, grabando pantalla y micrófono. Prueba el audio antes.

## 1. Introducción (1 min)
**En pantalla:** la landing de la aplicación o el README.

**Qué contar:**
- Quiénes sois (grupo 29) y de qué asignatura es la actividad.
- Qué se ha construido: el front-end de Relatos de Papel, la librería del proyecto transversal. Es una SPA hecha con React y Vite, y por ahora los datos salen de archivos locales porque el back-end llegará en las siguientes actividades.
- Qué va a ver quien mire el vídeo: componentes, hooks, vistas funcionando en local, uso de IA y despliegue.

## 2. Componentes de React y enrutador (4 min)
**En pantalla:** la carpeta `src/components` en el editor y después `App.jsx`.

**Qué contar:**
- La organización: una carpeta por componente, con su `.jsx` y su `.css`. Así cada componente lleva sus estilos y es fácil encontrarlo. Es la misma estructura que usó el profesor en clase (`components`, `context`, `hooks` y `utils`).
- Recorre los 16 componentes con una frase para cada uno:
  - **App:** reúne los contextos y define las rutas.
  - **Menu:** barra superior con la navegación, el botón del carrito con su contador y el acceso o cierre de sesión.
  - **MainContent:** es el layout. Pinta la parte de la página que cambia con `<Outlet/>`.
  - **Footer:** pie de página fijo.
  - **Landing:** vista de acceso con la presentación de la librería.
  - **Login:** formulario de inicio de sesión con validación de campos vacíos.
  - **Home:** página principal con la búsqueda, los filtros por género y la rejilla de libros.
  - **SearchBar:** la caja de búsqueda, un componente pequeño que recibe el valor y la función por props.
  - **BookCard:** tarjeta de cada libro. Solo enlaza a su ficha, no tiene botón de carrito.
  - **BookDetail:** ficha del libro y único lugar donde se añade al carrito.
  - **Cart:** panel lateral con los libros, el total y el botón para ir al checkout.
  - **Checkout:** resumen del pedido y pago. Es una vista protegida.
  - **Profile:** datos del usuario y sus últimos cinco pedidos. También protegida.
  - **OrderItem:** cada pedido de la lista del perfil.
  - **PrivateRoute:** componente que decide si se puede entrar a una ruta protegida.
  - **NotFound:** la página 404 para cualquier ruta que no exista.
- Idea que conviene remarcar: reutilización. `BookCard` se repite 500 veces con distintos datos, y `OrderItem` se repite por cada pedido.
- El enrutador: React Router (`react-router-dom` 7, con una API compatible con la versión 6 del enunciado). Enseña el `BrowserRouter`, las `Routes` y las seis rutas:
  - `/` landing, `/login`, `/home`, `/books/:bookId`, `/checkout` y `/profile`.
  - Explica el parámetro `:bookId` y cómo `BookDetail` lo lee con `useParams`.
  - Explica `PrivateRoute`: si no hay usuario, redirige a `/login` y guarda en `state.from` la ruta que se quería abrir. Por eso, tras iniciar sesión, vuelve al checkout y no al perfil.

## 3. Hooks (4 min)
**En pantalla:** abre cada archivo mientras lo explicas.

**Hooks de React que usa el proyecto:**
- `useState`: formulario del login, búsqueda y género en `Home`, y el estado de `AuthProvider` y `CartProvider`.
- `useEffect`: en `useBooks` y `useBook`, para cargar los datos al montar el componente o al cambiar el id. Menciona que devuelven una función de limpieza para cancelar el temporizador.
- `useContext`: en Menu, Cart, BookDetail, Checkout, Profile, PrivateRoute y Login. Explica por qué: el usuario y el carrito se necesitan en muchos componentes distintos y así no hay que pasarlos por props a través de todo el árbol (el problema del *prop drilling* que se vio en clase).
- `useMemo`: en `Home`, para recalcular la lista filtrada solo cuando cambian la búsqueda, el género o los libros.

**Contextos:**
- `AuthContext` guarda el usuario. `CartContext` guarda los libros del carrito y ofrece `addToCart`, `removeFromCart`, `clearCart`, el total y si el panel está abierto.
- Detalle que se puede comentar: el carrito no deja superar el stock disponible de cada libro.

**Custom hooks (parte importante de la nota, dedícale tiempo):**
- `useLogin`: reúne el login y el logout, y gestiona la carga y los errores. Sin él, toda esa lógica estaría dentro del componente `Login` y habría que repetirla en el `Menu` para cerrar sesión. Aporta reutilización y componentes más limpios.
- `useBooks` y `useBook`: cargan el catálogo y el detalle de un libro, y devuelven `loading` y `error`. Cuando exista el back-end solo habrá que cambiar el interior del hook y los componentes seguirán igual.
- `useOrders`: devuelve los últimos pedidos del usuario con los libros ya resueltos y el total calculado.
- Una frase de cierre: la idea de un custom hook es sacar la lógica con estado fuera del componente para reutilizarla y probarla mejor.

## 4. Vistas en local y estilos CSS (6 min)
**En pantalla:** terminal y navegador.

**Arranque en local (30 s):**
- `npm install` si hiciera falta y `npm run dev`. Abre `http://localhost:5173`.

**Recorrido completo, en este orden, con una frase de estilos por vista:**
1. **Landing:** composición a dos columnas con CSS Grid, que pasa a una sola en móvil con una media query. Comenta la paleta (papel crema y burdeos) definida como variables CSS en `index.css`.
2. **Catálogo (`/home`):** rejilla con `repeat(auto-fill, minmax(200px, 1fr))`, que reparte las tarjetas según el ancho sin media queries. Tarjeta con efecto al pasar el ratón (`transform` y `box-shadow`). Prueba la búsqueda escribiendo un título y los filtros por género. Aclara que se busca solo por título, como pide el enunciado. Menciona que hay 500 libros, con precios en pesos colombianos y portadas de una base de 10 imágenes.
3. **Ficha del libro:** abre uno. Muestra la portada, los datos y el botón de añadir. Prueba un libro agotado para enseñar que el botón se desactiva.
4. **Carrito:** panel lateral con `position: fixed` y `transform: translateX`, de modo que se desliza con una transición. Añade dos libros, enseña el contador del menú y quita uno.
5. **Checkout sin sesión:** pulsa el botón y enseña que redirige a `/login`. Este es el momento de explicar la ruta protegida.
6. **Login:** primero un error (credenciales incorrectas o campos vacíos) para enseñar la validación, y después las credenciales correctas. Tras entrar vuelve al checkout.
7. **Checkout:** resumen del pedido con la tabla. Pulsa pagar y enseña el orden: aparece la alerta, se vacía el carrito y vuelve al catálogo.
8. **Perfil:** datos del usuario y los cinco últimos pedidos. Con `lector` hay seis pedidos y solo se ven cinco, que es lo que pide el enunciado.
9. **Cierre de sesión y 404:** cierra sesión y escribe una ruta que no existe para enseñar `NotFound`.

**Estilos destacables para mencionar (no hace falta repasar todo el CSS):**
- Variables CSS para colores y tipografías.
- Grid del catálogo con `auto-fill`.
- Panel del carrito con `fixed` y `transform`.
- Diseño adaptable con media queries (menú, landing y ficha).
- Estados visuales: botón desactivado, filtro activo, errores del formulario.

## 5. Uso de inteligencia artificial (2 min)
**En pantalla:** `docs/uso-ia.md` y, si puedes, una captura de un prompt real.

**Qué contar** (la información está en `docs/uso-ia.md`; ajusta las cifras a vuestra experiencia real):
- Qué herramienta se usó y para qué tareas: el estilizado (todo el CSS) y la generación de datos de prueba (el catálogo de 500 libros, los usuarios y los pedidos). Se usó también para ayudar con la estructura de componentes.
- Enseña al menos dos prompts con su resultado: uno de estilos y uno de datos.
- Un caso en que la IA falló y cómo se detectó. Por ejemplo, el cierre de sesión, que mandaba a `/login` en vez de a la página de inicio y se descubrió probando a mano, o los avisos de ESLint en los hooks.
- Las cuatro cifras que pide el enunciado:
  - porcentaje de respuestas correctas o parcialmente correctas,
  - porcentaje de respuestas incorrectas,
  - líneas de código generadas con IA (unas 930 entre JSX, JS y CSS, más los datos de prueba),
  - tiempo ahorrado estimado.

## 6. Despliegue en Vercel (1 min)
**En pantalla:** el navegador con la URL pública, `https://actividad1-front.vercel.app/`.

**Qué contar:**
- Que el proyecto está desplegado en Vercel desde el repositorio de GitHub, con despliegue continuo.
- Enseña que funciona: navega por varias vistas y **recarga la página en `/home` o en una ficha**. Funciona gracias al archivo `vercel.json`, que redirige todas las rutas a `index.html` para que React Router resuelva la ruta en el navegador.
- Recuerda que la URL también va en `url.txt`.

## Cierre (unos segundos)
Resume en una frase lo conseguido y menciona que el siguiente paso es conectar este front con el back-end de microservicios.

## Después de grabar
- Comprueba que el vídeo dura 20 minutos o menos y que el audio se oye bien en todo el vídeo.
- Sube el MP4 al OneDrive de la cuenta institucional (@comunidadunir) y compártelo con acceso público.
- Abre el enlace en una ventana de incógnito para confirmar que se ve sin iniciar sesión.
- Pega el enlace donde indique el aula virtual. No sirve Google Drive, YouTube ni MEGA.
- El resto de la entrega (`url.txt` y el proyecto sin `node_modules`) va en el `.7z`, que debe pesar menos de 50 MB.
