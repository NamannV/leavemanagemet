import { useEffect, useState } from "react";

import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";

import DashboardHero from "../components/dashboard/DashboardHero";
import StatsGrid from "../components/dashboard/StatsGrid";
import LeaveStatusChart from "../components/dashboard/charts/LeaveStatusChart";
import MonthlyTrendChart from "../components/dashboard/charts/MonthlyTrendChart";
import DepartmentChart from "../components/dashboard/charts/DepartmentChart";

import QuickActions from "../components/dashboard/QuickActions";
import RecentActivity from "../components/dashboard/RecentActivity";
import Notifications from "../components/dashboard/Notifications";
import LeaveChart from "../components/dashboard/LeaveChart";
import ManagerWidgets from "../components/dashboard/ManagerWidgets";

import { getDashboard } from "../api/dashboardApi";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {

    const { user } = useAuth();

    const [dashboard, setDashboard] = useState({

        cards: {
            pendingLeaves: 0,
            approvedLeaves: 0,
            rejectedLeaves: 0,
            unreadMessages: 0,
            totalEmployees: 0
        },

        monthlyTrend: [],

        recentActivity: [],

        notifications: []

    });

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            setLoading(true);

            setError("");

            const data = await getDashboard();

            setDashboard(data);

        }

        catch (err) {

            console.error(err);

            setError("Unable to load dashboard.");

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <MainLayout>

                <DashboardHero />

                <div className="mt-8">

                    <Loader />

                </div>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            <DashboardHero />

            <PageHeader

                title="Dashboard"

                subtitle={`Welcome back, ${user?.name || "Employee"} 👋`}

            />

            {error && (

                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mt-6">

                    {error}

                </div>

            )}

            <StatsGrid
                dashboard={dashboard.cards}
            />

            <div className="mt-10">

                <QuickActions />

            </div>

            <div className="grid xl:grid-cols-2 gap-8 mt-10">

                <LeaveStatusChart dashboard={dashboard.cards} />

                <MonthlyTrendChart
                    data={dashboard.monthlyTrend || []}
                />

            </div>

            <div className="grid lg:grid-cols-2 gap-8 mt-8">

                <LeaveChart
                    pending={dashboard.cards?.pendingLeaves ?? 0}
                    approved={dashboard.cards?.approvedLeaves ?? 0}
                    rejected={dashboard.cards?.rejectedLeaves ?? 0}
                />

                <RecentActivity
                    activities={dashboard.recentActivity || []}
                />

            </div>

            <div className="mt-8">
                <Notifications
                    notifications={dashboard.notifications || []}
                />

            </div>

            {user?.role === "Manager" && (

                <>

                    <div className="mt-10">

                        <ManagerWidgets />

                    </div>

                    <div className="mt-10">

                        <DepartmentChart />

                    </div>

                </>

            )}

        </MainLayout>

    );

}