
    import React from 'react';
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
    import { Head, Link, useForm } from '@inertiajs/react';

    export default function Index({ auth, staff, filters }) {
        const { data, setData, get, processing } = useForm({
            search: filters?.search || '',
        });

        const submit = (e) => {
            e.preventDefault();
            get(route('staff.index'), {
                preserveScroll: true,
                preserveState: true,
                replace: true,
            });
        };

        const clearSearch = () => {
            setData('search', '');
            get(route('staff.index'), {
                preserveScroll: true,
                preserveState: true,
                replace: true,
            });
        };

        const rows = staff?.data || staff || [];

        const renderStatus = (role) => {
            if (!role) return null;
            const label = role === 'admin' ? 'Admin' : 'Enumerator';
            const color =
                role === 'admin'
                    ? 'bg-red-100 text-red-700 ring-red-200'
                    : 'bg-emerald-100 text-emerald-700 ring-emerald-200';

            return (
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${color}`}>
                    {label}
                </span>
            );
        };

        const paginationLinks = staff?.links || [];

        return (
            <AuthenticatedLayout user={auth.user}>
                <Head title="Staff Management" />

                <div className="py-6">
                    <div className="mx-auto max-w-6xl space-y-6 sm:px-6 lg:px-8">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                                    Staff Users
                                </h1>
                                <p className="mt-1 text-sm text-gray-500">
                                    Manage GHGI Laguna admin and enumerator accounts.
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    href={route('staff.create')}
                                    className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                                >
                                    + Add Staff
                                </Link>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                            <div className="border-b border-gray-200 bg-gray-50 px-4 py-3 sm:px-6">
                                <form
                                    onSubmit={submit}
                                    className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="flex flex-1 items-center gap-2">
                                        <div className="relative flex-1">
                                            <input
                                                type="text"
                                                name="search"
                                                value={data.search}
                                                onChange={(e) => setData('search', e.target.value)}
                                                placeholder="Search by name, email, or ID number..."
                                                className="block w-full rounded-lg border-gray-300 pl-3 pr-10 text-sm shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
                                            />
                                            {data.search && (
                                                <button
                                                    type="button"
                                                    onClick={clearSearch}
                                                    className="absolute inset-y-0 right-2 flex items-center text-xs text-gray-400 hover:text-gray-600"
                                                >
                                                    Clear
                                                </button>
                                            )}
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            Search
                                        </button>
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        {staff?.total ?? rows.length} record(s)
                                    </div>
                                </form>
                            </div>

                            <div className="relative overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                ID Number
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Name
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Position
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Email
                                            </th>
                                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Role
                                            </th>
                                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 bg-white">
                                        {rows.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={6}
                                                    className="px-4 py-6 text-center text-sm text-gray-500"
                                                >
                                                    No staff records found.
                                                </td>
                                            </tr>
                                        )}

                                        {rows.map((user) => (
                                            <tr key={user.id}>
                                                <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
                                                    {user.id_number ?? '—'}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">
                                                    {user.name}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
                                                    {user.position ?? '—'}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
                                                    {user.email}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3 text-sm">
                                                    {renderStatus(user.role)}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3 text-right text-sm text-gray-700">
                                                    <div className="flex justify-end gap-2">
                                                        <Link
                                                            href={route('staff.edit', user.id)}
                                                            className="inline-flex items-center rounded-md border border-gray-300 px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                                                        >
                                                            Edit
                                                        </Link>
                                                        <Link
                                                            as="button"
                                                            method="delete"
                                                            href={route('staff.destroy', user.id)}
                                                            className="inline-flex items-center rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                                                            onBefore={(event) => {
                                                                if (
                                                                    !window.confirm(
                                                                        'Are you sure you want to remove this staff user?',
                                                                    )
                                                                ) {
                                                                    event.preventDefault();
                                                                }
                                                            }}
                                                        >
                                                            Remove
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {paginationLinks.length > 0 && (
                                <div className="border-t border-gray-200 bg-gray-50 px-4 py-3 sm:px-6">
                                    <nav className="flex flex-wrap items-center gap-1 text-xs">
                                        {paginationLinks.map((link, index) => (
                                            <Link
                                                key={index}
                                                href={link.url || '#'}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                                className={`rounded-md px-2 py-1 ${
                                                    link.active
                                                        ? 'bg-emerald-100 text-emerald-700'
                                                        : link.url
                                                        ? 'text-gray-600 hover:bg-gray-100'
                                                        : 'text-gray-400'
                                                }`}
                                                aria-disabled={!link.url}
                                            />
                                        ))}
                                    </nav>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }
