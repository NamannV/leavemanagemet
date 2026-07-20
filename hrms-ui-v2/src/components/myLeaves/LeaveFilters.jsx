import { Search } from "lucide-react";

const filters = [

    "All",

    "Pending",

    "Approved",

    "Rejected"

];

export default function LeaveFilters({

    search,

    setSearch,

    status,

    setStatus,

    sort,

    setSort

}) {

    return (

        <div className="space-y-6">

            {/* Search */}

            <div className="relative">

                <Search

                    size={20}

                    className="

                        absolute

                        left-5

                        top-1/2

                        -translate-y-1/2

                        text-slate-400

                    "

                />

                <input

                    type="text"

                    placeholder="Search leave requests..."

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                    className="

                        w-full

                        rounded-2xl

                        border

                        border-slate-300

                        bg-white/80

                        backdrop-blur-xl

                        pl-14

                        pr-5

                        py-4

                        shadow-sm

                        focus:ring-4

                        focus:ring-blue-100

                        focus:border-blue-500

                        transition

                    "

                />

            </div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                {/* Filter Chips */}

                <div className="flex flex-wrap gap-3">

                    {filters.map(item => (

                        <button

                            key={item}

                            onClick={() => setStatus(item)}

                            className={`

                                px-5

                                py-2.5

                                rounded-full

                                font-semibold

                                transition

                                ${status === item

                                    ?

                                    "bg-blue-600 text-white shadow-lg"

                                    :

                                    "bg-white border border-slate-300 hover:bg-slate-100"}

                            `}

                        >

                            {item}

                        </button>

                    ))}

                </div>

                {/* Sort */}

                <select

                    value={sort}

                    onChange={(e) => setSort(e.target.value)}

                    className="

                        rounded-xl

                        border

                        border-slate-300

                        bg-white

                        px-5

                        py-3

                        focus:ring-2

                        focus:ring-blue-500

                    "

                >

                    <option value="latest">

                        Latest First

                    </option>

                    <option value="oldest">

                        Oldest First

                    </option>

                    <option value="duration">

                        Duration

                    </option>

                </select>

            </div>

        </div>

    );

}