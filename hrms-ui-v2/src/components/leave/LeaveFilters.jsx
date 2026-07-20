export default function LeaveFilters({

    search,

    setSearch,

    status,

    setStatus

}) {

    return (

        <div className="flex flex-col md:flex-row gap-4 mb-8">

            <input

                placeholder="Search reason..."

                value={search}

                onChange={(e) => setSearch(e.target.value)}

                className="
                    flex-1
                    rounded-xl
                    border
                    p-3
                "

            />

            <select

                value={status}

                onChange={(e) => setStatus(e.target.value)}

                className="
                    rounded-xl
                    border
                    p-3
                "

            >

                <option value="">All</option>

                <option>Pending</option>

                <option>Approved</option>

                <option>Rejected</option>

            </select>

        </div>

    );

}