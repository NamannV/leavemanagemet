import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) return;

        setUser({
            token,
            name: localStorage.getItem("name"),
            email: localStorage.getItem("email"),
            department: localStorage.getItem("department"),
            role: localStorage.getItem("role"),
            employeeId: localStorage.getItem("employeeId"),
        });
    }, []);

    const login = (data) => {
        localStorage.setItem("token", data.token);
        localStorage.setItem("name", data.name);
        localStorage.setItem("email", data.email);
        localStorage.setItem("department", data.department ?? "");
        localStorage.setItem("role", data.role);
        localStorage.setItem("employeeId", data.employeeId);

        setUser(data);
    };

    const logout = () => {
        localStorage.clear();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}