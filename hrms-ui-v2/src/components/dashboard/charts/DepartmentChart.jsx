import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const data = [

    { name: "HR", employees: 8 },

    { name: "IT", employees: 18 },

    { name: "Finance", employees: 6 },

    { name: "Sales", employees: 10 }

];

export default function DepartmentChart() {

    return (

        <div className="bg-white rounded-3xl shadow-sm p-6">

            <h2 className="text-xl font-bold mb-6">

                Department Distribution

            </h2>

            <ResponsiveContainer width="100%" height={300}>

                <BarChart data={data}>

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Bar

                        dataKey="employees"

                        fill="#2563EB"

                        radius={[8, 8, 0, 0]}

                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}