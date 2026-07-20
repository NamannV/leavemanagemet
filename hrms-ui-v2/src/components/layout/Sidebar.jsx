import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    CalendarDays,
    Clock3,
    Inbox,
    Send,
    User,
    LogOut,
    ClipboardCheck,
    Users
} from "lucide-react";

const employeeLinks = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Apply Leave", icon: CalendarDays, path: "/apply-leave" },
    { name: "My Leaves", icon: Clock3, path: "/my-leaves" },
    { name: "Inbox", icon: Inbox, path: "/inbox" },
    { name: "Send Message", icon: Send, path: "/send-message" },
    { name: "Profile", icon: User, path: "/profile" }
];

const managerLinks = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Pending Leaves", icon: ClipboardCheck, path: "/pending-leaves" },
    { name: "Employee Directory", icon: Users, path: "/employees" },
    { name: "Inbox", icon: Inbox, path: "/inbox" },
    { name: "Sent Messages", icon: Send, path: "/sent-messages" },
    { name: "Profile", icon: User, path: "/profile" }
];

export default function Sidebar() {

    const role = localStorage.getItem("role");

    const links = role === "Manager"
        ? managerLinks
        : employeeLinks;

    return (

        <aside className="w-72 bg-slate-950 text-white flex flex-col">

            <div className="px-8 py-10">

                <div className="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl font-bold">
                    H
                </div>

                <h1 className="mt-5 text-3xl font-bold">
                    HRMS
                </h1>

                <p className="text-slate-400 mt-2">
                    Human Resource Portal
                </p>

            </div>

            <nav className="flex-1 px-4 space-y-2">

                {links.map((link) => {

                    const Icon = link.icon;

                    return (

                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${isActive
                                    ? "bg-blue-600 text-white shadow-lg"
                                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >

                            <Icon size={20} />

                            <span>{link.name}</span>

                        </NavLink>

                    );

                })}

            </nav>

            <div className="p-5">

                <button
                    onClick={() => {
                        localStorage.clear();
                        window.location.href = "/login";
                    }}
                    className="w-full rounded-2xl bg-red-500 hover:bg-red-600 py-4 flex justify-center items-center gap-3 font-semibold transition"
                >

                    <LogOut size={18} />

                    Logout

                </button>

            </div>

        </aside>

    );

}