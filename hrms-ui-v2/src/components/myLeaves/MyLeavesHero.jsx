import { CalendarRange } from "lucide-react";

export default function MyLeavesHero() {

    return (

        <div

            className="

            rounded-3xl

            bg-gradient-to-r

            from-indigo-600

            via-blue-600

            to-cyan-500

            text-white

            p-10

            shadow-xl

            "

        >

            <div className="flex items-center gap-5">

                <div

                    className="

                    p-5

                    rounded-2xl

                    bg-white/20

                    "

                >

                    <CalendarRange size={38} />

                </div>

                <div>

                    <h1 className="text-4xl font-bold">

                        My Leaves

                    </h1>

                    <p className="mt-2 text-blue-100">

                        Track every leave request you've submitted.

                    </p>

                </div>

            </div>

        </div>

    );

}