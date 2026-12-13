import { Link } from "react-router";
import Stet from "../assets/stet.gif"
import Heart from "../assets/heart.gif"
import {
    Users,
    Stethoscope,
    CalendarDays,
    ArrowUpRight,
} from "lucide-react";

function HomePage() {
    const quickLinks = [
        {
            title: "Members",
            description: "Manage member records",
            path: "/members",
            icon: Users,
        },
        {
            title: "Practitioners",
            description: "Explore practitioners",
            path: "/practitioners",
            icon: Stethoscope,
        },
        {
            title: "Bookings",
            description: "Manage consultations",
            path: "/bookings",
            icon: CalendarDays,
        },
    ];

    return (
        <div className="space-y-8">

            <section
                className="flex justify-between relative overflow-hidden  border-[#0EA5E9]
                   rounded-2xl p-8 lg:p-10 shadow-sm shadow-[#0EA5E9]"
            >
                <div className="relative">


                    <h1 className="text-3xl text-[#0EA5E9] lg:text-4xl font-bold mt-4">
                        Welcome to DocLink
                    </h1>

                    <p className="mt-4 max-w-xl text-black leading-relaxed">
                        Find practitioners, book consultations and manage
                        your healthcare appointments in one place.
                    </p>

                </div>

                <img src={Heart} alt="Stethoscope" className="h-40" />
            </section>

            <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-5">
                    Explore DocLink
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {quickLinks.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="group bg-white border border-slate-200 rounded-xl p-6 
                           transition-all duration-300 ease-in-out
                           hover:bg-sky-50 hover:border-sky-300 
                           hover:shadow-lg hover:-translate-y-1"
                            >
                                <div className="flex justify-between items-center">
                                    {/* Icon Container */}
                                    <div className="text-sky-500 p-3 rounded-lg transition-colors duration-300 group-hover:text-sky-600 group-hover:bg-sky-100">
                                        <Icon size={24} />
                                    </div>

                                    {/* Arrow */}
                                    <ArrowUpRight
                                        size={20}
                                        className="text-sky-500 transition-all duration-300 
                                   group-hover:text-sky-600 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </div>

                                <h3 className="mt-5 font-semibold text-slate-800 transition-colors duration-300 group-hover:text-sky-950">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm text-slate-500 transition-colors duration-300 group-hover:text-sky-700/70">
                                    {item.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

export default HomePage;