import { Link } from "react-router-dom";

export default function ActionCard({

    title,

    subtitle,

    icon: Icon,

    color,

    to

}) {

    return (

        <Link

            to={to}

            className="
                group
                rounded-3xl
                bg-white
                p-6
                shadow-sm
                hover:shadow-2xl
                hover:-translate-y-1
                transition-all
                duration-300
                border
                border-slate-100
            "

        >

            <div

                className={`
                    h-16
                    w-16
                    rounded-2xl
                    bg-gradient-to-r
                    ${color}
                    text-white
                    flex
                    items-center
                    justify-center
                    group-hover:scale-110
                    transition
                `}

            >

                <Icon size={30} />

            </div>

            <h2 className="font-bold text-xl mt-6">

                {title}

            </h2>

            <p className="text-slate-500 mt-2">

                {subtitle}

            </p>

        </Link>

    );

}