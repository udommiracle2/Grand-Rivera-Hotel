import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="text-(--text) bg-(--bg) min-h-[70vh] flex items-center justify-center px-5 py-10">
            <div className="text-center max-w-md">
                <p className="pinyon-script-regular text-[96px] leading-none text-(--text)">
                    404
                </p>
                <h1 className="text-3xl font-bold mt-4">Page not found</h1>
                <p className="mt-2 opacity-80">
                    The page you're looking for doesn't exist or may have been moved.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link
                        to="/"
                        className="bg-(--btn-bg) text-(--btn-text) font-semibold px-6 py-3 rounded-lg hover:opacity-85 transition"
                    >
                        Back to home
                    </Link>
                    <Link
                        to="/rooms"
                        className="border border-(--text)/60 font-semibold px-6 py-3 rounded-lg hover:opacity-85 transition"
                    >
                        Browse rooms
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default NotFound;