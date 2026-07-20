import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function FloatingButton() {

    return (

        <Link

            to="/apply-leave"

            className="

        fixed

        bottom-8

        right-8

        h-16

        w-16

        rounded-full

        bg-gradient-to-r

        from-blue-600

        to-indigo-700

        text-white

        flex

        items-center

        justify-center

        shadow-2xl

        hover:scale-110

        transition

        z-50

        ">

            <Plus size={28} />

        </Link>

    );

}