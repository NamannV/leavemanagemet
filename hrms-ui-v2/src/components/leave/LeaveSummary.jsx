import {

    Calendar,

    Clock,

    BadgeCheck

} from "lucide-react";

export default function LeaveSummary({

    form

}) {

    const totalBalance = 18;

    let duration = 0;

    if (form.startDate && form.endDate) {

        const start = new Date(form.startDate);

        const end = new Date(form.endDate);

        duration =

            Math.floor(

                (end - start) /

                (1000 * 60 * 60 * 24)

            ) + 1;

        if (duration < 0)

            duration = 0;

    }

    if (form.halfDay && duration > 0)

        duration = 0.5;

    const remaining =

        totalBalance - duration;

    return (

        <div

            className="

                rounded-3xl

                bg-white/80

                backdrop-blur-xl

                p-8

                shadow-sm

            "

        >

            <h2 className="text-2xl font-bold mb-8">

                Leave Summary

            </h2>

            <div className="space-y-6">

                <div className="flex justify-between">

                    <span className="text-slate-500">

                        Leave Type

                    </span>

                    <span className="font-semibold">

                        {form.leaveType || "-"}

                    </span>

                </div>

                <div className="flex justify-between">

                    <span className="text-slate-500">

                        Duration

                    </span>

                    <span className="font-semibold">

                        {duration} Day{duration === 1 ? "" : "s"}

                    </span>

                </div>

                <div className="flex justify-between">

                    <span className="text-slate-500">

                        Remaining Balance

                    </span>

                    <span className="font-semibold text-blue-600">

                        {remaining >= 0 ? remaining : 0} Days

                    </span>

                </div>

                <div className="flex justify-between">

                    <span className="text-slate-500">

                        Status

                    </span>

                    <span className="text-green-600 font-semibold">

                        Draft

                    </span>

                </div>

            </div>

        </div>

    );

}