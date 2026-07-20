import { useState } from "react";

import MainLayout from "../components/layout/MainLayout";
import LeaveHero from "../components/leave/LeaveHero";
import LeaveBalanceCard from "../components/leave/LeaveBalanceCard";
import LeaveSummary from "../components/leave/LeaveSummary";
import LeaveForm from "../components/leave/LeaveForm";
import LeaveInsights from "../components/leave/LeaveInsights";

export default function ApplyLeave() {

    const [form, setForm] = useState({

        leaveType: "",

        startDate: "",

        endDate: "",

        halfDay: false,

        reason: ""

    });

    return (

        <MainLayout>

            <div className="space-y-8">

                <LeaveHero />

                <div className="grid xl:grid-cols-2 gap-8">

                    <LeaveBalanceCard />

                    <LeaveSummary form={form} />

                </div>

                <LeaveForm
                    form={form}
                    setForm={setForm}
                />

                <LeaveInsights />

            </div>

        </MainLayout>

    );

}