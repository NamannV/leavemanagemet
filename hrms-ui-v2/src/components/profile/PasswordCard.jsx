import { useState } from "react";
import { Lock } from "lucide-react";
import { toast } from "react-hot-toast";

import Button from "../ui/Button";
import { changePassword } from "../../api/authApi";

export default function PasswordCard() {

    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: ""
    });

    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (!form.currentPassword.trim()) {
            return toast.error("Current password is required.");
        }

        if (!form.newPassword.trim()) {
            return toast.error("New password is required.");
        }

        if (form.newPassword.length < 6) {
            return toast.error("Password must be at least 6 characters.");
        }

        try {

            setLoading(true);

            const res = await changePassword(form);

            toast.success(res.message);

            setForm({
                currentPassword: "",
                newPassword: ""
            });

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Failed to update password."
            );

        } finally {

            setLoading(false);

        }
    }

    return (

        <form
            onSubmit={handleSubmit}
            className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-sm p-8"
        >

            <h2 className="text-2xl font-bold mb-6">
                Security
            </h2>

            <input
                type="password"
                name="currentPassword"
                placeholder="Current Password"
                value={form.currentPassword}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 mb-4"
            />

            <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                value={form.newPassword}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 p-4 mb-6"
            />

            <Button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2"
            >
                <Lock size={18} />
                {loading ? "Updating..." : "Update Password"}
            </Button>

        </form>

    );
}