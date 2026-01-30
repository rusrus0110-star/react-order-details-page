function ShoppingList({ items }) {
  if (!items || items.length === 0) {
    return <p>Your shopping list is empty.</p>;
  }

  const totalAmount = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  return (
    <>
      <ul className="product-list">
        {items.map((item) => (
          <li key={item.id} className="product-item">
            <div className="product-main">
              <span className="product-name">{item.product}</span>
              <span className="product-brand">Brand: {item.brand}</span>
            </div>

            <div className="product-meta">
              <span>Qty: {item.quantity}</span>
              <span>Price: €{item.price.toFixed(2)}</span>
              <span className="product-total">
                Total: €{(item.quantity * item.price).toFixed(2)}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <div className="order-summary">
        <span>Total amount:</span>
        <strong>€{totalAmount.toFixed(2)}</strong>
      </div>
    </>
  );
}

export default ShoppingList;
