import {
    PieChart,
    Pie,
    Tooltip,
    Cell,
    ResponsiveContainer
} from "recharts";

const COLORS = [
    "#2563EB",
    "#22C55E",
    "#EF4444"
];

export default function LeaveChart({

    pending,

    approved,

    rejected

}) {

    const data = [

        {
            name: "Pending",
            value: pending
        },

        {
            name: "Approved",
            value: approved
        },

        {
            name: "Rejected",
            value: rejected
        }

    ];

    return (

        <div className="
            bg-white
            rounded-3xl
            shadow-sm
            p-6
        ">

            <h2 className="text-xl font-bold mb-6">

                Leave Analytics

            </h2>

            <ResponsiveContainer
                width="100%"
                height={300}
            >

                <PieChart>

                    <Pie

                        data={data}

                        outerRadius={100}

                        dataKey="value"

                    >

                        {data.map((entry, index) => (

                            <Cell

                                key={index}

                                fill={COLORS[index]}

                            />

                        ))}

                    </Pie>

                    <Tooltip />

                </PieChart>

            </ResponsiveContainer>

        </div>

    );

}