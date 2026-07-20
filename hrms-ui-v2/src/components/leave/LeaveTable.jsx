import LeaveStatusBadge from "./LeaveStatusBadge";

export default function LeaveTable({

    leaves,

    manager = false,

    onApprove,

    onReject

}) {

    return (

        <div className="overflow-x-auto">

            <table className="
                w-full
                bg-white
                rounded-3xl
                overflow-hidden
            ">

                <thead className="bg-slate-100">

                    <tr>

                        {manager &&

                            <th className="p-4">

                                Employee

                            </th>

                        }

                        <th className="p-4">

                            Start

                        </th>

                        <th className="p-4">

                            End

                        </th>

                        <th className="p-4">

                            Reason

                        </th>

                        <th className="p-4">

                            Status

                        </th>

                        {manager &&

                            <th className="p-4">

                                Action

                            </th>

                        }

                    </tr>

                </thead>

                <tbody>

                    {leaves.map(leave => (

                        <tr
                            key={leave.id}
                            className="
                                border-t
                                hover:bg-slate-50
                            "
                        >

                            {manager &&
                                <td className="p-4">

                                    <div className="flex items-center gap-3">

                                        <div
                                            className="
                h-10
                w-10
                rounded-full
                bg-blue-600
                text-white
                flex
                items-center
                justify-center
                font-bold
            "
                                        >
                                            {leave.employeeName?.charAt(0)}
                                        </div>

                                        <div>

                                            <div className="font-semibold">

                                                {leave.employeeName}

                                            </div>

                                        </div>

                                    </div>

                                </td>
                               

                            }

                            <td className="p-4">

                                {leave.startDate.substring(0, 10)}

                            </td>

                            <td className="p-4">

                                {leave.endDate.substring(0, 10)}

                            </td>

                            <td className="p-4">

                                {leave.reason}

                            </td>

                            <td className="p-4">

                                <LeaveStatusBadge
                                    status={leave.status}
                                />

                            </td>

                            {manager &&

                                <td className="p-4">

                                    {leave.status === "Pending" ? (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => onApprove(leave.id)}
                                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl"
                                            >
                                                Approve
                                            </button>

                                            <button
                                                onClick={() => onReject(leave.id)}
                                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    ) : (
                                        <span className="text-slate-400 italic">
                                            Completed
                                        </span>
                                    )}

                                </td>

                            }

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}