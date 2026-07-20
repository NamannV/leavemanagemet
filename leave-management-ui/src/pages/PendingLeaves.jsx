import { useEffect, useState } from "react";
import {
    FaCalendarAlt,
    FaUser,
    FaCheckCircle,
    FaTimesCircle,
    FaClipboardList
} from "react-icons/fa";

import {
    getAllLeaves,
    approveLeave,
    rejectLeave
} from "../api/leaveApi";

export default function PendingLeaves() {

    const [leaves, setLeaves] = useState([]);

    async function loadLeaves() {
        try {
            const res = await getAllLeaves();
            setLeaves(res.data);
        }
        catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        loadLeaves();
    }, []);

    async function handleApprove(id) {

        try {

            await approveLeave(id);

            loadLeaves();

        }
        catch (err) {

            console.error(err);

        }

    }

    async function handleReject(id) {

        try {

            await rejectLeave(id);

            loadLeaves();

        }
        catch (err) {

            console.error(err);

        }

    }

    return (

        <div className="max-w-7xl mx-auto">

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    Pending Leave Requests
                </h1>

                <p className="text-slate-500 mt-2">
                    Review and approve employee leave applications.
                </p>

            </div>

            {leaves.length === 0 ? (

                <div className="bg-white rounded-3xl shadow-lg p-16 text-center">

                    <FaClipboardList
                        size={70}
                        className="mx-auto text-slate-300 mb-5"
                    />

                    <h2 className="text-2xl font-bold">
                        No Pending Requests
                    </h2>

                    <p className="text-slate-500 mt-2">
                        You're all caught up.
                    </p>

                </div>

            ) : (

                <div className="grid lg:grid-cols-2 gap-6">

                    {leaves.map((leave) => (

                        <div
                            key={leave.id}
                            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 p-7"
                        >

                            <div className="flex justify-between items-center">

                                <div className="flex items-center gap-3">

                                    <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">

                                        <FaUser className="text-blue-600 text-xl" />

                                    </div>

                                    <div>

                                        <h2 className="font-bold text-lg">
                                            {leave.employeeName}
                                        </h2>

                                        <p className="text-slate-500">
                                            Employee
                                        </p>

                                    </div>

                                </div>

                                <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
                                    Pending
                                </span>

                            </div>

                            <div className="mt-6 space-y-5">

                                <div className="flex items-center gap-3">

                                    <FaCalendarAlt className="text-blue-600" />

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Leave Duration
                                        </p>

                                        <p className="font-semibold">

                                            {leave.startDate.substring(0, 10)}

                                            {" → "}

                                            {leave.endDate.substring(0, 10)}

                                        </p>

                                    </div>

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500 mb-2">
                                        Reason
                                    </p>

                                    <div className="bg-slate-50 rounded-xl p-4">

                                        {leave.reason}

                                    </div>

                                </div>

                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-8">

                                <button
                                    onClick={() => handleApprove(leave.id)}
                                    className="bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2"
                                >

                                    <FaCheckCircle />

                                    Approve

                                </button>

                                <button
                                    onClick={() => handleReject(leave.id)}
                                    className="bg-red-600 hover:bg-red-700 transition text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2"
                                >

                                    <FaTimesCircle />

                                    Reject

                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}