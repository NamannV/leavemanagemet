export default function MessageViewer({

    message

}) {

    if (!message)

        return (

            <div className="flex items-center justify-center h-full text-slate-400">

                Select a message

            </div>

        );

    return (

        <div className="bg-white rounded-3xl shadow-sm p-8 h-full">

            <h1 className="text-3xl font-bold">

                {message.subject}

            </h1>

            <p className="text-slate-500 mt-2">

                {new Date(message.createdAt).toLocaleString()}

            </p>

            <hr className="my-6" />

            <div className="leading-8 whitespace-pre-wrap">

                {message.body}

            </div>

        </div>

    );

}