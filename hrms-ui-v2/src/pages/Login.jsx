import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import { Link } from "react-router-dom";
export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            setLoading(true);

            const { data } = await api.post("/auth/login", {

                email,

                password

            });

            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);

            localStorage.setItem(
                "user",
                JSON.stringify({
                    id: data.employeeId,
                    name: data.name,
                    email: data.email,
                    role: data.role
                })
            );

            localStorage.setItem(

                "user",

                JSON.stringify({

                    id: data.employeeId,

                    name: data.name,

                    email: data.email,

                    role: data.role

                })

            );

            toast.success(data.message);

            navigate("/dashboard");

        }

        catch (err) {
            console.log(err.response?.data);

            const message =
                err.response?.data?.message ||
                err.response?.data?.title ||
                "Login failed";

            toast.error(message);
        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 flex items-center justify-center p-6">

            <form

                onSubmit={handleSubmit}

                className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md"

            >

                <h1 className="text-4xl font-bold mb-3">

                    HRMS Login

                </h1>

                <p className="text-slate-500 mb-8">

                    Sign in to continue

                </p>

                <div className="space-y-5">

                    <input

                        type="email"

                        placeholder="Email"

                        value={email}

                        onChange={(e) => setEmail(e.target.value)}

                        className="w-full border rounded-xl p-4"

                    />

                    <input

                        type="password"

                        placeholder="Password"

                        value={password}

                        onChange={(e) => setPassword(e.target.value)}

                        className="w-full border rounded-xl p-4"

                    />
                    <p className="text-center mt-6">

                        Don't have an account?

                        <Link

                            to="/register"

                            className="text-blue-600 ml-2 font-semibold"

                        >

                            Register

                        </Link>

                    </p>

                    <button

                        disabled={loading}

                        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 font-semibold transition"

                    >

                        {loading ? "Signing In..." : "Sign In"}

                    </button>

                </div>

            </form>

        </div>

    );

}