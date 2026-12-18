# Uso de IA en la Actividad 1 (Relatos de Papel · Grupo 29)

Herramienta: Claude (modo agente, modelo Claude Sonnet 5.5) sobre la carpeta del proyecto.
Tareas encargadas a la IA (las que pide el enunciado): **estilizado (CSS)** y **datos de prueba (mocks)**.
Además se usó para montar la estructura de componentes siguiendo el código de apoyo del profesor (`front-end-supplies-06`).

## Prompts principales y resultado
| # | Prompt (resumen) | Resultado | Valoración |
|---|---|---|---|
| 1 | "Planifica la actividad 1 con la estructura de carpetas del código de apoyo del profesor." | Plan con 15+ componentes, 6 rutas, contextos y hooks. | Correcto |
| 2 | "Genera un catálogo de prueba de exactamente 500 libros para Relatos de Papel (título, autor, género, precio en pesos colombianos, stock, ISBN, descripción) y asigna a cada uno una portada al azar entre 10 imágenes." | `src/utils/mockBooks.js` con 500 registros, ids únicos y títulos únicos; 10 portadas SVG propias en `public/covers/`. | Correcto |
| 3 | "Genera usuarios y pedidos de prueba (el perfil muestra los 5 últimos)." | `mockUsers.js`, `mockOrders.js`; un usuario con 6 pedidos para comprobar el límite de 5. | Correcto |
| 4 | "Escribe los contextos de autenticación y carrito." | `AuthProvider`, `CartProvider` (no supera el stock). | Correcto |
| 5 | "Escribe los custom hooks `useLogin`, `useBooks`, `useBook`, `useOrders`." | 4 hooks. `useBook` falló el lint (`setState` síncrono en un efecto) y `useLogin` dejó una variable sin usar. | Parcial: corregido tras `npm run lint` |
| 6 | "Escribe las vistas (Landing, Login, Home, BookDetail, Cart, Checkout, Profile) con su CSS, línea visual de librería: papel crema y burdeos." | 15 componentes con su CSS, diseño coherente y adaptable a móvil. | Correcto |
| 7 | "Escribe el cierre de sesión." | Al cerrar sesión desde `/profile` la `PrivateRoute` redirigía a `/login` en vez de a `/`. Dos intentos fallidos (`flushSync`, `setTimeout 0`) antes de dar con la solución (limpiar la sesión 100 ms después de navegar). | Incorrecto al principio: corregido en la prueba manual |

## Métricas (a completar/ajustar por el grupo tras revisar el proceso)
Medido sobre el repositorio:
- **Líneas de código generadas con IA:** ~930 (609 JSX + 168 JS + 157 CSS), prácticamente todo `src/`. Los mocks de libros, usuarios y pedidos son aparte.
- **Piezas generadas:** 16 grupos de componentes/módulos con commits independientes.

Estimación basada en lo observado en esta sesión (revisadla y adaptadla con vuestra propia experiencia antes de grabar el vídeo):
- **Respuestas correctas o parcialmente correctas:** ~85-90 % (de las 7 tareas, 6 salieron bien a la primera o con un ajuste menor).
- **Respuestas incorrectas:** ~10-15 % (el cierre de sesión necesitó 3 intentos; dos errores de lint).
- **Tiempo ahorrado:** estimación a validar por el grupo; escribir a mano ~930 líneas más 500 libros de prueba, 10 portadas, estilos y pruebas llevaría del orden de 12-16 h frente a ~2 h de generación y revisión, es decir **~10-14 h ahorradas**.

## Qué enseñar en el vídeo
1. Un prompt de estilos (nº 6) con el CSS resultante y la vista final.
2. El prompt de datos de prueba (nº 2) y el archivo generado.
3. Un caso en que la IA falló (nº 5 o nº 7) y cómo se detectó (lint / prueba manual) y se corrigió.
