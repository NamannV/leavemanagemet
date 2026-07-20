import { useAuth } from "../../context/AuthContext";

export default function DashboardHero() {

    const { user } = useAuth();

    const hour = new Date().getHours();

    let greeting = "Good Evening";

    if (hour < 12)
        greeting = "Good Morning";

    else if (hour < 17)
        greeting = "Good Afternoon";

    const today = new Date().toLocaleDateString(undefined, {

        weekday: "long",

        day: "numeric",

        month: "long"

    });

    return (

        <div
            className="
                relative
                overflow-hidden
                rounded-3xl
                bg-gradient-to-r
                from-blue-600
                via-indigo-600
                to-purple-700
                text-white
                p-10
                shadow-xl
            "
        >

            <div className="relative z-10">

                <p className="text-lg opacity-90">

                    {greeting}

                </p>

                <h1 className="text-5xl font-bold mt-2">

                    Welcome back,

                    {" "}

                    {user?.name || "Employee"}

                    👋

                </h1>

                <p className="mt-5 text-blue-100 text-lg">

                    {today}

                </p>

            </div>

            <div
                className="
                    absolute
                    right-0
                    top-0
                    h-full
                    w-80
                    rounded-full
                    bg-white/10
                    blur-3xl
                "
            />

        </div>

    );

}