import {

    CalendarPlus,

    Calendar,

    Mail,

    Send,

    User,

    ClipboardList

} from "lucide-react";

import ActionCard from "./ActionCard";

export default function QuickActions() {

    return (

        <div>

            <h2 className="text-2xl font-bold mb-6">

                Quick Actions

            </h2>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">

                <ActionCard

                    title="Apply Leave"

                    subtitle="Submit a leave request"

                    icon={CalendarPlus}

                    color="from-blue-500 to-indigo-600"

                    to="/apply-leave"

                />

                <ActionCard

                    title="My Leaves"

                    subtitle="Track leave requests"

                    icon={Calendar}

                    color="from-green-500 to-emerald-600"

                    to="/my-leaves"

                />

                <ActionCard

                    title="Inbox"

                    subtitle="Read messages"

                    icon={Mail}

                    color="from-purple-500 to-pink-600"

                    to="/inbox"

                />

                <ActionCard

                    title="Send Message"

                    subtitle="Compose a new message"

                    icon={Send}

                    color="from-orange-500 to-red-500"

                    to="/send-message"

                />

                <ActionCard

                    title="Profile"

                    subtitle="View your profile"

                    icon={User}

                    color="from-cyan-500 to-blue-600"

                    to="/profile"

                />

                <ActionCard

                    title="Pending Leaves"

                    subtitle="Approve leave requests"

                    icon={ClipboardList}

                    color="from-amber-500 to-yellow-600"

                    to="/pending-leaves"

                />

            </div>

        </div>

    );

}