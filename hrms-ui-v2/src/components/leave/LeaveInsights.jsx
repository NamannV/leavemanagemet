import {
    CalendarDays,
    Clock3,
    ShieldCheck,
    Sparkles
} from "lucide-react";

export default function LeaveInsights() {

    const holidays = [

        "15 Aug • Independence Day",

        "2 Oct • Gandhi Jayanti",

        "25 Dec • Christmas"

    ];

    return (

        <div
            className="
                bg-white/80
                backdrop-blur-xl
                rounded-3xl
                shadow-sm
                p-8
                space-y-8
            "
        >

            <div>

                <h2 className="text-2xl font-bold">

                    Leave Insights

                </h2>

                <p className="text-slate-500 mt-2">

                    Helpful information before submitting your request.

                </p>

            </div>

            <div className="space-y-5">

                <div className="flex gap-4">

                    <CalendarDays
                        className="text-blue-600"
                        size={24}
                    />

                    <div>

                        <h3 className="font-semibold">

                            Upcoming Holidays

                        </h3>

                        {holidays.map((holiday) => (

                            <p
                                key={holiday}
                                className="text-slate-500 text-sm mt-1"
                            >
                                {holiday}
                            </p>

                        ))}

                    </div>

                </div>

                <div className="flex gap-4">

                    <Clock3
                        className="text-orange-500"
                        size={24}
                    />

                    <div>

                        <h3 className="font-semibold">

                            Estimated Approval

                        </h3>

                        <p className="text-slate-500 text-sm">

                            Most leave requests are reviewed within
                            24–48 hours.

                        </p>

                    </div>

                </div>

                <div className="flex gap-4">

                    <ShieldCheck
                        className="text-green-600"
                        size={24}
                    />

                    <div>

                        <h3 className="font-semibold">

                            Leave Policy

                        </h3>

                        <p className="text-slate-500 text-sm">

                            Annual leave requests should be submitted
                            at least 3 days in advance.

                        </p>

                    </div>

                </div>

                <div className="flex gap-4">

                    <Sparkles
                        className="text-purple-600"
                        size={24}
                    />

                    <div>

                        <h3 className="font-semibold">

                            Tip

                        </h3>

                        <p className="text-slate-500 text-sm">

                            Planning your leave around public holidays
                            can help maximize your vacation days.

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}