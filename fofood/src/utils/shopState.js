export function addCartLine(lines, productId) {
  const found = lines.find((line) => line.productId === productId);
  return found
    ? lines.map((line) => line.productId === productId ? { ...line, quantity: line.quantity + 1 } : line)
    : [...lines, { productId, quantity: 1 }];
}

export function toggleFavorite(favorites, itemId) {
  return favorites.includes(itemId)
    ? favorites.filter((id) => id !== itemId)
    : [...favorites, itemId];
}
