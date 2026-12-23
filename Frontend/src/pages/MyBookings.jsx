import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/useAuth";
import BookingCard from "../components/BookingCard";

function MyBookings() {
    const { user, loading: authLoading } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cancellingId, setCancellingId] = useState(null);

    useEffect(() => {
        if (!user) return;
        api("/bookings/mine")
            .then(setBookings)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [user]);

    const handleCancel = async (booking) => {
        if (!window.confirm("Cancel this booking? This cannot be undone.")) return;
        setCancellingId(booking.id);
        setError("");
        try {
            await api("/bookings/cancel", {
                method: "POST",
                body: { reference: booking.reference },
            });
            setBookings((list) =>
                list.map((b) =>
                    b.id === booking.id ? { ...b, status: "cancelled" } : b
                )
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setCancellingId(null);
        }
    };

    if (authLoading)
        return <p className="text-(--text) bg-(--bg) text-center py-20">Loading...</p>;
    if (!user) return <Navigate to="/login" replace />;

    return (
        <div className="text-(--text) bg-(--bg) min-h-[70vh] px-5 py-10">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-center">My bookings</h1>

                {error && <p className="text-red-500 text-center mt-4">{error}</p>}
                {loading && <p className="text-center mt-8">Loading...</p>}

                {!loading && bookings.length === 0 && (
                    <div className="text-center mt-8">
                        <p className="opacity-80">You have no bookings yet.</p>
                        <Link to="/rooms" className="underline font-semibold">
                            Browse rooms
                        </Link>
                    </div>
                )}

                <div className="grid gap-6 mt-8 md:grid-cols-2">
                    {bookings.map((b) => (
                        <BookingCard
                            key={b.id}
                            booking={b}
                            cancelling={cancellingId === b.id}
                            onCancel={() => handleCancel(b)}
                        />
                    ))}
                </div>

                <p className="text-center text-sm opacity-70 mt-8">
                    Booked before creating an account?{" "}
                    <Link to="/find-booking" className="underline font-semibold">
                        Find it with your reference
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default MyBookings;