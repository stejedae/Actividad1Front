import { useMemo } from "react";
import { mockOrders } from "../utils/mockOrders";
import { mockBooks } from "../utils/mockBooks";

// Últimos pedidos de un usuario, con los libros resueltos y el total calculado.
export function useOrders(userId, limit = 5) {
  return useMemo(
    () =>
      mockOrders
        .filter((order) => order.userId === userId)
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, limit)
        .map((order) => {
          const lines = order.items.map((item) => ({
            ...item,
            book: mockBooks.find((b) => b.id === item.bookId),
          }));
          const total = lines.reduce((sum, l) => sum + l.quantity * l.book.price, 0);
          return { ...order, lines, total };
        }),
    [userId, limit]
  );
}
