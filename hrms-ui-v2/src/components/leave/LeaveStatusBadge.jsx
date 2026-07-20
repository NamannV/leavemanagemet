export default function LeaveStatusBadge({ status }) {

    const colors = {

        Pending:
            "bg-amber-100 text-amber-700",

        Approved:
            "bg-green-100 text-green-700",

        Rejected:
            "bg-red-100 text-red-700"

    };

    return (

        <span
            className={`
                px-4
                py-1
                rounded-full
                text-sm
                font-semibold
                ${colors[status] || "bg-slate-100 text-slate-700"}
            `}
        >
            {status}
        </span>

    );

}