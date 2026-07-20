import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext"; 
import { useNavigate, Link } from "react-router-dom";

export default function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        try {

            const res = await api.post("/auth/login", {

                email,
                password

            });

            login(res.data);

            if (res.data.role === "Manager")
                navigate("/dashboard");

            else
                navigate("/dashboard");

        }
        catch {

            alert("Invalid credentials");

        }

    }

    return (

        <form onSubmit={handleLogin}>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            <p className="text-center mt-4">
                Don't have an account?{" "}
                <Link to="/register" className="text-blue-600">
                    Register
                </Link>
            </p>

            <button>

                Login

            </button>

        </form>

    );

}