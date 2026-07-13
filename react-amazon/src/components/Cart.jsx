export default function Cart({
  showCart,
  setShowCart,
  cart,
  setCart,
  setShowCheckout,
}) {

  const increaseQuantity = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <aside className={`side-cart ${showCart ? "open" : ""}`}>

      <div className="cart-header">

        <h2>Shopping Cart</h2>

        <button onClick={() => setShowCart(false)}>
          ×
        </button>

      </div>

      {cart.length === 0 ? (

        <p>Your cart is empty.</p>

      ) : (

        <>
          {cart.map(item => (

            <div key={item.id} className="cart-item">

              <img
                src={item.image}
                alt={item.title}
              />

              <div>

                <h4>{item.title}</h4>

                <p>R{item.price.toFixed(2)}</p>

                <div className="qty-controls">

                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    -
                  </button>

                  <span>
                    Qty: {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    +
                  </button>

                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeItem(item.id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

          <h3 className="subtotal">
            Subtotal: R{subtotal.toFixed(2)}
          </h3>

          <button
            className="primary-btn"
            onClick={() => {

              setShowCheckout(true);

              setShowCart(false);

            }}
          >
            Proceed to Checkout
          </button>

        </>

      )}

    </aside>
  );

}