/** Check whether adding units to a cart item keeps quantities valid and in stock. */
export function canAddCartQuantity(currentQty: number, addedQty: number, stock: number): boolean {
  if (!Number.isSafeInteger(currentQty) || currentQty < 0) return false;
  if (!Number.isSafeInteger(addedQty) || addedQty < 1) return false;
  if (!Number.isSafeInteger(stock) || stock < 0) return false;
  const nextQty = currentQty + addedQty;
  return Number.isSafeInteger(nextQty) && nextQty <= stock;
}
