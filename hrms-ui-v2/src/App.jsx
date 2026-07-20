import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import ApplyLeave from "./pages/ApplyLeave";
import MyLeaves from "./pages/MyLeaves";
import Inbox from "./pages/Inbox";
import SendMessage from "./pages/SendMessage";
import SentMessages from "./pages/SentMessages";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./routes/ProtectedRoute";
import PendingLeaves from "./pages/manager/PendingLeaves";
import EmployeeDirectory from "./pages/EmployeeDirectory";
export default function App() {

    return (

        <Routes>

            {/* Public Routes */}

            <Route
                path="/"
                element={<Navigate to="/login" replace />}
            />
            <Route
                path="/pending-leaves"
                element={
                    <ProtectedRoute>
                        <PendingLeaves />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/login"
                element={<Login />}
            />
            <Route

                path="/register"

                element={<Register />}

            />

            {/* Protected Routes */}

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/apply-leave"
                element={
                    <ProtectedRoute>
                        <ApplyLeave />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/my-leaves"
                element={
                    <ProtectedRoute>
                        <MyLeaves />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/employees"
                element={
                    <ProtectedRoute roles={["Manager"]}>
                        <EmployeeDirectory />
                    </ProtectedRoute>
                }
            />
            

            <Route
                path="/inbox"
                element={
                    <ProtectedRoute>
                        <Inbox />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/send-message"
                element={
                    <ProtectedRoute>
                        <SendMessage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/sent-messages"
                element={
                    <ProtectedRoute>
                        <SentMessages />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />

            {/* Catch all unknown routes */}

            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />

        </Routes>

    );

}