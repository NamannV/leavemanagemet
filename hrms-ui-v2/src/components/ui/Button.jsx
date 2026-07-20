import { motion } from "framer-motion";

export default function Button({
    children,
    onClick,
    type = "button",
    variant = "primary",
    className = "",
}) {

    const colors = {
        primary: "bg-blue-600 hover:bg-blue-700 text-white",
        success: "bg-green-600 hover:bg-green-700 text-white",
        danger: "bg-red-500 hover:bg-red-600 text-white",
        secondary: "bg-slate-200 hover:bg-slate-300 text-slate-800",
    };

    return (
        <motion.button
            whileTap={{ scale: .96 }}
            whileHover={{ scale: 1.02 }}
            type={type}
            onClick={onClick}
            className={`
                px-6
                py-3
                rounded-xl
                font-semibold
                transition
                ${colors[variant]}
                ${className}
            `}
        >
            {children}
        </motion.button>
    );
}