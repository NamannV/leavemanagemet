import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        department: "",
        role: "Employee"
    });

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await api.post("/auth/register", form);

            toast.success("Registration successful");
            

            navigate("/login");
        } catch (err) {
            console.error(err);
            toast.error("Login failed");
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-lg w-96 space-y-4"
            >
                <h2 className="text-2xl font-bold text-center">
                    Register
                </h2>

                <input
                    className="w-full border rounded p-3"
                    type="text"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                />

                <input
                    className="w-full border rounded p-3"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <input
                    className="w-full border rounded p-3"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                <input
                    className="w-full border rounded p-3"
                    type="text"
                    placeholder="Department"
                    value={form.department}
                    onChange={(e) =>
                        setForm({ ...form, department: e.target.value })
                    }
                />

                <select
                    className="w-full border rounded p-3"
                    value={form.role}
                    onChange={(e) =>
                        setForm({ ...form, role: e.target.value })
                    }
                >
                    <option value="Employee">Employee</option>
                    <option value="Manager">Manager</option>
                </select>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded"
                >
                    Register
                </button>

                <p className="text-center">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-600 font-semibold"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
}