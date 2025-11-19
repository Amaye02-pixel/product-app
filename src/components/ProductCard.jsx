import { useState } from "react";
import { motion } from "framer-motion";

export default function ProductCard({ name, price, img, addToCart }) {
    const [fav, setFav] = useState(false);

    return (
        <motion.div
            className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-5 transition-transform transform hover:-translate-y-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
        >
            <img src={img || null} alt={name || "Product"} className="w-full h-40 object-cover rounded-lg" />

            <h2 className="text-lg font-semibold mt-2 text-gray-900 dark:text-gray-100">{name || "Unnamed"}</h2>
            <p className="text-gray-600 dark:text-gray-300">${price ?? 0}</p>

            <button
                onClick={() => setFav(!fav)}
                className={`mt-3 w-full py-2 rounded-lg transition ${fav ? "bg-red-500 text-white" : "bg-gray-200 text-black dark:bg-gray-700 dark:text-white"}`}
            >
                {fav ? "❤️ Added to Favorites" : "🤍 Add to Favorite"}
            </button>

            <button
                onClick={() => addToCart({ name: name || "Unnamed", price: Number(price) || 0, img: img || null })}
                className="mt-2 w-full py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
            >
                🛒 Add to Cart
            </button>
        </motion.div>
    );
}
