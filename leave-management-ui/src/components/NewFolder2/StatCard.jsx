import { motion } from "framer-motion";

export default function StatCard({
    title,
    value,
    icon,
    color
}) {
    return (
        <motion.div
            whileHover={{
                y: -6,
                scale: 1.02
            }}
            className="bg-white rounded-3xl p-6 card-shadow"
        >
            <div className="flex justify-between items-center">

                <div>

                    <p className="text-slate-500 font-medium">

                        {title}

                    </p>

                    <h2 className="text-4xl font-bold mt-3">

                        {value}

                    </h2>

                </div>

                <div
                    className={`h-16 w-16 rounded-2xl flex items-center justify-center text-3xl ${color}`}
                >
                    {icon}
                </div>

            </div>
        </motion.div>
    );
}