import { useEffect, useState } from "react";
import {
    FaEnvelopeOpenText,
    FaEnvelope,
    FaUserCircle
} from "react-icons/fa";

import {
    getInbox,
    markAsRead
} from "../api/messageApi";

export default function Inbox() {

    const [messages, setMessages] = useState([]);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        loadInbox();
    }, []);

    async function loadInbox() {
        try {
            const data = await getInbox();
            setMessages(data);
        } catch (err) {
            console.error(err);
        }
    }

    async function openMessage(message) {

        setSelected(message);

        if (!message.isRead) {

            await markAsRead(message.id);

            loadInbox();

        }

    }

    return (

        <div className="max-w-7xl mx-auto">

            <div className="mb-8">

                <h1 className="text-4xl font-bold text-slate-800">
                    Inbox
                </h1>

                <p className="text-slate-500 mt-2">
                    View all messages you've received.
                </p>

            </div>

            <div className="grid lg:grid-cols-3 gap-6">

                {/* Message List */}

                <div className="lg:col-span-1 bg-white rounded-3xl shadow-lg overflow-hidden">

                    {messages.length === 0 ? (

                        <div className="p-12 text-center">

                            <FaEnvelopeOpenText
                                size={60}
                                className="mx-auto text-slate-300 mb-5"
                            />

                            <h2 className="text-xl font-bold">
                                Inbox Empty
                            </h2>

                            <p className="text-slate-500 mt-2">
                                No messages found.
                            </p>

                        </div>

                    ) : (

                        messages.map((msg) => (

                            <div
                                key={msg.id}
                                onClick={() => openMessage(msg)}
                                className={`p-5 border-b cursor-pointer transition hover:bg-slate-50 ${!msg.isRead
                                    ? "bg-blue-50 border-l-4 border-blue-600"
                                    : ""
                                    }`}
                            >

                                <div className="flex justify-between items-center">

                                    <div className="flex items-center gap-3">

                                        <div className="w-11 h-11 rounded-full bg-blue-100 flex justify-center items-center">

                                            <FaUserCircle className="text-blue-600 text-xl" />

                                        </div>

                                        <div>

                                            <h3 className="font-semibold">

                                                {msg.sender || "Manager"}

                                            </h3>

                                            <p className="text-sm text-slate-500 truncate">

                                                {msg.subject}

                                            </p>

                                        </div>

                                    </div>

                                    {!msg.isRead && (

                                        <span className="w-3 h-3 rounded-full bg-blue-600"></span>

                                    )}

                                </div>

                                <p className="text-xs text-slate-400 mt-3">

                                    {new Date(msg.createdAt).toLocaleString()}

                                </p>

                            </div>

                        ))

                    )}

                </div>

                {/* Message Viewer */}

                <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-8">

                    {selected ? (

                        <>

                            <div className="flex items-center gap-4 mb-6">

                                <div className="w-14 h-14 rounded-full bg-blue-100 flex justify-center items-center">

                                    <FaEnvelope className="text-blue-600 text-xl" />

                                </div>

                                <div>

                                    <h2 className="text-2xl font-bold">

                                        {selected.subject}

                                    </h2>

                                    <p className="text-slate-500">

                                        {selected.sender || "Manager"}

                                    </p>

                                </div>

                            </div>

                            <hr className="mb-6" />

                            <div className="leading-8 text-slate-700 whitespace-pre-wrap">

                                {selected.body}

                            </div>

                        </>

                    ) : (

                        <div className="h-full flex flex-col justify-center items-center text-center">

                            <FaEnvelopeOpenText
                                size={70}
                                className="text-slate-300 mb-5"
                            />

                            <h2 className="text-2xl font-bold">
                                Select a Message
                            </h2>

                            <p className="text-slate-500 mt-2">
                                Choose a message from the left to read it.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

}