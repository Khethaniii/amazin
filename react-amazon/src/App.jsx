import { useState } from "react";
import Header from "./components/Header";
import products from "./data/products";
import Footer from "./components/Footer";
import "./styles/style.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const displayedProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }
function App() {
  return (
    <>
      <YourOtherComponents />
      <Footer />
    </>
  );
}

export default App;
  function increase(id) {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decrease(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const delivery = subtotal > 1000 ? 0 : 99.99;

  const total = subtotal + delivery;

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <Header
        cartCount={cartCount}
        openCart={() => setShowCart(true)}
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <div className="product-grid">
        {displayedProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />

            <h3>{product.title}</h3>

            <p>{product.category}</p>

            <p>⭐ {product.rating}</p>

            <h2>R{product.price.toFixed(2)}</h2>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {showCart && (
        <div className="side-cart">
          <div className="cart-header">
            <h2>Shopping Cart</h2>

            <button onClick={() => setShowCart(false)}>
              ✖
            </button>
          </div>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.title}
                    width="70"
                  />

                  <div>
                    <h4>{item.title}</h4>

                    <p>R{item.price.toFixed(2)}</p>

                    <p>Qty: {item.quantity}</p>

                    <button onClick={() => increase(item.id)}>
                      +
                    </button>

                    <button onClick={() => decrease(item.id)}>
                      -
                    </button>

                    <button onClick={() => removeFromCart(item.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              <hr />

              <h3>Subtotal: R{subtotal.toFixed(2)}</h3>

              <p>
                Delivery:
                {delivery === 0 ? (
                  <span style={{ color: "green" }}> FREE</span>
                ) : (
                  ` R${delivery.toFixed(2)}`
                )}
              </p>

              <h2>Total: R{total.toFixed(2)}</h2>

              <button
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "15px",
                  background: "#FFD814",
                  border: "none",
                  borderRadius: "5px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default App;