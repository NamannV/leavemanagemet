import { ArrowUpRight } from "lucide-react";

export default function StatCard({

    title,

    value,

    icon: Icon,

    color,

    subtitle

}) {

    return (

        <div
            className={`
                rounded-3xl
                p-6
                text-white
                bg-gradient-to-r
                ${color}
                shadow-lg
                hover:shadow-2xl
                hover:-translate-y-1
                transition-all
                duration-300
            `}
        >

            <div className="flex justify-between items-start">

                <div>

                    <p className="text-white/80">

                        {title}

                    </p>

                    <h2 className="text-4xl font-bold mt-3">

                        {value}

                    </h2>

                </div>

                <div className="bg-white/20 p-3 rounded-2xl">

                    <Icon size={30} />

                </div>

            </div>

            <div className="flex items-center gap-2 mt-8 text-sm">

                <ArrowUpRight size={16} />

                {subtitle}

            </div>

        </div>

    );

}