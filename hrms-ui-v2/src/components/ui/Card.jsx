import { motion } from "framer-motion";

export default function Card({ children, className = "" }) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: .2 }}
            className={`
                bg-white
                rounded-3xl
                shadow-sm
                hover:shadow-xl
                border
                border-slate-100
                p-6
                transition-all
                ${className}
            `}
        >
            {children}
        </motion.div>
    );
}