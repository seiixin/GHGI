import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth, latestYear, scopes, totalsByScope, totalMunicipalities }) {
    const totalsMap = Object.fromEntries(
        (totalsByScope || []).map((t) => [t.scope_id, t.total])
    );

    const totalAll = Object.values(totalsMap).reduce((sum, v) => sum + v, 0);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-slate-800">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
                    <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
                        Latest Inventory Year
                    </p>
                    <p className="mt-3 text-3xl font-bold text-slate-800">{latestYear}</p>
                    <p className="mt-2 text-xs text-slate-500">
                        All summaries and visuals are currently showing data for {latestYear}.
                    </p>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
                    <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
                        Total LGUs
                    </p>
                    <p className="mt-3 text-3xl font-bold text-slate-800">{totalMunicipalities}</p>
                    <p className="mt-2 text-xs text-slate-500">
                        Municipalities included in the community-level GHG inventory.
                    </p>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
                    <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
                        Total Emissions
                    </p>
                    <p className="mt-3 text-3xl font-bold text-slate-800">
                        {totalAll.toLocaleString(undefined, { maximumFractionDigits: 0 })}{' '}
                        <span className="text-sm font-medium text-slate-500">tCO₂e</span>
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                        Sum of Scope 1, 2, and 3 emissions across all municipalities.
                    </p>
                </div>
            </div>

        </AuthenticatedLayout>
    );
}
