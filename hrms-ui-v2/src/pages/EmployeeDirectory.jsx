import { useEffect, useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import { toast } from "react-hot-toast";

import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import EmptyState from "../components/ui/EmptyState";

import { getEmployees } from "../api/employeeApi";

export default function EmployeeDirectory() {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadEmployees();
    }, []);

    async function loadEmployees() {
        try {
            const data = await getEmployees();
            setEmployees(data);
        }
        catch {
            toast.error("Unable to load employees.");
        }
        finally {
            setLoading(false);
        }
    }

    const filtered = useMemo(() => {
        return employees.filter(emp =>
            emp.name.toLowerCase().includes(search.toLowerCase()) ||
            emp.email.toLowerCase().includes(search.toLowerCase()) ||
            emp.employeeId.toLowerCase().includes(search.toLowerCase()) ||
            emp.department.toLowerCase().includes(search.toLowerCase())
        );
    }, [employees, search]);

    return (
        <MainLayout>

            <PageHeader
                title="Employee Directory"
                subtitle="View all registered employees."
            />

            <div className="relative mb-8">

                <Search
                    size={20}
                    className="absolute left-4 top-4 text-slate-400"
                />

                <input
                    placeholder="Search employees..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 border rounded-2xl bg-white outline-none focus:border-blue-600"
                />

            </div>

            {loading ? (

                <Loader />

            ) : filtered.length === 0 ? (

                <EmptyState
                    title="No Employees"
                    subtitle="No employees found."
                />

            ) : (

                <>
                    <p className="mb-6 text-slate-500">
                        Total Employees: <strong>{filtered.length}</strong>
                    </p>

                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {filtered.map(emp => (

                            <EmployeeCard
                                key={emp.id}
                                employee={emp}
                            />

                        ))}

                    </div>

                </>

            )}

        </MainLayout>
    );
}

function EmployeeCard({ employee }) {

    return (

        <div className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition p-6">

            <div className="flex items-center gap-4">

                <div className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-2xl">

                    {employee.name.charAt(0)}

                </div>

                <div>

                    <h2 className="font-bold text-xl">
                        {employee.name}
                    </h2>

                    <p className="text-slate-500">
                        {employee.employeeId}
                    </p>

                </div>

            </div>

            <div className="mt-6 space-y-3">

                <Row title="Email" value={employee.email} />
                <Row title="Department" value={employee.department} />
                <Row title="Role" value={employee.role} />

            </div>

            <div className="mt-6 flex justify-end">

                <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold flex items-center gap-2">

                    <Users size={16} />

                    {employee.role}

                </span>

            </div>

        </div>

    );
}

function Row({ title, value }) {

    return (

        <div className="flex justify-between">

            <span className="text-slate-500">
                {title}
            </span>

            <span className="font-semibold">
                {value}
            </span>

        </div>

    );

}