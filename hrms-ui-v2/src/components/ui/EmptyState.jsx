import { Inbox } from "lucide-react";

export default function EmptyState({

    title,

    subtitle

}) {

    return (

        <div

            className="

        rounded-3xl

        bg-white/80

        backdrop-blur-xl

        p-14

        text-center

        ">

            <Inbox

                size={70}

                className="mx-auto text-slate-400"

            />

            <h2

                className="

            mt-6

            text-2xl

            font-bold

            ">

                {title}

            </h2>

            <p

                className="

            mt-3

            text-slate-500

            ">

                {subtitle}

            </p>

        </div>

    );

}