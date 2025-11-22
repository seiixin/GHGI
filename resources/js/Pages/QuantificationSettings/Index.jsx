import { useState, useMemo, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";

export default function QuantificationSettings({ auth, groups: initialGroups, flash }) {
    const [groups, setGroups] = useState(initialGroups || []);
    const [selectedGroupId, setSelectedGroupId] = useState(
        initialGroups && initialGroups.length ? initialGroups[0].id : null
    );

    const [groupForm, setGroupForm] = useState({
        name: "",
        slug: "",
        display_order: "",
    });

    const [newGroupForm, setNewGroupForm] = useState({
        name: "",
        slug: "",
        display_order: "",
    });

    const [sheetForm, setSheetForm] = useState({
        id: null,
        group_id: null,
        name: "",
        slug: "",
        display_order: "",
        is_active: true,
    });

    useEffect(() => {
        setGroups(initialGroups || []);
    }, [initialGroups]);

    const selectedGroup = useMemo(
        () => groups.find((g) => g.id === selectedGroupId) || null,
        [groups, selectedGroupId]
    );

    const selectedSheets = useMemo(
        () => (selectedGroup && selectedGroup.sheets ? selectedGroup.sheets : []),
        [selectedGroup]
    );

    useEffect(() => {
        if (selectedGroup) {
            setGroupForm({
                name: selectedGroup.name || "",
                slug: selectedGroup.slug || "",
                display_order:
                    selectedGroup.display_order !== null
                        ? selectedGroup.display_order
                        : "",
            });

            setSheetForm((prev) => ({
                ...prev,
                group_id: selectedGroup.id,
            }));
        }
    }, [selectedGroup]);

    const handleGroupRowClick = (groupId) => {
        setSelectedGroupId(groupId);
    };

    const handleUpdateGroup = (e) => {
        e.preventDefault();
        if (!selectedGroup) return;

        router.put(
            `/quantification-settings/groups/${selectedGroup.id}`,
            {
                ...groupForm,
            },
            {
                preserveScroll: true,
            }
        );
    };

    const handleCreateGroup = (e) => {
        e.preventDefault();
        router.post(
            "/quantification-settings/groups",
            {
                ...newGroupForm,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setNewGroupForm({ name: "", slug: "", display_order: "" });
                },
            }
        );
    };

    const handleDeleteGroup = () => {
        if (!selectedGroup) return;
        if (!window.confirm("Delete this group? This cannot be undone.")) {
            return;
        }

        router.delete(`/quantification-settings/groups/${selectedGroup.id}`, {
            preserveScroll: true,
        });
    };

    const handleEditSheetClick = (sheet) => {
        setSheetForm({
            id: sheet.id,
            group_id: sheet.group_id,
            name: sheet.name || "",
            slug: sheet.slug || "",
            display_order:
                sheet.display_order !== null ? sheet.display_order : "",
            is_active: !!sheet.is_active,
        });
    };

    const resetSheetForm = () => {
        setSheetForm({
            id: null,
            group_id: selectedGroup ? selectedGroup.id : null,
            name: "",
            slug: "",
            display_order: "",
            is_active: true,
        });
    };

    const handleSubmitSheet = (e) => {
        e.preventDefault();

        if (!sheetForm.group_id) {
            alert("Please select a group first.");
            return;
        }

        const payload = {
            group_id: sheetForm.group_id,
            name: sheetForm.name,
            slug: sheetForm.slug,
            display_order: sheetForm.display_order,
            is_active: sheetForm.is_active,
        };

        if (sheetForm.id) {
            router.put(
                `/quantification-settings/sheets/${sheetForm.id}`,
                payload,
                {
                    preserveScroll: true,
                    onSuccess: () => resetSheetForm(),
                }
            );
        } else {
            router.post("/quantification-settings/sheets", payload, {
                preserveScroll: true,
                onSuccess: () => resetSheetForm(),
            });
        }
    };

    const handleDeleteSheet = (sheetId) => {
        if (!window.confirm("Delete this sheet?")) return;

        router.delete(`/quantification-settings/sheets/${sheetId}`, {
            preserveScroll: true,
            onSuccess: () => {
                if (sheetForm.id === sheetId) {
                    resetSheetForm();
                }
            },
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold text-slate-800">
                    Quantification Settings
                </h2>
            }
        >
            <Head title="Quantification Settings" />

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

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Groups panel */}
                <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Sheet Groups
                    </h3>

                    <div className="overflow-x-auto rounded-md border border-slate-200">
                        <table className="min-w-full text-xs sm:text-sm">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                        Name
                                    </th>
                                    <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                        Slug
                                    </th>
                                    <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                        Order
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {groups.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="px-3 py-4 text-center text-slate-500"
                                        >
                                            No groups configured yet.
                                        </td>
                                    </tr>
                                )}

                                {groups.map((group) => (
                                    <tr
                                        key={group.id}
                                        className={`cursor-pointer border-t border-slate-100 text-slate-700 transition-colors ${
                                            group.id === selectedGroupId
                                                ? "bg-emerald-50/60"
                                                : "hover:bg-slate-50"
                                        }`}
                                        onClick={() => handleGroupRowClick(group.id)}
                                    >
                                        <td className="px-3 py-2">
                                            <div className="font-medium">
                                                {group.name}
                                            </div>
                                        </td>
                                        <td className="px-3 py-2 text-xs text-slate-500">
                                            {group.slug}
                                        </td>
                                        <td className="px-3 py-2 text-xs text-slate-500">
                                            {group.display_order}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Edit selected group */}
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <form
                            onSubmit={handleUpdateGroup}
                            className="rounded-md border border-slate-200 bg-slate-50/60 p-3"
                        >
                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                                Edit Selected Group
                            </h4>

                            {!selectedGroup && (
                                <p className="text-xs text-slate-500">
                                    Select a group from the table above to edit its
                                    details.
                                </p>
                            )}

                            {selectedGroup && (
                                <>
                                    <div className="mb-2">
                                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                            value={groupForm.name}
                                            onChange={(e) =>
                                                setGroupForm((prev) => ({
                                                    ...prev,
                                                    name: e.target.value,
                                                }))
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="mb-2">
                                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                            Slug (optional)
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                            value={groupForm.slug}
                                            onChange={(e) =>
                                                setGroupForm((prev) => ({
                                                    ...prev,
                                                    slug: e.target.value,
                                                }))
                                            }
                                            placeholder="auto from name if left blank"
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                            Display Order
                                        </label>
                                        <input
                                            type="number"
                                            className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                            value={groupForm.display_order}
                                            onChange={(e) =>
                                                setGroupForm((prev) => ({
                                                    ...prev,
                                                    display_order: e.target.value,
                                                }))
                                            }
                                            min={0}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between gap-2">
                                        <button
                                            type="submit"
                                            className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                                        >
                                            Save Changes
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleDeleteGroup}
                                            className="inline-flex items-center justify-center rounded-md bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
                                        >
                                            Delete Group
                                        </button>
                                    </div>
                                </>
                            )}
                        </form>

                        {/* Create new group */}
                        <form
                            onSubmit={handleCreateGroup}
                            className="rounded-md border border-slate-200 bg-slate-50/60 p-3"
                        >
                            <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                                Add New Group
                            </h4>

                            <div className="mb-2">
                                <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                    value={newGroupForm.name}
                                    onChange={(e) =>
                                        setNewGroupForm((prev) => ({
                                            ...prev,
                                            name: e.target.value,
                                        }))
                                    }
                                    required
                                />
                            </div>

                            <div className="mb-2">
                                <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                    Slug (optional)
                                </label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                    value={newGroupForm.slug}
                                    onChange={(e) =>
                                        setNewGroupForm((prev) => ({
                                            ...prev,
                                            slug: e.target.value,
                                        }))
                                    }
                                    placeholder="auto from name if left blank"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                    Display Order (optional)
                                </label>
                                <input
                                    type="number"
                                    className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                    value={newGroupForm.display_order}
                                    onChange={(e) =>
                                        setNewGroupForm((prev) => ({
                                            ...prev,
                                            display_order: e.target.value,
                                        }))
                                    }
                                    min={0}
                                />
                            </div>

                            <button
                                type="submit"
                                className="inline-flex items-center justify-center rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                            >
                                Add Group
                            </button>
                        </form>
                    </div>
                </section>

                {/* Sheets panel */}
                <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Sheets in Group
                    </h3>

                    {!selectedGroup && (
                        <p className="text-sm text-slate-500">
                            Select a group on the left to manage its sheets.
                        </p>
                    )}

                    {selectedGroup && (
                        <>
                            <p className="mb-3 text-xs text-slate-500">
                                Managing sheets for{" "}
                                <span className="font-semibold text-slate-700">
                                    {selectedGroup.name}
                                </span>
                                .
                            </p>

                            <div className="mb-4 overflow-x-auto rounded-md border border-slate-200">
                                <table className="min-w-full text-xs sm:text-sm">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                                Name
                                            </th>
                                            <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                                Slug
                                            </th>
                                            <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                                Order
                                            </th>
                                            <th className="px-3 py-2 text-left font-semibold text-slate-600">
                                                Active
                                            </th>
                                            <th className="px-3 py-2 text-right font-semibold text-slate-600">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedSheets.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="px-3 py-4 text-center text-slate-500"
                                                >
                                                    No sheets configured in this group
                                                    yet.
                                                </td>
                                            </tr>
                                        )}

                                        {selectedSheets.map((sheet) => (
                                            <tr
                                                key={sheet.id}
                                                className="border-t border-slate-100 text-slate-700"
                                            >
                                                <td className="px-3 py-2">
                                                    <div className="font-medium">
                                                        {sheet.name}
                                                    </div>
                                                </td>
                                                <td className="px-3 py-2 text-xs text-slate-500">
                                                    {sheet.slug}
                                                </td>
                                                <td className="px-3 py-2 text-xs text-slate-500">
                                                    {sheet.display_order}
                                                </td>
                                                <td className="px-3 py-2 text-xs">
                                                    {sheet.is_active ? (
                                                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                                                            Active
                                                        </span>
                                                    ) : (
                                                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                                                            Hidden
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-3 py-2 text-right text-xs">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleEditSheetClick(sheet)
                                                        }
                                                        className="mr-2 rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white hover:bg-slate-800"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDeleteSheet(sheet.id)
                                                        }
                                                        className="rounded-md bg-red-50 px-2 py-1 text-[11px] font-medium text-red-700 hover:bg-red-100"
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <form
                                onSubmit={handleSubmitSheet}
                                className="rounded-md border border-slate-200 bg-slate-50/60 p-3"
                            >
                                <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                                    {sheetForm.id ? "Edit Sheet" : "Add New Sheet"}
                                </h4>

                                <div className="mb-2 grid gap-2 md:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                            value={sheetForm.name}
                                            onChange={(e) =>
                                                setSheetForm((prev) => ({
                                                    ...prev,
                                                    name: e.target.value,
                                                }))
                                            }
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                            Slug (optional)
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                            value={sheetForm.slug}
                                            onChange={(e) =>
                                                setSheetForm((prev) => ({
                                                    ...prev,
                                                    slug: e.target.value,
                                                }))
                                            }
                                            placeholder="auto from name if left blank"
                                        />
                                    </div>
                                </div>

                                <div className="mb-3 grid gap-2 md:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-[11px] font-medium text-slate-600">
                                            Display Order
                                        </label>
                                        <input
                                            type="number"
                                            className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                            value={sheetForm.display_order}
                                            onChange={(e) =>
                                                setSheetForm((prev) => ({
                                                    ...prev,
                                                    display_order: e.target.value,
                                                }))
                                            }
                                            min={0}
                                        />
                                    </div>
                                    <div className="flex items-center gap-2 pt-5">
                                        <input
                                            id="sheet-is-active"
                                            type="checkbox"
                                            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                                            checked={sheetForm.is_active}
                                            onChange={(e) =>
                                                setSheetForm((prev) => ({
                                                    ...prev,
                                                    is_active: e.target.checked,
                                                }))
                                            }
                                        />
                                        <label
                                            htmlFor="sheet-is-active"
                                            className="text-xs font-medium text-slate-700"
                                        >
                                            Show in Quantification list
                                        </label>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                                    >
                                        {sheetForm.id ? "Save Changes" : "Add Sheet"}
                                    </button>
                                    {sheetForm.id && (
                                        <button
                                            type="button"
                                            onClick={resetSheetForm}
                                            className="inline-flex items-center justify-center rounded-md bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-300"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </>
                    )}
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
