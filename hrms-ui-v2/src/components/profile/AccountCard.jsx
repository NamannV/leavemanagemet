export default function AccountCard({ user }) {

    return (

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-sm p-8">

            <h2 className="text-2xl font-bold mb-8">

                Personal Information

            </h2>

            <div className="grid md:grid-cols-2 gap-8">

                <Info
                    title="Full Name"
                    value={user?.name}
                />

                <Info
                    title="Email"
                    value={user?.email}
                />

                <Info
                    title="Department"
                    value={user?.department}
                />

                <Info
                    title="Role"
                    value={user?.role}
                />

                <Info
                    title="Employee ID"
                    value={user?.employeeId}
                />

                

            </div>

        </div>

    );

}

function Info({ title, value }) {

    return (

        <div>

            <label className="text-slate-500 text-sm">

                {title}

            </label>

            <div
                className="
                    mt-2
                    border
                    rounded-xl
                    p-4
                    bg-slate-50
                    font-semibold
                "
            >

                {value || "-"}

            </div>

        </div>

    );

}