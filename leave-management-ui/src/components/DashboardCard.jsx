import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    FaCalendarAlt,
    FaClipboardCheck,
    FaEnvelope,
    FaUsers,
    FaCalendarPlus,
    FaEnvelopeOpenText,
    FaUserCircle
} from "react-icons/fa";

import LeaveChart from "../components/NewFolder3/LeaveChart";
import StatCard from "../components/NewFolder2/StatCard";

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

                } else {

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

            } catch (err) {
                console.error(err);
            }

        }

        loadDashboard();

    }, [role]);

    return (
        <>

            {/* Heading */}

            <div className="mb-8">

                <h2 className="text-2xl font-bold">
                    Dashboard Overview
                </h2>

                <p className="text-slate-500">
                    Welcome back, <span className="font-semibold">{name}</span> 👋
                </p>

            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">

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

            {/* Chart */}

            <div className="mt-10">
                <LeaveChart
                    pending={stats.pending}
                    approved={stats.approved}
                />
            </div>

            {/* Quick Actions */}

            <div className="mt-10">

                <h2 className="text-2xl font-bold mb-6">
                    Quick Actions
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <Link
                        to="/apply-leave"
                        className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 border border-slate-100"
                    >
                        <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                            <FaCalendarPlus className="text-2xl text-blue-600" />
                        </div>

                        <h2 className="font-bold text-xl mb-2">
                            Apply for Leave
                        </h2>

                        <p className="text-slate-500">
                            Submit a new leave request quickly.
                        </p>
                    </Link>

                    <Link
                        to="/inbox"
                        className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 border border-slate-100"
                    >
                        <div className="w-14 h-14 rounded-xl bg-green-100 flex items-center justify-center mb-4">
                            <FaEnvelopeOpenText className="text-2xl text-green-600" />
                        </div>

                        <h2 className="font-bold text-xl mb-2">
                            Inbox
                        </h2>

                        <p className="text-slate-500">
                            Read your latest messages.
                        </p>
                    </Link>

                    <Link
                        to="/profile"
                        className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 border border-slate-100"
                    >
                        <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-4">
                            <FaUserCircle className="text-2xl text-purple-600" />
                        </div>

                        <h2 className="font-bold text-xl mb-2">
                            My Profile
                        </h2>

                        <p className="text-slate-500">
                            View and manage your profile information.
                        </p>
                    </Link>

                </div>

            </div>

        </>
    );
}