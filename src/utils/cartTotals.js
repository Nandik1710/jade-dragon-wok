export function getCartTotals(items, gstRate) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * gstRate);
  const grandTotal = subtotal + gst;
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return { subtotal, gst, grandTotal, count };
}
