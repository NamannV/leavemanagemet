import { useEffect, useState } from "react";
import {
    FaCalendarAlt,
    FaClipboardList,
    FaCheckCircle,
    FaClock,
    FaTimesCircle
} from "react-icons/fa";

import { getMyLeaves } from "../api/leaveApi";

export default function MyLeaves() {

    const [leaves, setLeaves] = useState([]);

    useEffect(() => {

        async function loadLeaves() {
            try {
                const data = await getMyLeaves();
                setLeaves(data);
            }
            catch (err) {
                console.error(err);
            }
        }

        loadLeaves();

    }, []);

    function getStatusBadge(status) {

        switch (status) {

            case "Approved":
                return (
                    <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                        <FaCheckCircle />
                        Approved
                    </span>
                );

            case "Rejected":
                return (
                    <span className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full font-semibold">
                        <FaTimesCircle />
                        Rejected
                    </span>
                );

            default:
                return (
                    <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
                        <FaClock />
                        Pending
                    </span>
                );

        }

    }

    return (

        <div className="max-w-7xl mx-auto">

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    My Leave Requests
                </h1>

                <p className="text-slate-500 mt-2">
                    Track the status of every leave request you've submitted.
                </p>

            </div>

            {leaves.length === 0 ? (

                <div className="bg-white rounded-3xl shadow-lg p-16 text-center">

                    <FaClipboardList
                        className="mx-auto text-slate-300 mb-6"
                        size={70}
                    />

                    <h2 className="text-2xl font-bold text-slate-700">
                        No Leave Requests
                    </h2>

                    <p className="text-slate-500 mt-2">
                        You haven't applied for any leave yet.
                    </p>

                </div>

            ) : (

                <div className="grid lg:grid-cols-2 gap-6">

                    {leaves.map((leave) => (

                        <div
                            key={leave.id}
                            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 p-7"
                        >

                            <div className="flex justify-between items-center mb-6">

                                <h2 className="text-xl font-bold text-slate-800">
                                    Leave Request
                                </h2>

                                {getStatusBadge(leave.status)}

                            </div>

                            <div className="space-y-5">

                                <div className="flex items-center gap-3">

                                    <FaCalendarAlt className="text-blue-600" />

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Leave Duration
                                        </p>

                                        <p className="font-semibold">

                                            {leave.startDate.substring(0, 10)}

                                            {"  →  "}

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

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Applied On
                                    </p>

                                    <p className="font-medium">

                                        {leave.appliedDate
                                            ? leave.appliedDate.substring(0, 10)
                                            : "-"}

                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}