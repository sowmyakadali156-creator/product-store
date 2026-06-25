import Header from "./Header";
import Footer from "./Footer";
import "./Product.css";
function App() {
  const products = [
    {
      id: 101,
      name: "Laptop",
      description: "Dell Inspiron i5",
      price: 55000,
    },
    {
      id: 102,
      name: "Mobile",
      description: "Samsung Galaxy",
      price: 25000,
    },
    {
      id: 103,
      name: "Headphones",
      description: "Wireless Bluetooth",
      price: 3000,
    },
    {
      id: 104,
      name: "Smart Watch",
      description: "Fitness Tracker",
      price: 5000,
    },
    {
      id: 104,
      name: "Laptop",
      description: "hp laptop",
      price: 55000,
    },
    {
      id: 105,
      name: "telivision",
      description: "samsung",
      price: 65000,
    },
    {
      id: 106,
      name: "Refrigrator",
      description: "LG",
      price: 95000,
    },
    {
      id: 107,
      name: "Mobile",
      description: "oneplus",
      price: 55000,
    },
    {
      id: 108,
      name: "Mobile",
      description: "realme",
      price: 35000,
    },
    {
      id: 109,
      name: "Mobile",
      description: "Redmi",
      price: 65000,
    },
    {
      id: 110,
      name: "Mobile",
      description: "iphone 15",
      price: 65000,
    },



  ];

  return (
    <>
      <Header />

      <div className="card-container">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <h2>{product.name}</h2>
            <p><b>Product ID:</b> {product.id}</p>
            <p><b>Description:</b> {product.description}</p>
            <p><b>Price:</b> ₹{product.price}</p>
          </div>
        ))}
      </div>

      <Footer />
    </>
  );
}

export default App;
