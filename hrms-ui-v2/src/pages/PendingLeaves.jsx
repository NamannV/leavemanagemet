import { useEffect, useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";

import LeaveFilters from "../components/leave/LeaveFilters";
import LeaveTable from "../components/leave/LeaveTable";

import {
    getPendingLeaves,
    approveLeave,
    rejectLeave
} from "../api/leaveApi";

export default function PendingLeaves() {

    const [loading, setLoading] = useState(true);

    const [leaves, setLeaves] = useState([]);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    useEffect(() => {

        console.log("LEAVES STATE:", leaves);
    }, [leaves]);

    async function loadLeaves() {

        try {
            const data = await getPendingLeaves();
            console.log("API DATA:", data);

            setLeaves(data);

        }

        catch (err) {

            console.error(err);

            toast.error("Unable to load leave requests.");

        }

        finally {

            setLoading(false);

        }

    }

    async function handleApprove(id) {

        try {

            await approveLeave(id);

            toast.success("Leave approved.");

            loadLeaves();

        }

        catch {

            toast.error("Approval failed.");

        }

    }

    async function handleReject(id) {

        try {

            await rejectLeave(id);

            toast.success("Leave rejected.");

            loadLeaves();

        }

        catch {

            toast.error("Rejection failed.");

        }

    }

    const filteredLeaves = useMemo(() => {

        return leaves.filter(leave => {

            const employee =
                leave.employeeName
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

            const reason =
                leave.reason
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

            const searchMatch = employee || reason;

            const statusMatch =
                status === ""
                    ? true
                    : leave.status === status;

            return searchMatch && statusMatch;

        });

    }, [leaves, search, status]);

    const pending =
        leaves.filter(x => x.status === "Pending").length;

    const approved =
        leaves.filter(x => x.status === "Approved").length;

    const rejected =
        leaves.filter(x => x.status === "Rejected").length;

    return (

        <MainLayout>

            <PageHeader

                title="Pending Leave Requests"

                subtitle="Approve or reject employee leave requests."

            />

            <div className="grid md:grid-cols-3 gap-5 mb-8">

                <div className="bg-amber-100 rounded-2xl p-6">

                    <h2 className="text-4xl font-bold">

                        {pending}

                    </h2>

                    <p className="mt-2">

                        Pending

                    </p>

                </div>

                <div className="bg-green-100 rounded-2xl p-6">

                    <h2 className="text-4xl font-bold">

                        {approved}

                    </h2>

                    <p className="mt-2">

                        Approved

                    </p>

                </div>

                <div className="bg-red-100 rounded-2xl p-6">

                    <h2 className="text-4xl font-bold">

                        {rejected}

                    </h2>

                    <p className="mt-2">

                        Rejected

                    </p>

                </div>

            </div>

            <LeaveFilters

                search={search}

                setSearch={setSearch}

                status={status}

                setStatus={setStatus}

            />

            {loading ? (

                <Loader />

            ) : filteredLeaves.length === 0 ? (

                <EmptyState

                    title="No Leave Requests"

                    subtitle="Everything is up to date."

                />

            ) : (

                        <div className="bg-white p-6 rounded-xl">
                            <pre>{JSON.stringify(filteredLeaves, null, 2)}</pre>
                        </div>

            )}

        </MainLayout>

    );

}