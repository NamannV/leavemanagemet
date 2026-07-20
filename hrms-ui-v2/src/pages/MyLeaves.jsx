import { useEffect, useState } from "react";

import MainLayout from "../components/layout/MainLayout";
import MyLeavesHero from "../components/myLeaves/MyLeavesHero";
import LeaveStats from "../components/myLeaves/LeaveStats";
import LeaveFilters from "../components/myLeaves/LeaveFilters";
import LeaveList from "../components/myLeaves/LeaveList";

import api from "../api/axios";

export default function MyLeaves() {

    const [leaves, setLeaves] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("All");

    useEffect(() => {

        loadLeaves();

    }, []);

    async function loadLeaves() {

        try {

            const res = await api.get("/leave/my");

            setLeaves(res.data);

        }
        catch (err) {

            console.error(err);

        }
        finally {

            setLoading(false);

        }

    }

    return (

        <MainLayout>

            <div className="space-y-8">

                <MyLeavesHero />

                <LeaveStats leaves={leaves} />

                <LeaveFilters
                    search={search}
                    setSearch={setSearch}
                    status={status}
                    setStatus={setStatus}
                />

                <LeaveList
                    leaves={leaves}
                    search={search}
                    status={status}
                />

            </div>

        </MainLayout>

    );

}