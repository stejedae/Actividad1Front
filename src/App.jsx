import { useMemo, useState } from 'react'
import './App.css'

const books = [
  {
    id: 1,
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    category: 'Novela',
    price: 72000,
    tone: '#7c2d3a',
  },
  {
    id: 2,
    title: 'El amor en los tiempos del cólera',
    author: 'Gabriel García Márquez',
    category: 'Novela',
    price: 68000,
    tone: '#3d4f3a',
  },
  {
    id: 3,
    title: 'La ciudad y los perros',
    author: 'Mario Vargas Llosa',
    category: 'Novela',
    price: 64000,
    tone: '#1f3a5f',
  },
  {
    id: 4,
    title: 'Ficciones',
    author: 'Jorge Luis Borges',
    category: 'Cuento',
    price: 54000,
    tone: '#4a3728',
  },
  {
    id: 5,
    title: 'Rayuela',
    author: 'Julio Cortázar',
    category: 'Novela',
    price: 79000,
    tone: '#8a4b2f',
  },
  {
    id: 6,
    title: 'Pedro Páramo',
    author: 'Juan Rulfo',
    category: 'Clásico',
    price: 48000,
    tone: '#5c3d55',
  },
  {
    id: 7,
    title: 'El principito',
    author: 'Antoine de Saint-Exupéry',
    category: 'Infantil',
    price: 39000,
    tone: '#b5742a',
  },
  {
    id: 8,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'Ensayo',
    price: 89000,
    tone: '#2c4a48',
  },
]

const categories = ['Todos', ...new Set(books.map((book) => book.category))]

const money = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todos')
  const [cart, setCart] = useState([])

  const visibleBooks = useMemo(() => {
    const text = query.trim().toLowerCase()
    return books.filter((book) => {
      const matchesCategory = category === 'Todos' || book.category === category
      const matchesText =
        text.length === 0 ||
        book.title.toLowerCase().includes(text) ||
        book.author.toLowerCase().includes(text)
      return matchesCategory && matchesText
    })
  }, [category, query])

  function addToCart(bookId) {
    setCart((current) => [...current, bookId])
  }

  return (
    <div className="page">
      <header className="header">
        <a className="brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true">
            A
          </span>
          Librería Aurora
        </a>
        <nav className="nav" aria-label="Secciones">
          <a href="#inicio">Inicio</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#visita">Visítanos</a>
        </nav>
        <a className="cart" href="#catalogo">
          Carrito
          <span>{cart.length}</span>
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">Librería de barrio · desde 1998</p>
            <h1>Libros para quedarse un rato más.</h1>
            <p className="lead">
              Novedades, clásicos y recomendaciones del equipo. Busca un título,
              filtra por género y llévatelo hoy.
            </p>
            <div className="hero-actions">
              <a className="button" href="#catalogo">
                Ver catálogo
              </a>
              <a className="button button-ghost" href="#visita">
                Horarios y dirección
              </a>
            </div>
          </div>
          <aside className="hero-card" aria-label="Recomendación de la semana">
            <p className="eyebrow">Lectura de la semana</p>
            <strong>Cien años de soledad</strong>
            <span>Gabriel García Márquez</span>
            <p>
              La saga de los Buendía, en una edición de tapa dura con señalador
              de tela.
            </p>
          </aside>
        </section>

        <section className="catalog" id="catalogo">
          <div className="section-head">
            <div>
              <p className="eyebrow">Catálogo</p>
              <h2>Encuentra tu próximo libro</h2>
            </div>
            <label className="search">
              <span className="visually-hidden">Buscar por título o autor</span>
              <input
                type="search"
                value={query}
                placeholder="Buscar por título o autor"
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>

          <div className="filters" role="group" aria-label="Filtrar por género">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={item === category ? 'chip is-active' : 'chip'}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {visibleBooks.length === 0 ? (
            <p className="empty">No hay títulos con esa búsqueda.</p>
          ) : (
            <ul className="grid">
              {visibleBooks.map((book) => {
                const inCart = cart.includes(book.id)
                return (
                  <li key={book.id} className="book">
                    <div
                      className="cover"
                      style={{ background: book.tone }}
                      aria-hidden="true"
                    >
                      <span>{book.category}</span>
                    </div>
                    <div className="book-body">
                      <h3>{book.title}</h3>
                      <p>{book.author}</p>
                      <div className="book-foot">
                        <strong>{money.format(book.price)}</strong>
                        <button
                          type="button"
                          onClick={() => addToCart(book.id)}
                          disabled={inCart}
                        >
                          {inCart ? 'En el carrito' : 'Agregar'}
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className="visit" id="visita">
          <div>
            <p className="eyebrow">La librería</p>
            <h2>Pasa, hojea y quédate a leer.</h2>
            <p>
              Estantería abierta, café de la casa y un rincón tranquilo junto a
              la ventana. Si no encuentras un título, lo pedimos.
            </p>
          </div>
          <dl>
            <div>
              <dt>Dirección</dt>
              <dd>Calle 45 #12-08, Bogotá</dd>
            </div>
            <div>
              <dt>Horario</dt>
              <dd>Lunes a sábado, 10:00 a 19:00</dd>
            </div>
            <div>
              <dt>Contacto</dt>
              <dd>hola@libreriaaurora.local</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="footer">
        <p>Librería Aurora</p>
        <p>Brayan Rene · Actividad 1</p>
      </footer>
    </div>
  )
}

export default App
