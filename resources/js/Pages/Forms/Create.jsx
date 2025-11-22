
    import React from 'react';
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
    import { Head, Link, useForm } from '@inertiajs/react';

    export default function Create({ auth, municipalities }) {
        const { data, setData, post, processing, errors } = useForm({
            title: '',
            municipality_id: '',
            barangay: '',
            schema: [],
            is_active: true,
        });

        const addField = () => {
            setData('schema', [
                ...data.schema,
                {
                    name: `field_${data.schema.length + 1}`,
                    label: '',
                    type: 'text',
                    required: false,
                },
            ]);
        };

        const updateField = (index, key, value) => {
            const updated = [...data.schema];
            updated[index] = {
                ...updated[index],
                [key]: value,
            };
            setData('schema', updated);
        };

        const removeField = (index) => {
            const updated = data.schema.filter((_, i) => i !== index);
            setData('schema', updated);
        };

        const submit = (e) => {
            e.preventDefault();
            post(route('forms.store'));
        };

        return (
            <AuthenticatedLayout user={auth.user}>
                <Head title="New Form" />

                <div className="py-6">
                    <div className="mx-auto max-w-6xl space-y-6 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                                    New Dynamic Form
                                </h1>
                                <p className="mt-1 text-sm text-gray-500">
                                    Define a reusable form for enumerators. Fields are stored as JSON
                                    schema in the database.
                                </p>
                            </div>
                            <Link
                                href={route('forms.index')}
                                className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                            >
                                Back to forms
                            </Link>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2">
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <form onSubmit={submit} className="space-y-6">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                Form title
                                            </label>
                                            <input
                                                type="text"
                                                value={data.title}
                                                onChange={(e) => setData('title', e.target.value)}
                                                className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                placeholder="e.g. Residential Energy Survey"
                                                required
                                            />
                                            {errors.title && (
                                                <p className="mt-1 text-xs text-red-600">
                                                    {errors.title}
                                                </p>
                                            )}
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">
                                                    Municipality / City
                                                </label>
                                                <select
                                                    value={data.municipality_id}
                                                    onChange={(e) =>
                                                        setData('municipality_id', e.target.value)
                                                    }
                                                    className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                >
                                                    <option value="">Any (province-wide)</option>
                                                    {municipalities?.map((m) => (
                                                        <option key={m.id} value={m.id}>
                                                            {m.name}
                                                        </option>
                                                    ))}
                                                </select>
                                                {errors.municipality_id && (
                                                    <p className="mt-1 text-xs text-red-600">
                                                        {errors.municipality_id}
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">
                                                    Barangay
                                                </label>
                                                <input
                                                    type="text"
                                                    value={data.barangay}
                                                    onChange={(e) =>
                                                        setData('barangay', e.target.value)
                                                    }
                                                    className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                    placeholder="Optional"
                                                />
                                                {errors.barangay && (
                                                    <p className="mt-1 text-xs text-red-600">
                                                        {errors.barangay}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <input
                                                id="is_active"
                                                type="checkbox"
                                                checked={data.is_active}
                                                onChange={(e) =>
                                                    setData('is_active', e.target.checked)
                                                }
                                                className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                                            />
                                            <label
                                                htmlFor="is_active"
                                                className="text-sm font-medium text-gray-700"
                                            >
                                                Active form
                                            </label>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                                Fields
                                            </h2>
                                            <button
                                                type="button"
                                                onClick={addField}
                                                className="inline-flex items-center rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                                            >
                                                + Add field
                                            </button>
                                        </div>

                                        <div className="space-y-3">
                                            {data.schema.length === 0 && (
                                                <p className="text-xs text-gray-500">
                                                    No fields yet. Click &quot;Add field&quot; to start
                                                    building the form.
                                                </p>
                                            )}

                                            {data.schema.map((field, index) => (
                                                <div
                                                    key={index}
                                                    className="rounded-lg border border-gray-200 bg-gray-50 p-3"
                                                >
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div className="flex-1 space-y-2">
                                                            <div className="grid gap-2 sm:grid-cols-2">
                                                                <div>
                                                                    <label className="block text-xs font-medium text-gray-700">
                                                                        Label
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        value={field.label}
                                                                        onChange={(e) =>
                                                                            updateField(
                                                                                index,
                                                                                'label',
                                                                                e.target.value,
                                                                            )
                                                                        }
                                                                        className="mt-1 block w-full rounded-md border-gray-300 text-xs shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                                        placeholder="e.g. Number of households"
                                                                    />
                                                                </div>
                                                                <div>
                                                                    <label className="block text-xs font-medium text-gray-700">
                                                                        Field name (key)
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        value={field.name}
                                                                        onChange={(e) =>
                                                                            updateField(
                                                                                index,
                                                                                'name',
                                                                                e.target.value,
                                                                            )
                                                                        }
                                                                        className="mt-1 block w-full rounded-md border-gray-300 text-xs shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                                        placeholder="e.g. household_count"
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="flex items-center justify-between gap-2">
                                                                <div className="flex items-center gap-2">
                                                                    <label className="block text-xs font-medium text-gray-700">
                                                                        Type
                                                                    </label>
                                                                    <select
                                                                        value={field.type}
                                                                        onChange={(e) =>
                                                                            updateField(
                                                                                index,
                                                                                'type',
                                                                                e.target.value,
                                                                            )
                                                                        }
                                                                        className="mt-1 block rounded-md border-gray-300 text-xs shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                                    >
                                                                        <option value="text">Text</option>
                                                                        <option value="number">Number</option>
                                                                        <option value="textarea">
                                                                            Textarea
                                                                        </option>
                                                                        <option value="select">Select</option>
                                                                    </select>
                                                                </div>
                                                                <label className="flex items-center gap-1 text-xs text-gray-700">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={Boolean(field.required)}
                                                                        onChange={(e) =>
                                                                            updateField(
                                                                                index,
                                                                                'required',
                                                                                e.target.checked,
                                                                            )
                                                                        }
                                                                        className="h-3 w-3 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                                                                    />
                                                                    Required
                                                                </label>
                                                            </div>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeField(index)}
                                                            className="inline-flex items-center rounded-md border border-transparent px-1.5 py-1 text-xs text-gray-400 hover:bg-red-50 hover:text-red-600"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {errors.schema && (
                                        <p className="text-xs text-red-600">{errors.schema}</p>
                                    )}

                                    <div className="flex justify-end gap-2">
                                        <Link
                                            href={route('forms.index')}
                                            className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                                        >
                                            Cancel
                                        </Link>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            Save Form
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="space-y-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6">
                                <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                    Live Preview
                                </h2>
                                <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm shadow-sm">
                                    <h3 className="text-base font-semibold text-gray-900">
                                        {data.title || 'Form title'}
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {data.municipality_id || data.barangay
                                            ? 'Scoped to selected LGU / barangay.'
                                            : 'Applies province-wide.'}
                                    </p>

                                    <div className="mt-4 space-y-3">
                                        {data.schema.length === 0 && (
                                            <p className="text-xs text-gray-400">
                                                Fields you add on the left will appear here as a simple
                                                preview.
                                            </p>
                                        )}

                                        {data.schema.map((field, index) => (
                                            <div key={index} className="space-y-1">
                                                <label className="block text-xs font-medium text-gray-700">
                                                    {field.label || field.name || `Field ${index + 1}`}
                                                    {field.required && (
                                                        <span className="ml-0.5 text-red-500">*</span>
                                                    )}
                                                </label>
                                                {field.type === 'textarea' ? (
                                                    <textarea
                                                        className="block w-full rounded-md border-gray-300 text-xs shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                        rows={3}
                                                        disabled
                                                    />
                                                ) : (
                                                    <input
                                                        type={field.type === 'number' ? 'number' : 'text'}
                                                        className="block w-full rounded-md border-gray-300 text-xs shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                        disabled
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }
