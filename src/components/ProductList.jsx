import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

export default function ProductList({ products = [], search = "", category = "All", addToCart }) {
    const filtered = (products || []).filter((p) => {
        const matchesSearch = p.name?.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "All" || p.category === category;
        return matchesSearch && matchesCategory;
    });

    return (
        <motion.div
            className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 p-6"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
            {filtered.length === 0 ? (
                <p className="text-center text-gray-500 col-span-full">No products found...</p>
            ) : (
                filtered.map((p, index) => (
                    <ProductCard
                        key={p.id || index}
                        name={p.name || "Unnamed"}
                        price={Number(p.price) || 0}
                        img={p.img || null}
                        addToCart={addToCart}
                    />
                ))
            )}
        </motion.div>
    );
}
