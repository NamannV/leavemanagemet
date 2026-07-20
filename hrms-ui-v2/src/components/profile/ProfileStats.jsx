import {
    CalendarDays,
    Mail,
    BadgeCheck,
    Clock
} from "lucide-react";

export default function ProfileStats() {

    const stats = [

        {
            title: "Leave Balance",
            value: "18",
            icon: CalendarDays,
            color: "from-blue-500 to-indigo-600"
        },

        {
            title: "Messages",
            value: "32",
            icon: Mail,
            color: "from-pink-500 to-red-500"
        },

        {
            title: "Profile Complete",
            value: "100%",
            icon: BadgeCheck,
            color: "from-green-500 to-emerald-600"
        },

        {
            title: "Last Login",
            value: "Today",
            icon: Clock,
            color: "from-orange-500 to-amber-500"
        }

    ];

    return (

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

            {stats.map((stat) => {

                const Icon = stat.icon;

                return (

                    <div

                        key={stat.title}

                        className="
                            rounded-3xl
                            p-6
                            text-white
                            shadow-lg
                            bg-gradient-to-r
                            hover:scale-105
                            duration-300
                        "

                        style={{

                            backgroundImage:
                                `linear-gradient(to right,var(--tw-gradient-stops))`

                        }}

                    >

                        <div
                            className={`

                                bg-gradient-to-r

                                ${stat.color}

                                rounded-3xl

                                p-6

                            `}
                        >

                            <Icon size={32} />

                            <h2 className="text-3xl font-bold mt-6">

                                {stat.value}

                            </h2>

                            <p className="opacity-90">

                                {stat.title}

                            </p>

                        </div>

                    </div>

                );

            })}

        </div>

    );

}