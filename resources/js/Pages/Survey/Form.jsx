
    import React from 'react';
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
    import { Head, useForm, Link } from '@inertiajs/react';

    export default function Form({ auth, municipalities }) {
        const { data, setData, post, processing, errors, reset } = useForm({
            municipality_id: '',
            barangay: '',
            payload: {
                household_count: '',
                contact_person: '',
                remarks: '',
            },
        });

        const submit = (e) => {
            e.preventDefault();

            post(route('survey.store'), {
                onSuccess: () => {
                    reset();
                },
            });
        };

        const handlePayloadChange = (field, value) => {
            setData('payload', {
                ...data.payload,
                [field]: value,
            });
        };

        return (
            <AuthenticatedLayout user={auth.user}>
                <Head title="Survey Form" />

                <div className="py-6">
                    <div className="mx-auto max-w-3xl space-y-6 sm:px-6 lg:px-8">
                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                                Enumerator Survey Form
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Encode community activity data for GHGI Laguna inventory.
                            </p>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <form onSubmit={submit} className="space-y-6">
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
                                            required
                                        >
                                            <option value="">Select municipality</option>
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
                                            onChange={(e) => setData('barangay', e.target.value)}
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

                                <div className="space-y-4">
                                    <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                                        Basic Activity Data
                                    </h2>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                No. of sampled households
                                            </label>
                                            <input
                                                type="number"
                                                value={data.payload.household_count}
                                                onChange={(e) =>
                                                    handlePayloadChange(
                                                        'household_count',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                min="0"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                Contact person
                                            </label>
                                            <input
                                                type="text"
                                                value={data.payload.contact_person}
                                                onChange={(e) =>
                                                    handlePayloadChange(
                                                        'contact_person',
                                                        e.target.value,
                                                    )
                                                }
                                                className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                placeholder="Name of LGU focal / respondent"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">
                                            Remarks / Notes
                                        </label>
                                        <textarea
                                            value={data.payload.remarks}
                                            onChange={(e) =>
                                                handlePayloadChange('remarks', e.target.value)
                                            }
                                            className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                            rows={4}
                                            placeholder="Any additional information (data sources, assumptions, etc.)"
                                        />
                                    </div>

                                    {errors.payload && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {typeof errors.payload === 'string'
                                                ? errors.payload
                                                : 'Please review the activity data fields.'}
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center justify-between">
                                    <p className="text-xs text-gray-400">
                                        Make sure all values are correct before submitting. You
                                        cannot edit a record once submitted in this basic version.
                                    </p>
                                    <div className="flex gap-2">
                                        <Link
                                            href={route('dashboard')}
                                            className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                                        >
                                            Cancel
                                        </Link>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            Submit Survey
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }
