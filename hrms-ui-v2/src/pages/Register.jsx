import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { User, Mail, Lock, Building2, Briefcase } from "lucide-react";

import api from "../api/axios";

export default function Register() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        department: "",
        role: "Employee"
    });

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (
            !form.name ||
            !form.email ||
            !form.password ||
            !form.department
        ) {

            toast.error("Please fill all fields.");

            return;

        }

        if (form.password !== form.confirmPassword) {

            toast.error("Passwords do not match.");

            return;

        }

        try {

            setLoading(true);

            await api.post("/auth/register", {

                name: form.name,

                email: form.email,

                password: form.password,

                department: form.department,

                role: form.role

            });

            toast.success("Registration successful!");

            navigate("/login");

        }

        catch (err) {

            let message = "Registration failed.";

            if (typeof err.response?.data === "string") {

                message = err.response.data;

            }

            else if (err.response?.data?.message) {

                message = err.response.data.message;

            }

            else if (err.response?.data?.errors) {

                const firstKey = Object.keys(err.response.data.errors)[0];

                message = err.response.data.errors[firstKey][0];

            }

            toast.error(message);

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 flex items-center justify-center p-6">

            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-10">

                <h1 className="text-4xl font-bold mb-2">

                    Create Account

                </h1>

                <p className="text-slate-500 mb-8">

                    Register a new employee

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <Input
                        icon={<User size={18} />}
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                    />

                    <Input
                        icon={<Mail size={18} />}
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <Input
                        icon={<Lock size={18} />}
                        name="password"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <Input
                        icon={<Lock size={18} />}
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                    />

                    <div className="relative">

                        <Building2
                            size={18}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <select
                            name="department"
                            value={form.department}
                            onChange={handleChange}
                            className="w-full border rounded-xl py-4 pl-12 pr-4"
                        >

                            <option value="">Select Department</option>

                            <option>Human Resources</option>

                            <option>Finance</option>

                            <option>Engineering</option>

                            <option>Marketing</option>

                            <option>Sales</option>

                            <option>Operations</option>

                        </select>

                    </div>

                    <div className="relative">

                        <Briefcase
                            size={18}
                            className="absolute left-4 top-4 text-slate-400"
                        />

                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            className="w-full border rounded-xl py-4 pl-12 pr-4"
                        >

                            <option>Employee</option>

                            <option>Manager</option>

                        </select>

                    </div>

                    <button

                        disabled={loading}

                        className="w-full bg-blue-600 hover:bg-blue-700 transition text-white rounded-xl py-4 font-semibold"

                    >

                        {loading ? "Creating Account..." : "Register"}

                    </button>

                </form>

                <p className="text-center mt-8">

                    Already have an account?

                    <Link

                        to="/login"

                        className="text-blue-600 ml-2 font-semibold"

                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

}

function Input({

    icon,

    ...props

}) {

    return (

        <div className="relative">

            <div className="absolute left-4 top-4 text-slate-400">

                {icon}

            </div>

            <input

                {...props}

                className="w-full border rounded-xl py-4 pl-12 pr-4"

            />

        </div>

    );

}