
    import React from 'react';
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
    import { Head, Link, useForm } from '@inertiajs/react';

    export default function Edit({ auth, user, meta }) {
        const { data, setData, put, processing, errors, reset } = useForm({
            name: user?.name || '',
            id_number: user?.id_number || '',
            position: user?.position || '',
            email: user?.email || '',
            password: '',
            password_confirmation: '',
            role: user?.role || 'enumerator',
        });

        const submit = (e) => {
            e.preventDefault();
            put(route('staff.update', user.id), {
                onSuccess: () => {
                    reset('password', 'password_confirmation');
                },
            });
        };

        return (
            <AuthenticatedLayout user={auth.user}>
                <Head title="Edit Staff" />

                <div className="py-6">
                    <div className="mx-auto max-w-3xl space-y-6 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                                    Edit Staff
                                </h1>
                                <p className="mt-1 text-sm text-gray-500">
                                    Update details for this staff account.
                                </p>
                            </div>
                            <Link
                                href={route('staff.index')}
                                className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                            >
                                Back to list
                            </Link>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <form onSubmit={submit} className="space-y-6">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                            required
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    {meta?.hasIdNumber && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                ID Number
                                            </label>
                                            <input
                                                type="number"
                                                value={data.id_number ?? ''}
                                                onChange={(e) =>
                                                    setData('id_number', e.target.value)
                                                }
                                                className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                                required
                                            />
                                            {errors.id_number && (
                                                <p className="mt-1 text-xs text-red-600">
                                                    {errors.id_number}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {meta?.hasPosition && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                Position
                                            </label>
                                            <input
                                                type="text"
                                                value={data.position ?? ''}
                                                onChange={(e) =>
                                                    setData('position', e.target.value)
                                                }
                                                placeholder="e.g. admin, enumerator"
                                                className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                            />
                                            {errors.position && (
                                                <p className="mt-1 text-xs text-red-600">
                                                    {errors.position}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                            required
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    {meta?.hasRole && (
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">
                                                Role
                                            </label>
                                            <select
                                                value={data.role ?? 'enumerator'}
                                                onChange={(e) => setData('role', e.target.value)}
                                                className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                            >
                                                <option value="admin">Admin</option>
                                                <option value="enumerator">Enumerator</option>
                                            </select>
                                            {errors.role && (
                                                <p className="mt-1 text-xs text-red-600">
                                                    {errors.role}
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">
                                            New Password
                                        </label>
                                        <input
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                            placeholder="Leave blank to keep current password"
                                        />
                                        {errors.password && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {errors.password}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">
                                            Confirm New Password
                                        </label>
                                        <input
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={(e) =>
                                                setData('password_confirmation', e.target.value)
                                            }
                                            className="mt-1 block w-full rounded-lg border-gray-300 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                            placeholder="Retype new password"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <Link
                                        href={route('staff.index')}
                                        className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }
