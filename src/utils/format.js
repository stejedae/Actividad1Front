export const money = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
