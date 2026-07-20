import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const COLORS = [
    "#3b82f6",
    "#22c55e"
];

export default function LeaveChart({

    pending,

    approved

}) {

    const data = [

        {
            name: "Pending",
            value: pending
        },

        {
            name: "Approved",
            value: approved
        }

    ];

    return (

        <div className="bg-white rounded-3xl card-shadow p-8 h-[360px]">

            <h2 className="text-2xl font-bold mb-6">

                Leave Statistics

            </h2>

            <ResponsiveContainer>

                <PieChart>

                    <Pie

                        data={data}

                        outerRadius={110}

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