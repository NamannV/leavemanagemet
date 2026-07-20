import {
    CalendarDays,
    FileText,
    Trash2
} from "lucide-react";

import StatusBadge from "./StatusBadge";

export default function LeaveCard({

    leave,

    onCancel

}) {

    return (

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-sm p-6">

            <div className="flex justify-between">

                <div>

                    <h2 className="text-xl font-bold">

                        Leave Request

                    </h2>

                    <p className="text-slate-500 mt-2 flex items-center gap-2">

                        <CalendarDays size={18} />

                        {new Date(leave.startDate).toLocaleDateString()} → {new Date(leave.endDate).toLocaleDateString()}

                    </p>

                    <p className="text-slate-500 mt-2 flex items-center gap-2">

                        <FileText size={18} />

                        {leave.reason}

                    </p>

                </div>

                <StatusBadge status={leave.status} />

            </div>

            {leave.status === "Pending" && (

                <div className="mt-6">

                    <button

                        onClick={() => onCancel(leave.id)}

                        className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold"

                    >

                        <Trash2 size={18} />

                        Cancel Request

                    </button>

                </div>

            )}

        </div>

    );

}