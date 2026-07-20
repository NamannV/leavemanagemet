import { useEffect, useState } from "react";
import api from "../../api/axios";
import {
    CheckCircle2,
    XCircle,
    CalendarDays,
    User,
    FileText
} from "lucide-react";

export default function PendingLeaves() {

    const [leaves, setLeaves] = useState([]);

    async function fetchLeaves() {

        try {

            const res = await api.get("/leave/pending");

            console.log("Status:", res.status);
            console.log("Data:", res.data);

            setLeaves(res.data);

        } catch (err) {

            console.log("Status:", err.response?.status);
            console.log("Data:", err.response?.data);

        }

    }

    useEffect(() => {

        fetchLeaves();

    }, []);

    async function approveLeave(id) {

        try {

            await api.put(`/leave/approve/${id}`);

            fetchLeaves();

        } catch (err) {

            console.error(err);

        }

    }

    async function rejectLeave(id) {

        try {

            await api.put(`/leave/reject/${id}`);

            fetchLeaves();

        } catch (err) {

            console.log("Status:", err.response?.status);
            console.log("Data:", err.response?.data);

        }

    }

    return (

        <div className="space-y-6">

            <h1 className="text-3xl font-bold">
                Pending Leave Requests
            </h1>

            {leaves.length === 0 ? (

                <div className="bg-white rounded-3xl p-8 text-center shadow">
                    No pending leave requests.
                </div>

            ) : (

                leaves.map((leave) => (

                    <div
                        key={leave.id}
                        className="bg-white rounded-3xl shadow p-6"
                    >

                        <div className="space-y-3">

                            <p className="flex items-center gap-2">
                                <User size={18} />
                                <strong>{leave.employeeName}</strong>
                            </p>

                            <p className="flex items-center gap-2">
                                <CalendarDays size={18} />
                                {new Date(leave.startDate).toLocaleDateString()}
                                {" → "}
                                {new Date(leave.endDate).toLocaleDateString()}
                            </p>

                            <p className="flex items-center gap-2">
                                <FileText size={18} />
                                {leave.reason}
                            </p>

                            <p>
                                <span className="font-semibold">
                                    Status:
                                </span>{" "}
                                {leave.status}
                            </p>

                        </div>

                        <div className="flex gap-4 mt-6">

                            <button
                                onClick={() => approveLeave(leave.id)}
                                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition"
                            >
                                <CheckCircle2 size={18} />
                                Approve
                            </button>

                            <button
                                onClick={() => rejectLeave(leave.id)}
                                className="flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-xl hover:bg-red-700 transition"
                            >
                                <XCircle size={18} />
                                Reject
                            </button>

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}   