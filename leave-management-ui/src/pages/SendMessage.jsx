import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../api/axios";

export default function SendMessage() {
    const [employeeId, setEmployeeId] = useState("");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await api.post("/message/send", {
                employeeId,
                subject,
                body,
            });

            alert("Message sent!");

            setEmployeeId("");
            setSubject("");
            setBody("");
        } catch {
            alert("Failed to send message");
        }
    }

    return (
        <MainLayout>
            <h1 className="text-3xl font-bold mb-6">Send Message</h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-xl shadow max-w-xl space-y-4"
            >
                <input
                    className="w-full border p-3 rounded"
                    placeholder="Employee ID"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                />

                <input
                    className="w-full border p-3 rounded"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                />

                <textarea
                    className="w-full border p-3 rounded"
                    rows="5"
                    placeholder="Message"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />

                <button className="bg-blue-600 text-white px-6 py-3 rounded">
                    Send
                </button>
            </form>
        </MainLayout>
    );
}