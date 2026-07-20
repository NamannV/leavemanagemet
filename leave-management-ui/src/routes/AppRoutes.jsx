import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import ApplyLeave from "../pages/ApplyLeave";
import MyLeaves from "../pages/MyLeaves";
import PendingLeaves from "../pages/PendingLeaves";
import Inbox from "../pages/Inbox";
import SendMessage from "../pages/SendMessage";
import SentMessages from "../pages/SentMessages";
import Profile from "../pages/Profile";

import ProtectedRoute from "../components/ProtectedRoute";
import MainLayout from "../layouts/MainLayout";

function Layout() {
    return (
        <ProtectedRoute>
            <MainLayout>
                <Outlet />
            </MainLayout>
        </ProtectedRoute>
    );
}

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<Layout />}>

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/apply-leave" element={<ApplyLeave />} />

                <Route path="/my-leaves" element={<MyLeaves />} />

                <Route path="/pending-leaves" element={<PendingLeaves />} />

                <Route path="/inbox" element={<Inbox />} />

                <Route path="/send-message" element={<SendMessage />} />

                <Route path="/sent-messages" element={<SentMessages />} />

                <Route path="/profile" element={<Profile />} />

            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}