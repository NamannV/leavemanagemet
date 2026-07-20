import {
    FaHome,
    FaCalendarAlt,
    FaClock,
    FaEnvelope,
    FaPaperPlane,
    FaUserCircle,
    FaSignOutAlt
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {

    const navigate = useNavigate();

    const role = localStorage.getItem("role");

    function logout() {

        localStorage.clear();

        navigate("/login");

    }

    const employeeLinks = [

        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <FaHome />
        },

        {
            name: "Apply Leave",
            path: "/apply-leave",
            icon: <FaCalendarAlt />
        },

        {
            name: "My Leaves",
            path: "/my-leaves",
            icon: <FaClock />
        },

        {
            name: "Inbox",
            path: "/inbox",
            icon: <FaEnvelope />
        },

        {
            name: "Send Message",
            path: "/send-message",
            icon: <FaPaperPlane />
        },

        {
            name: "Profile",
            path: "/profile",
            icon: <FaUserCircle />
        }

    ];

    const managerLinks = [

        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <FaHome />
        },

        {
            name: "Pending Leaves",
            path: "/pending-leaves",
            icon: <FaCalendarAlt />
        },

        {
            name: "Inbox",
            path: "/inbox",
            icon: <FaEnvelope />
        },

        {
            name: "Sent Messages",
            path: "/sent-messages",
            icon: <FaPaperPlane />
        },

        {
            name: "Profile",
            path: "/profile",
            icon: <FaUserCircle />
        }

    ];

    const links = role === "Manager"
        ? managerLinks
        : employeeLinks;

    return (

        <aside className="w-72 bg-slate-900 text-white flex flex-col">

            <div className="p-8 border-b border-slate-800">

                <h1 className="text-3xl font-bold">

                    HRMS

                </h1>

                <p className="text-slate-400 mt-2">

                    Human Resource Portal

                </p>

            </div>

            <nav className="flex-1 mt-6">

                {links.map(link => (

                    <NavLink

                        key={link.path}

                        to={link.path}

                        className={({ isActive }) =>

                            `mx-4 mb-2 flex items-center gap-4 rounded-xl px-5 py-4 transition

                            ${isActive

                                ? "bg-blue-600"

                                : "hover:bg-slate-800"

                            }`

                        }

                    >

                        <span className="text-lg">

                            {link.icon}

                        </span>

                        {link.name}

                    </NavLink>

                ))}

            </nav>

            <button

                onClick={logout}

                className="m-5 rounded-xl bg-red-500 py-3 hover:bg-red-600 transition flex justify-center items-center gap-3"

            >

                <FaSignOutAlt />

                Logout

            </button>

        </aside>

    );

}