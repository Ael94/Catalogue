export const formatPrice = (price?: number) =>
  typeof price === "number"
    ? new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
      }).format(price)
    : "Prix sur demande";
