import {
    CalendarDays,
    Clock3
} from "lucide-react";

import LeaveStatusBadge from "./LeaveStatusBadge";

export default function LeaveCard({ leave }) {

    return (

        <div className="
            bg-white
            rounded-3xl
            shadow-sm
            p-6
            hover:shadow-xl
            transition
        ">

            <div className="flex justify-between">

                <div>

                    <h2 className="font-bold text-xl">

                        {leave.reason}

                    </h2>

                    <p className="text-slate-500 mt-2">

                        Employee Leave

                    </p>

                </div>

                <LeaveStatusBadge
                    status={leave.status}
                />

            </div>

            <div className="mt-6 flex gap-8">

                <div className="flex items-center gap-2">

                    <CalendarDays size={18} />

                    {leave.startDate.substring(0, 10)}

                </div>

                <div className="flex items-center gap-2">

                    <Clock3 size={18} />

                    {leave.endDate.substring(0, 10)}

                </div>

            </div>

        </div>

    );

}