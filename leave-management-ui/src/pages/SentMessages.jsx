import { useEffect, useState } from "react";
import {
    FaPaperPlane,
    FaUserCircle,
    FaInbox
} from "react-icons/fa";

import { getSent } from "../api/messageApi";

export default function SentMessages() {

    const [messages, setMessages] = useState([]);

    useEffect(() => {

        async function loadMessages() {

            try {

                const data = await getSent();

                setMessages(data);

            }

            catch (err) {

                console.error(err);

            }

        }

        loadMessages();

    }, []);

    return (

        <div className="max-w-7xl mx-auto">

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    Sent Messages
                </h1>

                <p className="text-slate-500 mt-2">
                    View messages you've sent to employees and managers.
                </p>

            </div>

            {messages.length === 0 ? (

                <div className="bg-white rounded-3xl shadow-lg p-16 text-center">

                    <FaInbox
                        size={70}
                        className="mx-auto text-slate-300 mb-5"
                    />

                    <h2 className="text-2xl font-bold">
                        No Messages Sent
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Messages you send will appear here.
                    </p>

                </div>

            ) : (

                <div className="grid lg:grid-cols-2 gap-6">

                    {messages.map((msg) => (

                        <div
                            key={msg.id}
                            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 p-7"
                        >

                            <div className="flex justify-between items-center">

                                <div className="flex items-center gap-4">

                                    <div className="w-14 h-14 rounded-full bg-green-100 flex justify-center items-center">

                                        <FaPaperPlane className="text-green-600 text-xl" />

                                    </div>

                                    <div>

                                        <h2 className="font-bold text-lg">

                                            {msg.subject}

                                        </h2>

                                        <p className="text-slate-500">
                                            Sent Message
                                        </p>

                                    </div>

                                </div>

                                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                                    Delivered
                                </span>

                            </div>

                            <div className="mt-6 space-y-5">

                                <div className="flex items-center gap-3">

                                    <FaUserCircle className="text-blue-600 text-xl" />

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Recipient
                                        </p>

                                        <p className="font-semibold">

                                            {msg.receiver}

                                        </p>

                                        <p className="text-sm text-slate-400">

                                            {msg.receiverEmployeeId}

                                        </p>

                                    </div>

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500 mb-2">
                                        Message
                                    </p>

                                    <div className="bg-slate-50 rounded-xl p-4 leading-7 text-slate-700">

                                        {msg.body}

                                    </div>

                                </div>

                            </div>

                            <div className="mt-6 text-sm text-slate-400">

                                Sent on{" "}
                                {new Date(msg.createdAt).toLocaleString()}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}