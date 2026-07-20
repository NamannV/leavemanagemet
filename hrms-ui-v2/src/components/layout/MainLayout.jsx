import { useState } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import FloatingButton from "../ui/FloatingButton";

export default function MainLayout({

    children

}) {

    const [open, setOpen] = useState(false);

    return (

        <div className="min-h-screen bg-slate-100">

            <div className="flex">

                <div className="hidden lg:block">

                    <Sidebar />

                </div>

                {open && (

                    <div className="fixed inset-0 z-40 lg:hidden">

                        <div

                            className="absolute inset-0 bg-black/50"

                            onClick={() => setOpen(false)}

                        />

                        <div className="relative w-72 h-full">

                            <Sidebar />

                        </div>

                    </div>

                )}

                <div className="flex-1 min-h-screen">

                    <Navbar

                        onMenuClick={() => setOpen(true)}

                    />
                    <FloatingButton />

                    <main className="p-8">

                        {children}

                    </main>

                </div>

            </div>

        </div>

    );

}