import { useState } from "react";
import Dropdown from "@/Components/Dropdown";
import { Link } from "@inertiajs/react";
import {
    Home,
    Layers,
    Map as MapIcon,
    FileSpreadsheet,
    Users,
    ClipboardList,
    Menu,
    ChevronRight,
    X,
    Leaf,
} from "lucide-react";

export default function AuthenticatedLayout({ user, header, children }) {
    const [desktopCollapsed, setDesktopCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const currentPath =
        typeof window !== "undefined" ? window.location.pathname : "";

    const isPath = (path) => currentPath === path;
    const startsWith = (prefix) => currentPath.startsWith(prefix);

    const isAdmin = user?.role === "admin";
    const isEnumerator = user?.role === "enumerator";

    const menuItems = [
        {
            label: "Dashboard",
            href: "/dashboard",
            active: isPath("/dashboard") || currentPath === "/",
            icon: Home,
        },
        {
            label: "Quantification Sheet",
            href: "/quantification",
            active: isPath("/quantification"),
            icon: FileSpreadsheet,
        },
        {
            label: "GHG Summary",
            href: "/summary",
            active: isPath("/summary"),
            icon: ClipboardList,
        },
        {
            label: "Map",
            href: "/map",
            active: startsWith("/map"),
            icon: MapIcon,
        },
    ];

    // Forms removed from sidebar; enumerator-only item retained
    const enumeratorItems = [
        {
            label: "Survey Form",
            href: "/survey-form",
            active: startsWith("/survey-form"),
            icon: ClipboardList,
        },
    ];

    const allItems = [
        ...menuItems,
        ...(isEnumerator ? enumeratorItems : []),
    ];

    // Reusable sidebar contents
    const SidebarInner = ({ collapsed = false, showToggle = false, onToggle }) => {
        const showLabels = !collapsed;

        return (
            <>
                {/* Brand */}
                <div className="flex h-16 items-center gap-3 px-4 border-b border-slate-800/60">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/50 text-emerald-300">
                            <Leaf className="h-5 w-5" />
                        </div>
                        {showLabels && (
                            <div className="flex flex-col leading-tight">
                                <span className="text-[10px] font-semibold tracking-[0.25em] text-slate-400 uppercase">
                                    Community GHG
                                </span>
                                <span className="text-sm font-semibold tracking-widest text-slate-50">
                                    Laguna Inventory
                                </span>
                            </div>
                        )}
                    </Link>
                </div>

                {/* Menu Items */}
                <nav className="flex-1 overflow-y-auto py-4 space-y-1 text-[15px]">
                    {allItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                                item.active
                                    ? "bg-white/10 text-white shadow-sm"
                                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                            }`}
                        >
                            <item.icon className="h-5 w-5 shrink-0" />
                            {showLabels && (
                                <span className="truncate">{item.label}</span>
                            )}
                        </Link>
                    ))}
                </nav>

                {/* Bottom collapse toggle (desktop only) */}
                {showToggle && (
                    <div className="px-2 pb-3">
                        <button
                            onClick={onToggle}
                            className="w-full flex items-center justify-center rounded-lg bg-slate-800/80 hover:bg-slate-700/80 py-2"
                            aria-label="Toggle sidebar"
                        >
                            <ChevronRight
                                className={`h-4 w-4 text-slate-100 transition-transform ${
                                    collapsed ? "" : "rotate-180"
                                }`}
                            />
                        </button>
                    </div>
                )}
            </>
        );
    };

    return (
        <div className="relative flex min-h-screen bg-slate-100">
            {/* ===== DESKTOP SIDEBAR (ABOVE CONTENT) ===== */}
            <aside
                className={`hidden sm:flex relative z-[1200] flex-col text-slate-100 bg-slate-900 border-r border-slate-900/60 transition-all duration-300 shadow-xl ${
                    desktopCollapsed ? "w-20" : "w-64"
                }`}
            >
                <SidebarInner
                    collapsed={desktopCollapsed}
                    showToggle={true}
                    onToggle={() => setDesktopCollapsed(!desktopCollapsed)}
                />
            </aside>

            {/* ===== MOBILE SIDEBAR (FULL SHOW / FULL HIDE, HIGHEST Z) ===== */}
            {mobileOpen && (
                <div className="sm:hidden fixed inset-0 z-[1300] flex">
                    {/* Backdrop */}
                    <div
                        className="flex-1 bg-black/40"
                        onClick={() => setMobileOpen(false)}
                    />
                    {/* Drawer */}
                    <aside className="relative w-64 flex flex-col bg-slate-900 text-slate-100 shadow-xl">
                        {/* Close button (X) inside sidebar */}
                        <button
                            onClick={() => setMobileOpen(false)}
                            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-slate-100 shadow-md"
                            aria-label="Close sidebar"
                        >
                            <X className="h-4 w-4" />
                        </button>

                        <SidebarInner collapsed={false} showToggle={false} />
                    </aside>
                </div>
            )}

            {/* ===== MAIN CONTENT ===== */}
            <div className="flex-1 flex flex-col">
                {/* Top Nav (ABOVE PAGE CONTENT) */}
                <nav className="relative z-[1100] border-b border-slate-900/40 bg-slate-900/95 backdrop-blur px-4 sm:px-6 h-16 flex items-center justify-between shadow-sm text-slate-100">
                    {/* Left: Mobile menu icon */}
                    <div className="flex items-center">
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="sm:hidden p-2 rounded-md hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-slate-900"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Right: User menu (desktop) */}
                    <div className="hidden sm:flex sm:items-center">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="flex items-center gap-3 text-sm font-medium text-slate-100 hover:text-white focus:outline-none">
                                    {/* User initials / avatar */}
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold uppercase text-white">
                                        {(user?.name || "?")
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .slice(0, 2)}
                                    </div>

                                    <div className="flex flex-col items-start">
                                        <div className="flex items-center gap-1">
                                            <span className="text-[0.95rem]">
                                                {user?.name}
                                            </span>
                                            <svg
                                                className="h-4 w-4 fill-current text-slate-300"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M5.293 7.293L10 12l4.707-4.707-1.414-1.414L10 9.172 6.707 5.879z" />
                                            </svg>
                                        </div>

                                        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                                            {isAdmin && (
                                                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                                                    Admin
                                                </span>
                                            )}
                                            {isEnumerator && !isAdmin && (
                                                <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-sky-300">
                                                    Enumerator
                                                </span>
                                            )}
                                            {user?.position && (
                                                <span className="truncate max-w-[140px] text-slate-200 normal-case">
                                                    {user.position}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content>
                                <Dropdown.Link href="/profile">
                                    Profile
                                </Dropdown.Link>

                                {isAdmin && (
                                    <Dropdown.Link href="/forms">
                                        Forms
                                    </Dropdown.Link>
                                )}

                                {isAdmin && (
                                    <Dropdown.Link href="/quantification-settings">
                                        Quantification Settings
                                    </Dropdown.Link>
                                )}

                                {isAdmin && (
                                    <Dropdown.Link href="/emission-settings">
                                        Emission Settings
                                    </Dropdown.Link>
                                )}

                                {isAdmin && (
                                    <Dropdown.Link href="/staff">
                                        Staff Management
                                    </Dropdown.Link>
                                )}

                                {isAdmin && (
                                    <Dropdown.Link href="/geo-layers">
                                        Layers Settings
                                    </Dropdown.Link>
                                )}

                                <Dropdown.Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                >
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>

                    {/* Mobile: same user block sa dropdown trigger */}
                    <div className="sm:hidden flex items-center">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="flex items-center gap-3 text-sm font-medium text-slate-100 hover:text-white focus:outline-none">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold uppercase text-white">
                                        {(user?.name || "?")
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .slice(0, 2)}
                                    </div>

                                    <div className="flex flex-col items-start">
                                        <div className="flex items-center gap-1">
                                            <span className="text-[0.9rem]">
                                                {user?.name}
                                            </span>
                                            <svg
                                                className="h-4 w-4 fill-current text-slate-300"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M5.293 7.293L10 12l4.707-4.707-1.414-1.414L10 9.172 6.707 5.879z" />
                                            </svg>
                                        </div>

                                        <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                                            {isAdmin && (
                                                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                                                    Admin
                                                </span>
                                            )}
                                            {isEnumerator && !isAdmin && (
                                                <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-sky-300">
                                                    Enumerator
                                                </span>
                                            )}
                                            {user?.position && (
                                                <span className="truncate max-w-[120px] text-slate-200 normal-case">
                                                    {user.position}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content>
                                <Dropdown.Link href="/profile">
                                    Profile
                                </Dropdown.Link>

                                {isAdmin && (
                                    <Dropdown.Link href="/forms">
                                        Forms
                                    </Dropdown.Link>
                                )}

                                {isAdmin && (
                                    <Dropdown.Link href="/quantification-settings">
                                        Quantification Settings
                                    </Dropdown.Link>
                                )}

                                {isAdmin && (
                                    <Dropdown.Link href="/emission-settings">
                                        Emission Settings
                                    </Dropdown.Link>
                                )}

                                {isAdmin && (
                                    <Dropdown.Link href="/staff">
                                        Staff Management
                                    </Dropdown.Link>
                                )}

                                {isAdmin && (
                                    <Dropdown.Link href="/geo-layers">
                                        Layers Settings
                                    </Dropdown.Link>
                                )}

                                <Dropdown.Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                >
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </nav>

                {/* Page Header */}
                {header && (
                    <header className="bg-white shadow-sm px-4 sm:px-6 py-4">
                        {header}
                    </header>
                )}

                {/* Page Content */}
                <main className="p-4 sm:p-6">{children}</main>
            </div>
        </div>
    );
}
