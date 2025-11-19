import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { products } from "./data/products";

export default function App() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const safeProduct = {
      name: product.name || "Unnamed",
      price: Number(product.price) || 0,
      img: product.img || null,
    };
    setCart((prev) => [...prev, safeProduct]);
  };

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? "dark bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>
      <Navbar
        search={search}
        setSearch={setSearch}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        cart={cart}
        setCart={setCart}
      />

      {/* Category filter */}
      <div className="p-4 flex flex-wrap gap-3 justify-center">
        {["All", "Clothing", "Shoes", "Accessories"].map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${category === cat
                ? "bg-blue-600 text-white dark:bg-blue-500"
                : "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
              } hover:bg-blue-500 hover:text-white`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ProductList
        products={products}
        search={search}
        category={category}
        addToCart={addToCart}
      />

      <Footer />
    </div>
  );
}
