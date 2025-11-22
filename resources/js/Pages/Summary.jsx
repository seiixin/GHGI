import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function Summary({ auth, latestYear, table, grandTotal }) {
    const pieCanvasRef = useRef(null);
    const pieChartRef = useRef(null);

    const lineCanvasRef = useRef(null);
    const lineChartRef = useRef(null);

    // ----- PIE CHART: Emission by Scope -----
    useEffect(() => {
        const canvas = pieCanvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        if (pieChartRef.current) {
            pieChartRef.current.destroy();
        }

        const labels = table.map((row) => row.scope);
        const data = table.map((row) => row.proportion || 0);

        pieChartRef.current = new Chart(ctx, {
            type: "pie",
            data: {
                labels,
                datasets: [
                    {
                        data,
                        backgroundColor: [
                            "#2563EB", // blue
                            "#22C55E", // green
                            "#F97316", // orange
                            "#6366F1", // indigo
                            "#EC4899", // pink
                            "#0EA5E9", // sky
                        ],
                    },
                ],
            },
            options: {
                plugins: {
                    legend: {
                        position: "bottom",
                    },
                },
            },
        });

        return () => {
            if (pieChartRef.current) {
                pieChartRef.current.destroy();
            }
        };
    }, [table]);

    // ----- LINE CHART: Emission Trends (demo data) -----
    useEffect(() => {
        const canvas = lineCanvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");

        if (lineChartRef.current) {
            lineChartRef.current.destroy();
        }

        // TODO: Replace these demo values with real trend data from your backend
        const trendPoints = [
            { year: 2010, value: 180 },
            { year: 2011, value: 240 },
            { year: 2012, value: 320 },
            { year: 2013, value: 370 },
            { year: 2014, value: 410 },
            { year: 2015, value: 450 },
            { year: 2016, value: 500 },
            { year: 2017, value: 540 },
            { year: 2018, value: 580 },
            { year: 2019, value: 620 },
            { year: 2020, value: 690 },
        ];

        const labels = trendPoints.map((p) => p.year.toString());
        const data = trendPoints.map((p) => p.value);

        lineChartRef.current = new Chart(ctx, {
            type: "line",
            data: {
                labels,
                datasets: [
                    {
                        label: "Total Emissions (ktCO₂e)",
                        data,
                        borderWidth: 2,
                        borderColor: "#2563EB",
                        pointRadius: 3,
                        pointHoverRadius: 4,
                        tension: 0.3,
                        fill: false,
                    },
                ],
            },
            options: {
                plugins: {
                    legend: {
                        display: false,
                    },
                },
                scales: {
                    x: {
                        grid: {
                            display: false,
                        },
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 100,
                        },
                    },
                },
            },
        });

        return () => {
            if (lineChartRef.current) {
                lineChartRef.current.destroy();
            }
        };
    }, []);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold text-slate-800">
                    GHG Emission Summary
                </h2>
            }
        >
            <Head title="GHG Summary" />

            <p className="text-sm text-slate-600 max-w-3xl">
                This page summarizes community-level greenhouse gas emissions by
                scope for the year{" "}
                <span className="font-semibold">{latestYear}</span>. Values are
                illustrative demo data seeded into the system and can be
                replaced with official results later.
            </p>

            <div className="mt-6 space-y-6">
                {/* TABLE CARD */}
                <div className="overflow-hidden rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
                    <table className="w-full border-collapse text-sm">
                        <thead>
                            <tr className="bg-slate-50 text-slate-600">
                                <th className="border border-slate-200 px-3 py-2 text-left">
                                    Scope
                                </th>
                                <th className="border border-slate-200 px-3 py-2 text-left">
                                    Description
                                </th>
                                <th className="border border-slate-200 px-3 py-2 text-right">
                                    Emissions (tCO₂e)
                                </th>
                                <th className="border border-slate-200 px-3 py-2 text-right">
                                    Proportion
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {table.map((row, idx) => (
                                <tr key={idx} className="text-slate-700">
                                    <td className="border border-slate-200 px-3 py-2">
                                        {row.scope}
                                    </td>
                                    <td className="border border-slate-200 px-3 py-2 text-xs">
                                        {row.description || "—"}
                                    </td>
                                    <td className="border border-slate-200 px-3 py-2 text-right">
                                        {row.total.toLocaleString(undefined, {
                                            maximumFractionDigits: 0,
                                        })}
                                    </td>
                                    <td className="border border-slate-200 px-3 py-2 text-right">
                                        {row.proportion.toFixed(2)}%
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="bg-slate-50 font-semibold text-slate-800">
                                <td
                                    colSpan={2}
                                    className="border border-slate-200 px-3 py-2 text-left"
                                >
                                    Total emissions
                                </td>
                                <td className="border border-slate-200 px-3 py-2 text-right">
                                    {grandTotal.toLocaleString(undefined, {
                                        maximumFractionDigits: 0,
                                    })}
                                </td>
                                <td className="border border-slate-200 px-3 py-2 text-right">
                                    100%
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                {/* TWO-CHART LAYOUT */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* LINE CHART */}
                    <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100 flex flex-col">
                        <h3 className="text-sm font-semibold tracking-[0.2em] text-slate-500 uppercase">
                            Emission Trends
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                            Total emissions over time (demo values).
                        </p>
                        <div className="mt-4 h-72 w-full">
                            <canvas ref={lineCanvasRef} />
                        </div>
                    </div>

                    {/* PIE CHART */}
                    <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100 flex flex-col items-center">
                        <h3 className="text-sm font-semibold tracking-[0.2em] text-slate-500 uppercase">
                            Emission by Scope
                        </h3>
                        <div className="mt-4 h-72 w-72">
                            <canvas ref={pieCanvasRef} />
                        </div>
                        <p className="mt-4 text-xs text-slate-500 text-center">
                            Scope 1, Scope 2, and Scope 3 emissions as a share
                            of total GHG emissions.
                        </p>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
