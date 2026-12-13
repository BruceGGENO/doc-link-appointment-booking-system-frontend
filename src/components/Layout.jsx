import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import HeartLogo from '../assets/heart-rate.png'

import {
    House,
    Users,
    Stethoscope,
    HeartPulse,
    DoorOpen,
    CalendarDays,
    Menu,
    X,
    Plus,
} from "lucide-react";

function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navigation = [
        {
            name: "Home",
            path: "/",
            icon: House,
        },
        {
            name: "Members",
            path: "/members",
            icon: Users,
        },
        {
            name: "Practitioners",
            path: "/practitioners",
            icon: Stethoscope,
        },
        {
            name: "Medical fields",
            path: "/medical-fields",
            icon: HeartPulse,
        },
        {
            name: "Consultation rooms",
            path: "/consultation-rooms",
            icon: DoorOpen,
        },
        {
            name: "Bookings",
            path: "/bookings",
            icon: CalendarDays,
        },
    ];

    return (
        <div className="min-h-screen p-3 sm:p-5 lg:p-8">

            <div
                className="relative flex min-h-[calc(100dvh-24px)]
                   sm:min-h-[calc(100dvh-40px)]
                   lg:min-h-[calc(100dvh-64px)]
                   rounded-3xl border border-white/30
                   bg-black/5 backdrop-blur-xl
                   shadow-2xl shadow-teal-950/20"
            >


                {sidebarOpen && (
                    <div
                        className="fixed inset-0 z-30
                       bg-black/30 backdrop-blur-sm
                       rounded-3xl lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-40
                      flex w-72 shrink-0 flex-col
                      rounded-l-3xl
                      bg-gray-950/85 lg:bg-transparent
                      backdrop-blur-2xl
                      text-white
                      transition-transform duration-300
                      ${sidebarOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                        }
                      lg:sticky lg:top-8
                      lg:h-[calc(100dvh-64px)]
                      lg:translate-x-0`}
                >

                    <div className="flex items-center gap-3 px-6 pt-9 pb-6">

                        <div
                            className="flex h-11 w-11 shrink-0
                         items-center justify-center
                         rounded-xl shadow-sm"
                        >
                            <img src={HeartLogo} />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">
                                DocLink
                            </h1>

                            <p className="mt-1 text-[10px] text-white/70">
                                Appointment Booking System
                            </p>
                        </div>

                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="ml-auto lg:hidden text-white/80"
                            aria-label="Close menu"
                        >
                            <X size={22} />
                        </button>

                    </div>

                    <nav className="flex-1 overflow-y-auto px-4 pt-6">


                        <div className="space-y-2">

                            {navigation.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.path === "/"}
                                        onClick={() => setSidebarOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3
                       rounded-xl border px-4 py-3.5
                       text-sm font-medium
                       transition-all duration-200
                       ${isActive
                                                ? `border-white/20 bg-white/20
                              text-white shadow-sm`
                                                : `border-transparent text-white/80
                              hover:bg-white/10 hover:text-white`
                                            }`
                                        }
                                    >
                                        <Icon size={24} strokeWidth={1.8} />

                                        <span className="text-lg">{item.name}</span>
                                    </NavLink>
                                );
                            })}

                        </div>
                    </nav>

                    <div className="mx-6 border-t border-white/20 py-6">

                        <div className="flex items-center gap-3">

                            <div
                                className="flex h-11 w-11 shrink-0
                           items-center justify-center
                           rounded-full border border-white/20
                           bg-white/20 text-sm font-semibold"
                            >
                                BG
                            </div>

                            <div>
                                <p className="text-sm font-semibold">
                                    DocLink
                                </p>

                                <p className="mt-1 text-xs text-white/65">
                                    Healthcare System
                                </p>
                            </div>

                        </div>
                    </div>

                </aside>

                <div
                    className="relative m-2 min-w-0 flex-1
                     rounded-2xl bg-white
                     shadow-lg shadow-teal-950/5
                     lg:ml-0"
                >

                    <header
                        className="flex h-18 items-center
                       justify-between gap-4
                       border-b border-slate-100
                       px-5 lg:px-8"
                    >

                        <div className="flex items-center gap-4">

                            <button
                                className="text-slate-600 lg:hidden"
                                onClick={() => setSidebarOpen(true)}
                                aria-label="Open menu"
                            >
                                <Menu size={24} />
                            </button>



                        </div>

                        <div
                            className="flex h-10 w-10 shrink-0
                         items-center justify-center
                         rounded-full border-2
                         text-sm font-bold text-[#0EA5E9]"
                        >
                            BG
                        </div>

                    </header>

                    <main className="p-5 lg:p-8">
                        <Outlet />
                    </main>

                </div>
            </div>
        </div>
    );
}

export default Layout;