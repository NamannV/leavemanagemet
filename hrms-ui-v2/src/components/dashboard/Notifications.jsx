import {
    Bell
} from "lucide-react";

export default function Notifications({ notifications = [] }) {

    return (

        <div className="bg-white rounded-3xl shadow-sm p-6">

            <h2 className="text-2xl font-bold mb-8">

                Notifications

            </h2>

            {notifications.length === 0 ? (

                <p className="text-slate-500">

                    No notifications.

                </p>

            ) : (

                <div className="space-y-4">

                    {notifications.map((note, index) => (

                        <div
                            key={index}
                            className="
                                flex
                                items-center
                                gap-4
                                rounded-2xl
                                bg-slate-50
                                hover:bg-slate-100
                                transition
                                p-4
                            "
                        >

                            <Bell
                                className="text-blue-600"
                                size={22}
                            />

                            <span className="font-medium">

                                {note}

                            </span>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}