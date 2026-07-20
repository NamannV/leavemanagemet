import {
    Clock3,
    CheckCircle2,
    XCircle,
    Calendar
} from "lucide-react";

function Card({ title, value, icon: Icon, color }) {
    return (
        <div
            className={`bg-gradient-to-r ${color} text-white rounded-3xl p-6 shadow-lg`}
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-white/80 text-sm">{title}</p>
                    <h2 className="text-3xl font-bold mt-2">{value}</h2>
                </div>

                <Icon size={36} />
            </div>
        </div>
    );
}

export default function LeaveStats({ leaves = [] }) {
    const pending = leaves.filter(l => l.status === "Pending").length;
    const approved = leaves.filter(l => l.status === "Approved").length;
    const rejected = leaves.filter(l => l.status === "Rejected").length;

    return (
        <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-6">
            <Card
                title="Pending"
                value={pending}
                icon={Clock3}
                color="from-orange-500 to-red-500"
            />

            <Card
                title="Approved"
                value={approved}
                icon={CheckCircle2}
                color="from-green-500 to-emerald-600"
            />

            <Card
                title="Rejected"
                value={rejected}
                icon={XCircle}
                color="from-red-500 to-pink-600"
            />

            <Card
                title="Total"
                value={leaves.length}
                icon={Calendar}
                color="from-blue-600 to-indigo-700"
            />
        </div>
    );
}