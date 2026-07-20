import { useState } from "react";
import { FaCalendarAlt, FaRegStickyNote } from "react-icons/fa";
import { applyLeave } from "../api/leaveApi";
import api from "../api/axios";
import toast from "react-hot-toast";
export default function ApplyLeave() {
    const [form, setForm] = useState({
        startDate: "",
        endDate: "",
        reason: ""
    });

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await applyLeave(form);

            toast.success("Leave applied successfully");

            setForm({
                startDate: "",
                endDate: "",
                reason: ""
            });

        } catch (err) {
            console.error(err);
            toast.error("Failed to apply leave");
        }
    }

    return (

            <div className="max-w-3xl mx-auto">

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-slate-800">
                        Apply for Leave
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Fill in the details below to submit a leave request.
                    </p>

                </div>

                <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10">

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-8"
                    >

                        {/* Start Date */}

                        <div>

                            <label className="font-semibold text-slate-700 mb-2 block">
                                Start Date
                            </label>

                            <div className="flex items-center border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">

                                <FaCalendarAlt className="text-slate-400 mr-3" />

                                <input
                                    type="date"
                                    className="w-full outline-none"
                                    value={form.startDate}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            startDate: e.target.value
                                        })
                                    }
                                    required
                                />

                            </div>

                        </div>

                        {/* End Date */}

                        <div>

                            <label className="font-semibold text-slate-700 mb-2 block">
                                End Date
                            </label>

                            <div className="flex items-center border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">

                                <FaCalendarAlt className="text-slate-400 mr-3" />

                                <input
                                    type="date"
                                    className="w-full outline-none"
                                    value={form.endDate}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            endDate: e.target.value
                                        })
                                    }
                                    required
                                />

                            </div>

                        </div>

                        {/* Reason */}

                        <div>

                            <label className="font-semibold text-slate-700 mb-2 block">
                                Reason
                            </label>

                            <div className="flex border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">

                                <FaRegStickyNote className="text-slate-400 mt-1 mr-3" />

                                <textarea
                                    rows="5"
                                    className="w-full outline-none resize-none"
                                    placeholder="Enter the reason for your leave..."
                                    value={form.reason}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            reason: e.target.value
                                        })
                                    }
                                    required
                                />

                            </div>

                        </div>

                        {/* Button */}

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-4 rounded-xl text-lg"
                        >
                            Apply Leave
                        </button>

                    </form>

                </div>

            </div>
    );
}