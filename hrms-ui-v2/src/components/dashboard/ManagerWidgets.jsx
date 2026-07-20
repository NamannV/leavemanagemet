import {
    Users,
    ClipboardCheck,
    UserCheck,
    Building2
} from "lucide-react";

function ManagerCard({

    title,

    value,

    subtitle,

    icon: Icon,

    color

}) {

    return (

        <div className="bg-white rounded-3xl shadow-sm p-6 hover:shadow-xl transition">

            <div className="flex justify-between items-center">

                <div>

                    <p className="text-slate-500">

                        {title}

                    </p>

                    <h2 className="text-4xl font-bold mt-2">

                        {value}

                    </h2>

                    <p className="text-sm text-slate-400 mt-2">

                        {subtitle}

                    </p>

                </div>

                <div

                    className={`
                        h-16
                        w-16
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        text-white
                        bg-gradient-to-r
                        ${color}
                    `}
                >

                    <Icon size={30} />

                </div>

            </div>

        </div>

    );

}

export default function ManagerWidgets() {

    return (

        <div>

            <h2 className="text-2xl font-bold mb-6">

                Manager Overview

            </h2>

            <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-6">

                <ManagerCard

                    title="Employees"

                    value="42"

                    subtitle="Total employees"

                    icon={Users}

                    color="from-blue-500 to-indigo-600"

                />

                <ManagerCard

                    title="Pending"

                    value="6"

                    subtitle="Awaiting approval"

                    icon={ClipboardCheck}

                    color="from-orange-500 to-red-500"

                />

                <ManagerCard

                    title="Present"

                    value="38"

                    subtitle="Today's attendance"

                    icon={UserCheck}

                    color="from-green-500 to-emerald-600"

                />

                <ManagerCard

                    title="Departments"

                    value="5"

                    subtitle="Active teams"

                    icon={Building2}

                    color="from-purple-500 to-pink-600"

                />

            </div>

        </div>

    );

}