import {
    FaBell,
    FaSearch,
    FaUserCircle
} from "react-icons/fa";

export default function Navbar() {

    const name = localStorage.getItem("name");

    const role = localStorage.getItem("role");

    return (

        <header className="h-20 bg-white shadow-sm flex items-center justify-between px-10">

            <div className="relative">

                <FaSearch
                    className="absolute left-4 top-4 text-slate-400"
                />

                <input

                    placeholder="Search..."

                    className="pl-11 pr-5 py-3 rounded-xl bg-slate-100 outline-none w-80"

                />

            </div>

            <div className="flex items-center gap-8">

                <button className="text-2xl text-slate-600">

                    <FaBell />

                </button>

                <div className="flex items-center gap-4">

                    <FaUserCircle
                        className="text-5xl text-blue-600"
                    />

                    <div>

                        <h3 className="font-bold">

                            {name}

                        </h3>

                        <p className="text-slate-500">

                            {role}

                        </p>

                    </div>

                </div>

            </div>

        </header>

    );

}