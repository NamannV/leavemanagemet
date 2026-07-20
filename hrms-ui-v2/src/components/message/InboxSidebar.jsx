export default function InboxSidebar({

    unread,

    total

}) {

    return (

        <div className="bg-white rounded-3xl shadow-sm p-6">

            <h2 className="text-xl font-bold">

                Mailbox

            </h2>

            <div className="mt-6 space-y-5">

                <div className="flex justify-between">

                    <span>Total</span>

                    <span>{total}</span>

                </div>

                <div className="flex justify-between">

                    <span>Unread</span>

                    <span className="font-bold text-blue-600">

                        {unread}

                    </span>

                </div>

            </div>

        </div>

    );

}