function OrderStatus({ orderId, status }) {
  return (
    <p className={`order order--${status.replace(" ", "-")}`}>
      Order #{orderId}: <strong>{status}</strong>
    </p>
  );
}
export default OrderStatus;
