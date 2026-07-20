import {
    CalendarCheck,
    Mail,
    Clock
} from "lucide-react";

export default function RecentActivity({ activities = [] }) {

    return (

        <div className="bg-white rounded-3xl shadow-sm p-6">

            <h2 className="text-2xl font-bold mb-8">

                Recent Activity

            </h2>

            {activities.length === 0 ? (

                <p className="text-slate-500">
                    No recent activity.
                </p>

            ) : (

                <div className="space-y-6">

                    {activities.map((item, index) => {

                        const Icon =
                            item.title.includes("Message")
                                ? Mail
                                : CalendarCheck;

                        return (

                            <div
                                key={index}
                                className="flex gap-4"
                            >

                                <div className="
                                    h-12
                                    w-12
                                    rounded-full
                                    bg-blue-100
                                    text-blue-600
                                    flex
                                    items-center
                                    justify-center
                                ">

                                    <Icon size={22} />

                                </div>

                                <div className="flex-1">

                                    <h3 className="font-semibold">

                                        {item.title}

                                    </h3>

                                    <p className="text-slate-500 text-sm mt-1">

                                        {item.description}

                                    </p>

                                </div>

                                <div className="flex items-center gap-1 text-xs text-slate-400">

                                    <Clock size={14} />

                                    {new Date(item.date).toLocaleDateString()}

                                </div>

                            </div>

                        );

                    })}

                </div>

            )}

        </div>

    );

}