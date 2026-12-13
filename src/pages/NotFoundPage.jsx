import { Link } from "react-router";
import { ArrowLeft, SearchX } from "lucide-react";

function NotFoundPage() {
    return (
        <div className="min-h-[70vh] flex items-center justify-center">
            <div className="text-center">

                <div
                    className="w-20 h-20 mx-auto
                     text-[#b35c24] rounded-2xl
                     flex items-center justify-center animate-pulse"
                >
                    <SearchX size={40} />
                </div>

                <h1 className="text-7xl font-bold text-[#b35c24] mt-6">
                    404
                </h1>

                <h2 className="text-2xl font-semibold text-slate-800 mt-4">
                    Page not found
                </h2>

                <p className="text-slate-500 mt-3">
                    The page you are looking for does not exist.
                </p>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 mt-8
                     bg-[#b35c24] hover:bg-[#7a5036]
                     text-white px-6 py-3 rounded-lg
                     font-medium transition-colors"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>

            </div>
        </div>
    );
}

export default NotFoundPage;