import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";

import InboxSidebar from "../components/message/InboxSidebar";
import MessageCard from "../components/message/MessageCard";
import MessageViewer from "../components/message/MessageViewer";

import {
    getInbox,
    markAsRead,
    deleteMessage
} from "../api/messageApi";

export default function Inbox() {

    const [messages, setMessages] = useState([]);

    const [selected, setSelected] = useState(null);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadInbox();

    }, []);

    async function loadInbox() {

        try {

            const data = await getInbox();

            setMessages(data);

        }

        catch {

            toast.error("Unable to load inbox.");

        }

        finally {

            setLoading(false);

        }

    }

    async function openMessage(message) {

        setSelected(message);

        if (!message.isRead) {

            try {

                await markAsRead(message.id);

                loadInbox();

            }

            catch {

                toast.error("Unable to update message.");

            }

        }

    }

    const filteredMessages = useMemo(() => {

        return messages.filter(msg =>

            msg.subject
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            msg.body
                .toLowerCase()
                .includes(search.toLowerCase())

        );

    }, [messages, search]);

    const unread =

        messages.filter(x => !x.isRead).length;

    return (

        <MainLayout>

            <PageHeader

                title="Inbox"

                subtitle="View all received messages."

            />

            {loading ? (

                <Loader />

            ) : (

                <div className="grid lg:grid-cols-12 gap-6">

                    <div className="lg:col-span-3 space-y-6">

                        <InboxSidebar

                            unread={unread}

                            total={messages.length}

                        />

                    </div>

                    <div className="lg:col-span-4">

                        <div className="bg-white rounded-3xl shadow-sm p-5">

                            <input

                                placeholder="Search messages..."

                                value={search}

                                onChange={(e) => setSearch(e.target.value)}

                                className="w-full border rounded-xl p-3 mb-5"

                            />

                            <div className="space-y-4 max-h-[650px] overflow-y-auto">

                                {filteredMessages.length === 0 ? (

                                    <EmptyState

                                        title="No Messages"

                                        subtitle="Nothing matches your search."

                                    />

                                ) : (

                                    filteredMessages.map(message => (

                                        <MessageCard

                                            key={message.id}

                                            message={message}

                                            selected={selected?.id === message.id}

                                            onClick={() => openMessage(message)}

                                        />

                                    ))

                                )}

                            </div>

                        </div>

                    </div>

                    <div className="lg:col-span-5">

                        <MessageViewer

                            message={selected}

                        />

                    </div>

                </div>

            )}

        </MainLayout>

    );

}