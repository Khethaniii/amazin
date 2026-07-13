function ProductCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        background: "#fff",
        textAlign: "center",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "contain",
        }}
      />

      <h3>{product.title}</h3>

      <p>{product.category}</p>

      <p>⭐ {product.rating}</p>

      <h2>R{product.price.toFixed(2)}</h2>

      <button
        style={{
          background: "#FFD814",
          border: "none",
          padding: "10px 20px",
          borderRadius: "20px",
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;