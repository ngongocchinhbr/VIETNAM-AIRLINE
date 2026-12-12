(function () {
  const CART_KEY = "vietjet_cart_v1";

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("vietjet:cart-updated", { detail: items }));
  }

  function getCount() {
    return readCart().reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  }

  function getTotal() {
    return readCart().reduce(
      (sum, item) => sum + (Number(item.unitPrice) || 0) * (Number(item.quantity) || 1),
      0
    );
  }

  function addItem(newItem) {
    const items = readCart();
    const qty = Math.max(1, Number(newItem.quantity) || 1);
    const existing = items.find((it) => it.cartItemId === newItem.cartItemId);

    if (existing) {
      existing.quantity += qty;
    } else {
      items.push({ ...newItem, quantity: qty });
    }
    writeCart(items);
    return items;
  }

  function updateQuantity(cartItemId, quantity) {
    const items = readCart();
    const idx = items.findIndex((it) => it.cartItemId === cartItemId);
    if (idx === -1) return items;

    if (quantity <= 0) {
      items.splice(idx, 1);
    } else {
      items[idx].quantity = quantity;
    }
    writeCart(items);
    return items;
  }

  function removeItem(cartItemId) {
    const items = readCart().filter((it) => it.cartItemId !== cartItemId);
    writeCart(items);
    return items;
  }

  function clearCart() {
    writeCart([]);
  }

  window.VietjetCart = {
    getItems: readCart,
    getCount,
    getTotal,
    addItem,
    updateQuantity,
    removeItem,
    clearCart
  };
})();
