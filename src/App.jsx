import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('low');0
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem('cart');
  return savedCart ? JSON.parse(savedCart) : [];
});
useEffect(() => {
  localStorage.setItem('cart', JSON.stringify(cart));
}, [cart]);
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);
  useEffect(() => {
  fetch('https://fakestoreapi.com/products/categories')
    .then((response) => response.json())
    .then((data) => setCategories(data))
    .catch((error) => console.log(error));
}, []);

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  return (
    <div>
      <nav className="navbar">
        <h2 className="logo">ShopEase</h2>
        <input
  type="text"
  placeholder="Search products..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
<select
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
>
  <option value="all">All Categories</option>
  {categories.map((category) => (
    <option key={category} value={category}>
      {category}
    </option>
  ))}
</select>
<select
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
>
  <option value="low">Price: Low to High</option>
  <option value="high">Price: High to Low</option>
</select>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">
            Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
          </a>
        </div>
      </nav>

      <section className="hero">
        <h1>Discover Your Favourite Products</h1>
        <p>Shop the latest collections at amazing prices.</p>
        <button onClick={() => window.location.href = '#products'}>
          Shop Now
        </button>
      </section>

      <h2 className="products-heading" id="products">
        Our Products
      </h2>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p>Unable to load products. Please try again.</p>
      ) : (
        <div className="products-container">
{products
  .filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .filter((product) =>
    selectedCategory === 'all' || product.category === selectedCategory
  )
 .sort((a, b) =>
  sortOrder === 'low'
    ? a.price - b.price
    : b.price - a.price
)
  .map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p>${product.price}</p>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
<h3>
  Grand Total: $
  {cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  ).toFixed(2)}
</h3>
      <div id="cart">
        <h2 className="products-heading">Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
  <div key={item.id}>
    <p>
      {item.title} - Quantity: {item.quantity}
    </p>

    <button
      onClick={() =>
        setCart(
          cart.map((product) =>
            product.id === item.id
              ? { ...product, quantity: product.quantity + 1 }
              : product
          )
        )
      }
    >
      +
    </button>

    <button
      onClick={() =>
        setCart(
          cart
            .map((product) =>
              product.id === item.id
                ? { ...product, quantity: product.quantity - 1 }
                : product
            )
            .filter((product) => product.quantity > 0)
        )
      }
    >
      -
    </button>

    <button
      onClick={() =>
        setCart(cart.filter((product) => product.id !== item.id))
      }
    >
      Remove
    </button>
  </div>
))
            
        )}
      </div>
            <footer className="footer">
        <p>© 2026 ShopEase. All Rights Reserved.</p>
        <p>Thank you for shopping with us!</p>
      </footer>


    </div>
  );
}

export default App;