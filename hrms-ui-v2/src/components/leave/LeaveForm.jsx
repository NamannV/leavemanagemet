import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { Send } from "lucide-react";

export default function LeaveForm({ form, setForm }) {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    function handleChange(e) {

        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (!form.startDate) {
            toast.error("Start date is required.");
            return;
        }

        if (!form.endDate) {
            toast.error("End date is required.");
            return;
        }

        if (new Date(form.endDate) < new Date(form.startDate)) {
            toast.error("End date cannot be before start date.");
            return;
        }

        if (!form.reason.trim()) {
            toast.error("Reason is required.");
            return;
        }

        try {

            setLoading(true);

            await api.post("/leave/apply", {
                startDate: form.startDate,
                endDate: form.endDate,
                reason: form.reason
            });

            toast.success("Leave request submitted successfully!");

            navigate("/my-leaves");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to submit leave request."
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-sm p-8 space-y-8"
        >

            <h2 className="text-3xl font-bold">
                Leave Details
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                <div>

                    <label className="block mb-2 font-semibold">
                        Leave Type
                    </label>

                    <select
                        name="leaveType"
                        value={form.leaveType}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-5 py-4"
                    >
                        <option value="">Select Leave Type</option>
                        <option>Annual Leave</option>
                        <option>Sick Leave</option>
                        <option>Casual Leave</option>
                        <option>Work From Home</option>
                    </select>

                </div>

                <div>

                    <label className="block mb-2 font-semibold">
                        Half Day
                    </label>

                    <label className="flex items-center gap-3 mt-4">

                        <input
                            type="checkbox"
                            name="halfDay"
                            checked={form.halfDay}
                            onChange={handleChange}
                        />

                        Half Day Leave

                    </label>

                </div>

                <div>

                    <label className="block mb-2 font-semibold">
                        Start Date
                    </label>

                    <input
                        type="date"
                        name="startDate"
                        value={form.startDate}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-5 py-4"
                    />

                </div>

                <div>

                    <label className="block mb-2 font-semibold">
                        End Date
                    </label>

                    <input
                        type="date"
                        name="endDate"
                        value={form.endDate}
                        onChange={handleChange}
                        className="w-full rounded-2xl border px-5 py-4"
                    />

                </div>

            </div>

            <div>

                <label className="block mb-2 font-semibold">
                    Reason
                </label>

                <textarea
                    rows="5"
                    name="reason"
                    value={form.reason}
                    onChange={handleChange}
                    className="w-full rounded-2xl border px-5 py-4"
                />

            </div>

            <button
                disabled={loading}
                className="flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl hover:bg-blue-700 transition disabled:opacity-50"
            >

                {loading ? (

                    "Submitting..."

                ) : (

                    <>
                        <Send size={18} />
                        Submit Leave Request
                    </>

                )}

            </button>

        </form>

    );

}