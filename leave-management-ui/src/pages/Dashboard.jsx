import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaCalendarAlt,
    FaClipboardCheck,
    FaEnvelope,
    FaUsers
} from "react-icons/fa";

import StatCard from "../components/NewFolder2/StatCard";
import LeaveChart from "../components/NewFolder3/LeaveChart";

import {
    getPendingLeaves,
    getMyLeaves,
    getInbox
} from "../api/dashboardApi";

export default function Dashboard() {

    const role = localStorage.getItem("role");
    const name = localStorage.getItem("name");

    const [stats, setStats] = useState({
        pending: 0,
        approved: 0,
        messages: 0
    });

    useEffect(() => {

        async function loadDashboard() {

            try {

                if (role === "Manager") {

                    const pending = await getPendingLeaves();

                    setStats({
                        pending: pending.data.length,
                        approved: 0,
                        messages: 0
                    });

                }

                else {

                    const leaves = await getMyLeaves();

                    const inbox = await getInbox();

                    setStats({

                        pending: leaves.data.filter(
                            l => l.status === "Pending"
                        ).length,

                        approved: leaves.data.filter(
                            l => l.status === "Approved"
                        ).length,

                        messages: inbox.data.length

                    });

                }

            }

            catch (err) {

                console.error(err);

            }

        }

        loadDashboard();

    }, []);

    return (

        <>

            <div className="mb-10">

                <h1 className="text-4xl font-bold">

                    Welcome back,
                    <span className="gradient-text">
                        {" "}{name}
                    </span>
                    👋

                </h1>

                <p className="text-slate-500 mt-2">

                    Here's your HR overview for today.

                </p>

            </div>

            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

                <StatCard
                    title="Pending Leaves"
                    value={stats.pending}
                    icon={<FaCalendarAlt />}
                    color="bg-orange-100 text-orange-600"
                />

                <StatCard
                    title="Approved Leaves"
                    value={stats.approved}
                    icon={<FaClipboardCheck />}
                    color="bg-green-100 text-green-600"
                />

                <StatCard
                    title="Messages"
                    value={stats.messages}
                    icon={<FaEnvelope />}
                    color="bg-blue-100 text-blue-600"
                />

                <StatCard
                    title="Role"
                    value={role}
                    icon={<FaUsers />}
                    color="bg-purple-100 text-purple-600"
                />

            </div>

            <div className="mt-10">

                <LeaveChart

                    pending={stats.pending}

                    approved={stats.approved}

                />

            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-10">

                <Link
                    to="/apply-leave"
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-3xl p-8 hover:scale-105 transition"
                >

                    <h2 className="text-2xl font-bold">

                        Apply Leave

                    </h2>

                    <p className="mt-3 opacity-90">

                        Submit a leave request.

                    </p>

                </Link>

                <Link
                    to="/inbox"
                    className="bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-3xl p-8 hover:scale-105 transition"
                >

                    <h2 className="text-2xl font-bold">

                        Inbox

                    </h2>

                    <p className="mt-3 opacity-90">

                        Read your latest messages.

                    </p>

                </Link>

                <Link
                    to="/profile"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-3xl p-8 hover:scale-105 transition"
                >

                    <h2 className="text-2xl font-bold">

                        Profile

                    </h2>

                    <p className="mt-3 opacity-90">

                        Manage your account.

                    </p>

                </Link>

            </div>

        </>

    );

}