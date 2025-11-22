import { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";

export default function EmissionSettings({
    auth,
    municipalities,
    sectors,
    emissions,
    filters,
    flash,
}) {
    const [filterMunicipality, setFilterMunicipality] = useState(
        filters?.municipality_id ?? ""
    );
    const [filterYear, setFilterYear] = useState(filters?.year ?? "");

    const [newEmission, setNewEmission] = useState({
        municipality_id: "",
        sector_id: "",
        year: "",
        emission: "",
    });

    const [editing, setEditing] = useState(null); // { id, municipality_id, sector_id, year, emission }

    const applyFilters = (e) => {
        e.preventDefault();
        router.get(
            "/emission-settings",
            {
                municipality_id: filterMunicipality || undefined,
                year: filterYear || undefined,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const resetFilters = () => {
        setFilterMunicipality("");
        setFilterYear("");
        router.get(
            "/emission-settings",
            {},
            {
                preserveState: false,
                replace: true,
            }
        );
    };

    const handleCreateEmission = (e) => {
        e.preventDefault();
        router.post(
            "/emission-settings",
            {
                ...newEmission,
            },
            {
                preserveScroll: true,
                onSuccess: () =>
                    setNewEmission({
                        municipality_id: "",
                        sector_id: "",
                        year: "",
                        emission: "",
                    }),
            }
        );
    };

    const handleSaveEdit = (e) => {
        e.preventDefault();
        if (!editing) return;

        router.put(
            `/emission-settings/${editing.id}`,
            {
                municipality_id: editing.municipality_id,
                sector_id: editing.sector_id,
                year: editing.year,
                emission: editing.emission,
            },
            {
                preserveScroll: true,
                onSuccess: () => setEditing(null),
            }
        );
    };

    const handleDelete = (id) => {
        if (!window.confirm("Delete this emission record?")) return;

        router.delete(`/emission-settings/${id}`, {
            preserveScroll: true,
        });
    };

    const getMunicipalityName = (id) =>
        municipalities.find((m) => m.id === id)?.name || "—";

    const getSectorName = (id) =>
        sectors.find((s) => s.id === id)?.name || "—";

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold text-slate-800">
                    Emission Settings
                </h2>
            }
        >
            <Head title="Emission Settings" />

            {flash && flash.success && (
                <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                    {flash.success}
                </div>
            )}

            {flash && flash.error && (
                <div className="mb-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                    {flash.error}
                </div>
            )}

            <div className="mb-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <form
                    onSubmit={applyFilters}
                    className="flex flex-wrap items-end gap-3 text-sm"
                >
                    <div className="flex flex-col">
                        <label className="mb-1 text-xs font-medium text-slate-600">
                            Municipality
                        </label>
                        <select
                            className="min-w-[160px] rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                            value={filterMunicipality}
                            onChange={(e) =>
                                setFilterMunicipality(e.target.value)
                            }
                        >
                            <option value="">All</option>
                            {municipalities.map((m) => (
                                <option key={m.id} value={m.id}>
                                    {m.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-1 text-xs font-medium text-slate-600">
                            Year
                        </label>
                        <input
                            type="number"
                            className="w-28 rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                            value={filterYear}
                            onChange={(e) =>
                                setFilterYear(e.target.value)
                            }
                            placeholder="e.g. 2020"
                        />
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                        >
                            Apply Filters
                        </button>
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200"
                        >
                            Reset
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
                {/* Emissions table */}
                <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Sector Emissions
                    </h3>

                    <div className="overflow-x-auto rounded-md border border-slate-200">
                        <table className="min-w-full text-xs sm:text-sm">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                        Municipality
                                    </th>
                                    <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                        Sector
                                    </th>
                                    <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                        Year
                                    </th>
                                    <th className="px-3 py-2 text-right font-semibold text-slate-600">
                                        Emission (tCO2e)
                                    </th>
                                    <th className="px-3 py-2 text-right font-semibold text-slate-600">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {emissions.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-3 py-4 text-center text-slate-500"
                                        >
                                            No emission records found for the
                                            selected filters.
                                        </td>
                                    </tr>
                                )}

                                {emissions.map((e) => {
                                    const isEditing =
                                        editing && editing.id === e.id;

                                    if (isEditing) {
                                        return (
                                            <tr
                                                key={e.id}
                                                className="border-t border-slate-100 bg-slate-50 text-slate-700"
                                            >
                                                <td className="px-3 py-2">
                                                    <select
                                                        className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-xs"
                                                        value={
                                                            editing.municipality_id
                                                        }
                                                        onChange={(ev) =>
                                                            setEditing(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    municipality_id:
                                                                        ev
                                                                            .target
                                                                            .value,
                                                                })
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Select...
                                                        </option>
                                                        {municipalities.map(
                                                            (m) => (
                                                                <option
                                                                    key={m.id}
                                                                    value={
                                                                        m.id
                                                                    }
                                                                >
                                                                    {m.name}
                                                                </option>
                                                            )
                                                        )}
                                                    </select>
                                                </td>
                                                <td className="px-3 py-2">
                                                    <select
                                                        className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-xs"
                                                        value={
                                                            editing.sector_id
                                                        }
                                                        onChange={(ev) =>
                                                            setEditing(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    sector_id:
                                                                        ev
                                                                            .target
                                                                            .value,
                                                                })
                                                            )
                                                        }
                                                    >
                                                        <option value="">
                                                            Select...
                                                        </option>
                                                        {sectors.map(
                                                            (s) => (
                                                                <option
                                                                    key={s.id}
                                                                    value={
                                                                        s.id
                                                                    }
                                                                >
                                                                    {s.name}
                                                                </option>
                                                            )
                                                        )}
                                                    </select>
                                                </td>
                                                <td className="px-3 py-2">
                                                    <input
                                                        type="number"
                                                        className="w-20 rounded-md border border-slate-300 px-2 py-1.5 text-xs"
                                                        value={editing.year}
                                                        onChange={(ev) =>
                                                            setEditing(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    year: ev
                                                                        .target
                                                                        .value,
                                                                })
                                                            )
                                                        }
                                                    />
                                                </td>
                                                <td className="px-3 py-2 text-right">
                                                    <input
                                                        type="number"
                                                        step="0.01"
                                                        className="w-28 rounded-md border border-slate-300 px-2 py-1.5 text-xs text-right"
                                                        value={
                                                            editing.emission
                                                        }
                                                        onChange={(ev) =>
                                                            setEditing(
                                                                (prev) => ({
                                                                    ...prev,
                                                                    emission:
                                                                        ev
                                                                            .target
                                                                            .value,
                                                                })
                                                            )
                                                        }
                                                    />
                                                </td>
                                                <td className="px-3 py-2 text-right">
                                                    <button
                                                        onClick={handleSaveEdit}
                                                        className="mr-2 rounded-md bg-emerald-600 px-2 py-1 text-[11px] font-medium text-white hover:bg-emerald-700"
                                                    >
                                                        Save
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            setEditing(null)
                                                        }
                                                        className="rounded-md bg-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-300"
                                                    >
                                                        Cancel
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    }

                                    return (
                                        <tr
                                            key={e.id}
                                            className="border-t border-slate-100 text-slate-700"
                                        >
                                            <td className="px-3 py-2">
                                                {e.municipality_name}
                                            </td>
                                            <td className="px-3 py-2">
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-medium text-slate-800">
                                                        {e.sector_name}
                                                    </span>
                                                    {e.scope_code && (
                                                        <span className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                                                            Scope {e.scope_code}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-3 py-2 text-xs text-slate-600">
                                                {e.year}
                                            </td>
                                            <td className="px-3 py-2 text-right text-xs">
                                                {Number(e.emission).toLocaleString(
                                                    undefined,
                                                    {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2,
                                                    }
                                                )}
                                            </td>
                                            <td className="px-3 py-2 text-right text-xs">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setEditing({
                                                            id: e.id,
                                                            municipality_id:
                                                                e.municipality_id,
                                                            sector_id: e.sector_id,
                                                            year: e.year,
                                                            emission:
                                                                e.emission,
                                                        })
                                                    }
                                                    className="mr-2 rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white hover:bg-slate-800"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDelete(e.id)
                                                    }
                                                    className="rounded-md bg-red-50 px-2 py-1 text-[11px] font-medium text-red-700 hover:bg-red-100"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Create new emission */}
                <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Add New Emission Record
                    </h3>

                    <form
                        onSubmit={handleCreateEmission}
                        className="space-y-3 text-sm"
                    >
                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-600">
                                Municipality
                            </label>
                            <select
                                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                value={newEmission.municipality_id}
                                onChange={(e) =>
                                    setNewEmission((prev) => ({
                                        ...prev,
                                        municipality_id: e.target.value,
                                    }))
                                }
                                required
                            >
                                <option value="">Select...</option>
                                {municipalities.map((m) => (
                                    <option key={m.id} value={m.id}>
                                        {m.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-600">
                                Sector
                            </label>
                            <select
                                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                value={newEmission.sector_id}
                                onChange={(e) =>
                                    setNewEmission((prev) => ({
                                        ...prev,
                                        sector_id: e.target.value,
                                    }))
                                }
                                required
                            >
                                <option value="">Select...</option>
                                {sectors.map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-600">
                                    Year
                                </label>
                                <input
                                    type="number"
                                    className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                    value={newEmission.year}
                                    onChange={(e) =>
                                        setNewEmission((prev) => ({
                                            ...prev,
                                            year: e.target.value,
                                        }))
                                    }
                                    required
                                    placeholder="e.g. 2020"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-600">
                                    Emission (tCO2e)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                    value={newEmission.emission}
                                    onChange={(e) =>
                                        setNewEmission((prev) => ({
                                            ...prev,
                                            emission: e.target.value,
                                        }))
                                    }
                                    required
                                    placeholder="e.g. 1234.56"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                        >
                            Save Record
                        </button>
                    </form>
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
