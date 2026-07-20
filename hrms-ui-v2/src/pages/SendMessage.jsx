import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/ui/PageHeader";
import ComposeCard from "../components/message/ComposeCard";

export default function SendMessage() {

    return (

        <MainLayout>

            <PageHeader

                title="Compose Message"

                subtitle="Send a message to another employee."

            />

            <div className="grid lg:grid-cols-3 gap-6">

                <div className="lg:col-span-2">

                    <ComposeCard />

                </div>

                <div className="space-y-6">

                    <div className="bg-white rounded-3xl shadow-sm p-6">

                        <h2 className="text-xl font-bold">

                            Tips

                        </h2>

                        <ul className="mt-4 space-y-3 text-slate-600">

                            <li>
                                ✓ Double check the Employee ID.
                            </li>

                            <li>
                                ✓ Keep the subject short.
                            </li>

                            <li>
                                ✓ Use professional language.
                            </li>

                            <li>
                                ✓ Messages are stored permanently.
                            </li>

                        </ul>

                    </div>

                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-6">

                        <h2 className="text-2xl font-bold">

                            HR Notice

                        </h2>

                        <p className="mt-3">

                            Use this feature for official HR communication only.

                        </p>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

}