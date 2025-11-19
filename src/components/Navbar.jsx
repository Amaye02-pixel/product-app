import { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar({ search, setSearch, darkMode, setDarkMode, cart = [], setCart }) {
    const [cartOpen, setCartOpen] = useState(false);

    const removeFromCart = (index) => {
        setCart?.((prev) => prev.filter((_, i) => i !== index));
    };

    const totalPrice = Number(
        cart?.reduce((sum, item) => sum + Number(item?.price || 0), 0) || 0
    );

    return (
        <motion.nav
            className="w-full p-4 bg-blue-600 dark:bg-gray-800 text-white flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 relative shadow-md"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-xl font-bold">Product Store</h1>

            <input
                type="text"
                placeholder="Search products..."
                className="px-3 py-2 rounded text-black sm:mx-4 flex-1"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="flex items-center gap-3 relative">
                <button
                    onClick={() => setCartOpen(!cartOpen)}
                    className="bg-white text-blue-600 dark:bg-gray-700 dark:text-white px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                    🛒 Cart ({cart?.length || 0})
                </button>

                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="bg-white text-blue-600 dark:bg-gray-700 dark:text-white px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                    {darkMode ? "Light Mode" : "Dark Mode"}
                </button>

                {cartOpen && (
                    <div className="absolute right-0 top-full mt-2 w-64 max-h-80 overflow-y-auto bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded shadow-lg z-50 p-4">
                        {!cart || cart.length === 0 ? (
                            <p className="text-gray-700 dark:text-gray-300 text-center">Cart is empty</p>
                        ) : (
                            <>
                                {cart.map((item, index) => (
                                    <div key={index} className="flex items-center gap-3 mb-3 last:mb-0">
                                        <img
                                            src={item?.img || null}
                                            alt={item?.name || "Product"}
                                            className="w-12 h-12 object-cover rounded"
                                        />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item?.name || "Unnamed"}</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-300">${item?.price ?? 0}</p>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(index)}
                                            className="text-red-500 hover:text-red-700 font-bold"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                                <div className="mt-3 pt-3 border-t border-gray-300 dark:border-gray-700 text-right font-semibold text-gray-900 dark:text-gray-100">
                                    Total: ${totalPrice.toFixed(2)}
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </motion.nav>
    );
}
