function Header({
  cartCount,
  openCart,
  search,
  setSearch,
  category,
  setCategory,
}) {
  return (
    <header className="header">

      <h1>Amazon Store</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Home">Home</option>
        <option value="Books">Books</option>
        <option value="Toys">Toys</option>
      </select>

      <button onClick={openCart}>
        🛒 Cart ({cartCount})
      </button>

    </header>
  );
}

export default Header;