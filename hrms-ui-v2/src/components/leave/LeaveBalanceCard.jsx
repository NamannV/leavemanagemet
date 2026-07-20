import { Wallet } from "lucide-react";

export default function LeaveBalanceCard() {

    return (

        <div
            className="
                rounded-3xl
                bg-white/80
                backdrop-blur-xl
                p-8
                shadow-sm
                hover:shadow-xl
                transition
            "
        >

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-slate-500">

                        Leave Balance

                    </p>

                    <h2 className="text-5xl font-bold mt-3 text-blue-600">

                        18

                    </h2>

                    <p className="text-slate-500 mt-2">

                        Days Remaining

                    </p>

                </div>

                <div
                    className="
                        h-20
                        w-20
                        rounded-3xl
                        bg-gradient-to-r
                        from-blue-600
                        to-indigo-700
                        flex
                        items-center
                        justify-center
                        text-white
                    "
                >

                    <Wallet size={36} />

                </div>

            </div>

        </div>

    );

}