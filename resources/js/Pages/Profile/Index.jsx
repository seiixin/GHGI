import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";

export default function ProfileIndex({ auth, user, flash }) {
    const { data, setData, put, processing, errors, reset } = useForm({
        name: user?.name || "",
        position: user?.position || "",
        email: user?.email || "",
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put("/profile", {
            preserveScroll: true,
            onSuccess: () => {
                setData("current_password", "");
                setData("password", "");
                setData("password_confirmation", "");
            },
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold text-slate-800">
                    Profile
                </h2>
            }
        >
            <Head title="Profile" />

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
                <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Basic Information
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-600">
                                Full Name
                            </label>
                            <input
                                type="text"
                                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                required
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-600">
                                Position / Role
                            </label>
                            <input
                                type="text"
                                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                value={data.position}
                                onChange={(e) =>
                                    setData("position", e.target.value)
                                }
                            />
                            {errors.position && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.position}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-600">
                                Email Address
                            </label>
                            <input
                                type="email"
                                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                value={data.email}
                                onChange={(e) => setData("email", e.target.value)}
                                required
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
                            >
                                Save Profile
                            </button>
                        </div>
                    </form>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Change Password
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-600">
                                Current Password
                            </label>
                            <input
                                type="password"
                                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                value={data.current_password}
                                onChange={(e) =>
                                    setData("current_password", e.target.value)
                                }
                                placeholder="Required if changing password"
                            />
                            {errors.current_password && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.current_password}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-600">
                                New Password
                            </label>
                            <input
                                type="password"
                                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                            />
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-600">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-slate-600">
                                Confirm New Password
                            </label>
                            <input
                                type="password"
                                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm"
                                value={data.password_confirmation}
                                onChange={(e) =>
                                    setData(
                                        "password_confirmation",
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
                            >
                                Update Password
                            </button>
                        </div>
                    </form>

                    <p className="mt-3 text-[11px] text-slate-500">
                        Password change is optional. Leave the fields blank if you
                        only want to update your profile details.
                    </p>
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
