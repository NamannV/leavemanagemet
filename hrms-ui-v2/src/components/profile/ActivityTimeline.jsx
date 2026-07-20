import {
    CalendarCheck,
    Mail,
    User
} from "lucide-react";

const activities = [

    {
        icon: CalendarCheck,
        title: "Leave Request Submitted",
        date: "2 hours ago"
    },

    {
        icon: Mail,
        title: "Sent Message to HR",
        date: "Yesterday"
    },

    {
        icon: User,
        title: "Profile Updated",
        date: "Last Week"
    }

];

export default function ActivityTimeline() {

    return (

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 p-8">

            <h2 className="text-2xl font-bold mb-8">

                Recent Activity

            </h2>

            <div className="space-y-8">

                {activities.map((activity, index) => {

                    const Icon = activity.icon;

                    return (

                        <div

                            key={index}

                            className="flex items-start gap-5"

                        >

                            <div
                                className="
                                    h-12
                                    w-12
                                    rounded-full
                                    bg-blue-100
                                    flex
                                    items-center
                                    justify-center
                                "
                            >

                                <Icon

                                    className="text-blue-600"

                                    size={22}

                                />

                            </div>

                            <div>

                                <h3 className="font-semibold">

                                    {activity.title}

                                </h3>

                                <p className="text-slate-500 text-sm">

                                    {activity.date}

                                </p>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>

    );

}