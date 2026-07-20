import { UserCircle } from "lucide-react";
export default function ProfileCard({ user }) {

    return (

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">

            <div
                className="
                    h-32
                    bg-gradient-to-r
                    from-blue-600
                    via-indigo-600
                    to-purple-600
                "
            />

            <div className="px-8 pb-8 -mt-14">

                <div
                    className="
                        h-28
                        w-28
                        rounded-full
                        bg-white/80
backdrop-blur-xl
                        shadow-lg
                        flex
                        items-center
                        justify-center
                        mx-auto
                    "
                >

                    <UserCircle

                        size={80}

                        className="text-slate-500"

                    />

                </div>

                <div className="text-center mt-5">

                    <h2 className="text-2xl font-bold">

                        {user?.name || "Employee"}

                    </h2>

                    <p className="text-slate-500">

                        {user?.role}

                    </p>

                </div>

                <div className="mt-8 space-y-4">

                    <div className="flex justify-between">

                        <span className="text-slate-500">
                            Employee ID
                        </span>

                        <span className="font-semibold">
                            {user?.employeeId}
                        </span>

                    </div>

                    <div className="flex justify-between">

                        <span className="text-slate-500">
                            Department
                        </span>

                        <span className="font-semibold">
                            {user?.department}
                        </span>

                    </div>

                    <div className="mt-8">

                        <div className="bg-slate-100 rounded-full h-3">

                            <div
                                className="
                    bg-gradient-to-r
                    from-blue-600
                    to-indigo-600
                    h-3
                    rounded-full
                    w-full
                "
                            />

                        </div>

                        <p className="text-sm text-center mt-3 text-slate-500">

                            Profile Completion

                            <span className="font-bold text-blue-600">
                                {" "}100%
                            </span>

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}