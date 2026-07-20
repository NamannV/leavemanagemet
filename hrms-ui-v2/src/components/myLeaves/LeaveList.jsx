import LeaveCard from "./LeaveCard";

const leaves = [

    {

        id: 1,

        leaveType: "Annual Leave",

        startDate: "2026-07-20",

        endDate: "2026-07-24",

        days: 5,

        status: "Approved"

    },

    {

        id: 2,

        leaveType: "Sick Leave",

        startDate: "2026-08-02",

        endDate: "2026-08-03",

        days: 2,

        status: "Pending"

    },

    {

        id: 3,

        leaveType: "Casual Leave",

        startDate: "2026-06-14",

        endDate: "2026-06-14",

        days: 1,

        status: "Rejected"

    }

];

export default function LeaveList({
    leaves,
    search,

    status

}) {

    const filtered = leaves.filter((l) => {

        const matchesSearch =
            (l.reason ?? "")
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesStatus =
            status === "All" ||
            l.status === status;

        return matchesSearch && matchesStatus;

    });

    function cancelLeave(id) {

        alert(`Cancel Leave ${id}`);

    }

    return (

        <div className="space-y-5">

            {filtered.map(leave => (

                <LeaveCard

                    key={leave.id}

                    leave={leave}

                    onCancel={cancelLeave}

                />

            ))}

        </div>

    );

}