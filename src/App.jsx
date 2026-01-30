import "./App.css";
import Greeting from "./components/greeting/index";
import ShoppingList from "./components/shopingList/index";
import OrderStatus from "./components/orderStatus/index";

function App() {
  const orders = [
    { orderId: 101, status: "Processing" },
    { orderId: 102, status: "Shipped" },
    { orderId: 103, status: "Delivered" },
  ];
  const items = [
    { id: 1, product: "Milk", brand: "Alpro", quantity: 2, price: 2.49 },
    {
      id: 2,
      product: "Bread",
      brand: "Bakery House",
      quantity: 1,
      price: 1.89,
    },
    { id: 3, product: "Cheese", brand: "President", quantity: 1, price: 3.99 },
    { id: 4, product: "Apples", brand: "BioFarm", quantity: 2, price: 2.29 },
  ];

  return (
    <div className="page">
      <header className="page__header">
        <Greeting name="Alice" />
        <p className="subtitle">
          Here you can review your ordered products and track delivery status.
        </p>
      </header>

      <div className="content">
        <section className="card">
          <h2>🧾 Order #101 - Products</h2>
          <ShoppingList items={items} />
        </section>

        <section className="card">
          <h2>🚚 Delivery Status</h2>
          {orders.map((order) => (
            <OrderStatus
              key={order.orderId}
              orderId={order.orderId}
              status={order.status}
            />
          ))}
        </section>
      </div>
    </div>
  );
}

export default App;
