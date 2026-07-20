import {

    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip

} from "recharts";

const COLORS = [

    "#3B82F6",
    "#22C55E",
    "#F59E0B"

];

export default function LeaveStatusChart({

    dashboard

}) {

    const data = [

        {

            name: "Pending",

            value: dashboard.pendingLeaves

        },

        {

            name: "Approved",

            value: dashboard.approvedLeaves

        },

        {

            name: "Balance",

            value: 18

        }

    ];

    return (

        <div className="bg-white rounded-3xl shadow-sm p-6">

            <h2 className="text-xl font-bold mb-6">

                Leave Overview

            </h2>

            <ResponsiveContainer

                width="100%"

                height={300}

            >

                <PieChart>

                    <Pie

                        data={data}

                        dataKey="value"

                        outerRadius={100}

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