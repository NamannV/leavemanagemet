import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { sendMessage } from "../api/messageApi";

export default function ComposeMessage() {

    const [form, setForm] = useState({

        employeeId: "",

        subject: "",

        body: ""

    });

    async function handleSubmit(e) {

        e.preventDefault();

        await sendMessage(form);

        alert("Message Sent");

    }

    return (

        <MainLayout>

            <h1 className="text-3xl font-bold mb-6">

                Compose Message

            </h1>

            <form className="space-y-4" onSubmit={handleSubmit}>

                <input
                    className="border p-3 rounded w-full"
                    placeholder="Employee ID"
                />

                <input
                    className="border p-3 rounded w-full"
                    placeholder="Subject"
                />

                <textarea
                    className="border p-3 rounded w-full"
                    placeholder="Message"
                />

                <button
                    className="bg-blue-600 text-white px-5 py-3 rounded"
                >

                    Send

                </button>

            </form>

        </MainLayout>

    );

}