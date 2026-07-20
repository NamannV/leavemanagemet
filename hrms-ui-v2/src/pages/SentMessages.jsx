import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";
import { Search } from "lucide-react";

import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";

import { getSent } from "../api/messageApi";

export default function SentMessages() {

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadMessages();

    }, []);

    async function loadMessages() {

        try {

            const data = await getSent();

            setMessages(data);

        }

        catch {

            toast.error("Unable to load sent messages.");

        }

        finally {

            setLoading(false);

        }

    }

    const filteredMessages = useMemo(() => {

        return messages.filter(msg =>

            msg.subject
                ?.toLowerCase()
                .includes(search.toLowerCase())

            ||

            msg.receiver
                ?.toLowerCase()
                .includes(search.toLowerCase())

            ||

            msg.body
                ?.toLowerCase()
                .includes(search.toLowerCase())

        );

    }, [messages, search]);

    return (

        <MainLayout>

            <PageHeader

                title="Sent Messages"

                subtitle="Messages you've sent to employees."

            />

            {loading ? (

                <Loader />

            ) : (

                <>

                    <div className="relative mb-8">

                        <Search
                            size={20}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <input

                            value={search}

                            onChange={(e) => setSearch(e.target.value)}

                            placeholder="Search by employee or subject..."

                            className="
                                w-full
                                pl-12
                                pr-4
                                py-4
                                rounded-2xl
                                border
                                border-slate-300
                                bg-white
                                outline-none
                                focus:border-blue-600
                            "

                        />

                    </div>

                    {filteredMessages.length === 0 ? (

                        <EmptyState

                            title="No Messages"

                            subtitle="No sent messages found."

                        />

                    ) : (

                        <div className="space-y-6">

                            {filteredMessages.map(message => (

                                <SentMessageCard

                                    key={message.id}

                                    message={message}

                                />

                            ))}

                        </div>

                    )}

                </>

            )}

        </MainLayout>

    );

}

function SentMessageCard({ message }) {

    const [expanded, setExpanded] = useState(false);

    return (

        <div
            className="
                bg-white
                rounded-3xl
                shadow-sm
                hover:shadow-xl
                transition
                p-6
            "
        >

            <div className="flex justify-between items-start">

                <div className="flex gap-4">

                    <div
                        className="
                            h-14
                            w-14
                            rounded-full
                            bg-gradient-to-r
                            from-blue-600
                            to-indigo-600
                            text-white
                            flex
                            items-center
                            justify-center
                            text-xl
                            font-bold
                        "
                    >

                        {message.receiver?.charAt(0)}

                    </div>

                    <div>

                        <h2 className="font-bold text-xl">

                            {message.receiver}

                        </h2>

                        <p className="text-slate-500">

                            Employee ID: {message.receiverEmployeeId}

                        </p>

                    </div>

                </div>

                <div className="text-sm text-slate-400">

                    {new Date(message.createdAt).toLocaleString()}

                </div>

            </div>

            <div className="mt-6">

                <h3 className="font-semibold text-lg">

                    {message.subject}

                </h3>

                <p className="mt-3 text-slate-600">

                    {expanded

                        ? message.body

                        : message.body.substring(0, 150)}

                    {!expanded &&
                        message.body.length > 150
                        ? "..."
                        : ""}

                </p>

            </div>

            {message.body.length > 150 && (

                <button

                    onClick={() => setExpanded(!expanded)}

                    className="
                        mt-5
                        text-blue-600
                        font-semibold
                    "

                >

                    {expanded

                        ? "Show Less"

                        : "Read More"}

                </button>

            )}

        </div>

    );

}