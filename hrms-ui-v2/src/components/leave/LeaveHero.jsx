import { CalendarPlus } from "lucide-react";

export default function LeaveHero() {

    return (

        <div
            className="
                rounded-3xl
                bg-gradient-to-r
                from-blue-600
                via-indigo-600
                to-purple-700
                text-white
                p-10
                shadow-xl
                overflow-hidden
                relative
            "
        >

            <div className="relative z-10">

                <div className="flex items-center gap-4">

                    <div className="bg-white/20 p-4 rounded-2xl">

                        <CalendarPlus size={36} />

                    </div>

                    <div>

                        <h1 className="text-4xl font-bold">

                            Apply Leave

                        </h1>

                        <p className="text-blue-100 mt-2">

                            Need some time off? Submit your leave request below.

                        </p>

                    </div>

                </div>

            </div>

            <div
                className="
                    absolute
                    -right-10
                    -top-10
                    h-64
                    w-64
                    rounded-full
                    bg-white/10
                    blur-3xl
                "
            />

        </div>

    );

}