import {
    Edit3,
    Calendar,
    Download
} from "lucide-react";

export default function QuickActions() {

    const actions = [

        {
            icon: Edit3,
            text: "Edit Profile"
        },

        {
            icon: Calendar,
            text: "View Leaves"
        },

        {
            icon: Download,
            text: "Download ID"
        }

    ];

    return (

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 p-8">

            <h2 className="text-2xl font-bold mb-8">

                Quick Actions

            </h2>

            <div className="space-y-4">

                {actions.map((action, index) => {

                    const Icon = action.icon;

                    return (

                        <button

                            key={index}

                            className="
                                w-full
                                flex
                                items-center
                                gap-4
                                rounded-2xl
                                bg-slate-100
                                hover:bg-blue-600
                                hover:text-white
                                transition
                                p-4
                            "

                        >

                            <Icon size={20} />

                            {action.text}

                        </button>

                    );

                }
                { user?.role === "Manager" && (

                        <ActionCard

                            title="Approve Leaves"

                            subtitle="Review pending requests"

                            icon={ClipboardCheck}

                            color="from-emerald-500 to-green-600"

                            to="/pending-leaves"

                        />

                    )}

            </div>

        </div>

    );

}