import { useState } from "react";
import { toast } from "react-hot-toast";
import { Send } from "lucide-react";

import Button from "../ui/Button";

import { sendMessage } from "../../api/messageApi";

export default function ComposeCard() {

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({

        employeeId: "",

        subject: "",

        body: ""

    });

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (!form.employeeId.trim())
            return toast.error("Employee ID is required");

        if (!form.subject.trim())
            return toast.error("Subject is required");

        if (!form.body.trim())
            return toast.error("Message cannot be empty");

        try {

            setLoading(true);

            await sendMessage(form);

            toast.success("Message sent successfully!");

            setForm({

                employeeId: "",

                subject: "",

                body: ""

            });

        }

        catch (err) {

            console.log(err.response);

            alert(JSON.stringify(err.response?.data));

            toast.error(
                err.response?.data?.message ||
                err.response?.data ||
                "Failed to send message."
            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <form

            onSubmit={handleSubmit}

            className="bg-white rounded-3xl shadow-sm p-8 space-y-6"

        >

            <div>

                <label className="block mb-2 font-semibold">

                    Employee ID

                </label>

                <input

                    name="employeeId"

                    value={form.employeeId}

                    onChange={handleChange}

                    placeholder="Enter Employee ID"

                    className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-600"

                />

            </div>

            <div>

                <label className="block mb-2 font-semibold">

                    Subject

                </label>

                <input

                    name="subject"

                    value={form.subject}

                    onChange={handleChange}

                    placeholder="Message subject"

                    className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-blue-600"

                />

            </div>

            <div>

                <label className="block mb-2 font-semibold">

                    Message

                </label>

                <textarea

                    rows={10}

                    name="body"

                    value={form.body}

                    onChange={handleChange}

                    placeholder="Write your message..."

                    className="w-full rounded-xl border border-slate-300 p-4 resize-none outline-none focus:border-blue-600"

                />

            </div>

            <div className="flex justify-end">

                <Button

                    type="submit"

                    disabled={loading}

                    className="flex items-center gap-2"

                >

                    <Send size={18} />

                    {loading ? "Sending..." : "Send Message"}

                </Button>

            </div>

        </form>

    );

}