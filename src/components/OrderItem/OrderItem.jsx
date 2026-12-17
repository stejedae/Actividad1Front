import "./OrderItem.css";
import { money, formatDate } from "../../utils/format";

export default function OrderItem({ order }) {
  return (
    <li className="order-item">
      <div className="order-item-head">
        <strong>Pedido {order.id}</strong>
        <span className={order.status === "Entregado" ? "order-status ok" : "order-status"}>{order.status}</span>
      </div>
      <p className="order-item-date">{formatDate(order.date)}</p>
      <ul className="order-item-lines">
        {order.lines.map((line) => (
          <li key={line.bookId}>{line.quantity} × {line.book.title}</li>
        ))}
      </ul>
      <p className="order-item-total">Total: <strong>{money.format(order.total)}</strong></p>
    </li>
  );
}
