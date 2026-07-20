import { FaUserCircle, FaEnvelope, FaBuilding, FaIdBadge, FaUserTag } from "react-icons/fa";

export default function Profile() {

    const name = localStorage.getItem("name");
    const email = localStorage.getItem("email");
    const role = localStorage.getItem("role");
    const employeeId = localStorage.getItem("employeeId");
    const department = localStorage.getItem("department");

    return (

        <div className="max-w-5xl mx-auto">

            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-10 text-white shadow-xl">

                <div className="flex items-center gap-6">

                    <FaUserCircle size={90} />

                    <div>

                        <h1 className="text-4xl font-bold">
                            {name}
                        </h1>

                        <p className="text-blue-100 text-lg mt-2">
                            {role}
                        </p>

                    </div>

                </div>

            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <div className="flex items-center gap-3 mb-2">

                        <FaEnvelope className="text-blue-600" />

                        <h2 className="font-bold">
                            Email
                        </h2>

                    </div>

                    <p>{email}</p>

                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <div className="flex items-center gap-3 mb-2">

                        <FaBuilding className="text-green-600" />

                        <h2 className="font-bold">
                            Department
                        </h2>

                    </div>

                    <p>{department || "Not Assigned"}</p>

                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <div className="flex items-center gap-3 mb-2">

                        <FaUserTag className="text-purple-600" />

                        <h2 className="font-bold">
                            Role
                        </h2>

                    </div>

                    <p>{role}</p>

                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <div className="flex items-center gap-3 mb-2">

                        <FaIdBadge className="text-orange-600" />

                        <h2 className="font-bold">
                            Employee ID
                        </h2>

                    </div>

                    <p>{employeeId}</p>

                </div>

            </div>

            <div className="mt-8">

                <button className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-xl font-semibold shadow-lg">

                    Edit Profile

                </button>

            </div>

        </div>

    );

}