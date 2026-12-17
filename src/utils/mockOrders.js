// Pedidos de prueba por usuario (el perfil muestra los 5 últimos).
export const mockOrders = [
  {
    id: "RP-1006",
    userId: 1,
    date: "2026-11-28",
    status: "Entregado",
    items: [
      { bookId: 1, quantity: 1 },
      { bookId: 9, quantity: 1 },
    ],
  },
  {
    id: "RP-1005",
    userId: 1,
    date: "2026-10-30",
    status: "Entregado",
    items: [{ bookId: 17, quantity: 1 }],
  },
  {
    id: "RP-1004",
    userId: 1,
    date: "2026-09-12",
    status: "Entregado",
    items: [
      { bookId: 7, quantity: 2 },
      { bookId: 24, quantity: 1 },
    ],
  },
  {
    id: "RP-1003",
    userId: 1,
    date: "2026-07-04",
    status: "Entregado",
    items: [{ bookId: 12, quantity: 1 }],
  },
  {
    id: "RP-1002",
    userId: 1,
    date: "2026-05-21",
    status: "Entregado",
    items: [
      { bookId: 4, quantity: 1 },
      { bookId: 15, quantity: 1 },
    ],
  },
  {
    id: "RP-1001",
    userId: 1,
    date: "2026-02-08",
    status: "Entregado",
    items: [{ bookId: 11, quantity: 1 }],
  },
  {
    id: "RP-2003",
    userId: 2,
    date: "2026-12-02",
    status: "En camino",
    items: [
      { bookId: 19, quantity: 1 },
      { bookId: 20, quantity: 1 },
    ],
  },
  {
    id: "RP-2002",
    userId: 2,
    date: "2026-10-15",
    status: "Entregado",
    items: [{ bookId: 8, quantity: 1 }],
  },
  {
    id: "RP-2001",
    userId: 2,
    date: "2026-08-19",
    status: "Entregado",
    items: [
      { bookId: 22, quantity: 1 },
      { bookId: 3, quantity: 1 },
    ],
  },
];
