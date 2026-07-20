import {
    Bell,
    Search,
    Menu
} from "lucide-react";

import { useLocation } from "react-router-dom";

export default function Navbar({ onMenuClick }) {

    const name =
        localStorage.getItem("name") || "User";

    const role =
        localStorage.getItem("role") || "";

    const location = useLocation();

    function getGreeting() {

        const hour = new Date().getHours();

        if (hour < 12) return "Good Morning";

        if (hour < 17) return "Good Afternoon";

        return "Good Evening";

    }

    const pageTitle = {

        "/dashboard": "Dashboard",

        "/apply-leave": "Apply Leave",

        "/my-leaves": "My Leaves",

        "/pending-leaves": "Pending Leaves",

        "/inbox": "Inbox",

        "/send-message": "Send Message",

        "/sent-messages": "Sent Messages",

        "/profile": "Profile"

    };

    return (

        <header className="bg-white border-b border-slate-200 px-8 h-20 flex items-center justify-between">

            <div className="flex items-center gap-5">

                <button

                    onClick={onMenuClick}

                    className="lg:hidden"

                >

                    <Menu size={26} />

                </button>

                <div>

                    <h1 className="text-2xl font-bold text-slate-900">

                        {pageTitle[location.pathname]}

                    </h1>

                    <p className="text-slate-500 text-sm">

                        {getGreeting()}, {name}

                    </p>

                </div>

            </div>

            <div className="flex items-center gap-6">

                <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-3 w-80">

                    <Search
                        size={18}
                        className="text-slate-400"
                    />

                    <input

                        placeholder="Search..."

                        className="
                            bg-transparent
                            outline-none
                            ml-3
                            w-full
                        "

                    />

                </div>

                <button

                    className="
                        relative
                        bg-slate-100
                        rounded-xl
                        p-3
                        hover:bg-slate-200
                        transition
                    "

                >

                    <Bell size={20} />

                    <span

                        className="
                            absolute
                            top-2
                            right-2
                            h-2
                            w-2
                            rounded-full
                            bg-red-500
                        "

                    />

                </button>

                <div className="flex items-center gap-3">

                    <div

                        className="
                            h-12
                            w-12
                            rounded-full
                            bg-blue-600
                            text-white
                            flex
                            items-center
                            justify-center
                            text-lg
                            font-bold
                        "

                    >

                        {name.charAt(0).toUpperCase()}

                    </div>

                    <div className="hidden md:block">

                        <h3 className="font-semibold">

                            {name}

                        </h3>

                        <p className="text-sm text-slate-500">

                            {role}

                        </p>

                    </div>

                </div>

            </div>

        </header>

    );

}