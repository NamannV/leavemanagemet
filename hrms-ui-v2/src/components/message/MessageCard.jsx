import { MailOpen, Mail } from "lucide-react";

export default function MessageCard({

    message,

    selected,

    onClick

}) {

    return (

        <div

            onClick={onClick}

            className={`

                cursor-pointer

                rounded-2xl

                p-5

                border

                transition

                hover:bg-slate-50

                ${selected
                    ? "border-blue-600 bg-blue-50"
                    : "border-slate-200"}

            `}

        >

            <div className="flex justify-between">

                <div className="font-semibold">

                    {message.subject}

                </div>

                {message.isRead
                    ? <MailOpen size={18} />
                    : <Mail size={18} className="text-blue-600" />}

            </div>

            <p className="text-slate-500 mt-2 line-clamp-2">

                {message.body}

            </p>

            <p className="text-xs text-slate-400 mt-4">

                {new Date(message.createdAt).toLocaleString()}

            </p>

        </div>

    );

}