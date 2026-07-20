import { getProfile } from "../api/profileApi";
import { useState, useEffect } from "react";

import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/ui/PageHeader";

import ProfileCard from "../components/profile/ProfileCard";
import AccountCard from "../components/profile/AccountCard";
import PasswordCard from "../components/profile/PasswordCard";
import ProfileStats from "../components/profile/ProfileStats";

export default function Profile() {

    const [user, setUser] = useState(null);

    useEffect(() => {
        loadProfile();
    }, []);

    async function loadProfile() {
        try {
            const data = await getProfile();
            console.log("Profile:", data);
            setUser(data);
        } catch (err) {
            console.error(err);
        }
    }
    return (

        <MainLayout>

            <PageHeader

                title="My Profile"

                subtitle="Manage your account information."

            />
            <ProfileStats />
            <div className="grid xl:grid-cols-3 gap-8">

                <div>

                    <ProfileCard user={user} />

                </div>

                <div className="xl:col-span-2 space-y-8">

                    <AccountCard user={user} />

                    <PasswordCard />

                </div>

            </div>

        </MainLayout>

    );

}