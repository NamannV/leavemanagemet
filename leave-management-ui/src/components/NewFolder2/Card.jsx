import { motion } from "framer-motion";

export default function Card({
    children,
    className = ""
}) {
    return (
        <motion.div
            whileHover={{
                y: -4
            }}
            className={`bg-white rounded-3xl p-6 card-shadow ${className}`}
        >
            {children}
        </motion.div>
    );
}