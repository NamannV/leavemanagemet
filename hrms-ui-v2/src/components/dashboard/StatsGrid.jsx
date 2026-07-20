import {

    CalendarClock,

    CheckCircle,

    Mail,

    Wallet

} from "lucide-react";

import StatCard from "./StatCard";

export default function StatsGrid({

    dashboard

}) {

    return (

        <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-6">

            <StatCard
                title="Pending Leaves"
                value={dashboard?.pendingLeaves ?? 0}
                subtitle="Waiting for approval"
                icon={CalendarClock}
                color="from-orange-500 to-amber-500"
            />

            <StatCard
                title="Approved"
                value={dashboard?.approvedLeaves ?? 0}
                subtitle="Successfully approved"
                icon={CheckCircle}
                color="from-green-500 to-emerald-600"
            />

            <StatCard
                title="Unread Messages"
                value={dashboard?.unreadMessages ?? 0}
                subtitle="Check your inbox"
                icon={Mail}
                color="from-blue-600 to-indigo-700"
            />

            <StatCard

                title="Leave Balance"

                value="18"

                subtitle="Remaining this year"

                icon={Wallet}

                color="from-pink-500 to-purple-600"

            />

        </div>

    );

}