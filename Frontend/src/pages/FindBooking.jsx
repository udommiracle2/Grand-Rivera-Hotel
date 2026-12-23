import { useState } from "react";
import { api } from "../api";
import BookingCard from "../components/BookingCard";

const inputClass =
    "w-full bg-transparent border border-(--text) rounded-lg px-4 py-3 outline-none focus:border-[#FF8C2B]";

function FindBooking() {
    const [form, setForm] = useState({ reference: "", email: "" });
    const [booking, setBooking] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [cancelling, setCancelling] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setBooking(null);
        if (!form.reference.trim() || !form.email.trim())
            return setError("Please enter your reference and email.");

        setLoading(true);
        try {
            const data = await api("/bookings/lookup", {
                method: "POST",
                body: form,
            });
            setBooking(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async () => {
        if (!window.confirm("Cancel this booking? This cannot be undone.")) return;
        setCancelling(true);
        setError("");
        try {
            await api("/bookings/cancel", {
                method: "POST",
                body: { reference: booking.reference, email: booking.guest_email },
            });
            setBooking({ ...booking, status: "cancelled" });
        } catch (err) {
            setError(err.message);
        } finally {
            setCancelling(false);
        }
    };

    return (
        <div className="text-(--text) bg-(--bg) min-h-[70vh] px-5 py-15">
            <div className="max-w-md mx-auto flex flex-col gap-6">
                <form
                    onSubmit={handleSubmit}
                    className="border border-(--text) rounded-2xl p-8 flex flex-col gap-5"
                >
                    <div className="text-center">
                        <h1 className="text-3xl font-bold">Find my booking</h1>
                        <p className="mt-1 opacity-80">
                            Enter the reference we gave you and the email you booked with
                        </p>
                    </div>

                    {error && (
                        <p className="text-sm text-red-500 text-center">{error}</p>
                    )}

                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Booking reference</span>
                        <input
                            name="reference"
                            value={form.reference}
                            onChange={handleChange}
                            placeholder="GR-XXXXXX"
                            className={`${inputClass} uppercase`}
                        />
                    </label>

                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Email</span>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            className={inputClass}
                        />
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-(--btn-bg) cursor-pointer text-(--btn-text) font-semibold py-3 hover:opacity-85 transition disabled:opacity-50"
                    >
                        {loading ? "Searching..." : "Find booking"}
                    </button>
                </form>

                {booking && (
                    <BookingCard
                        booking={booking}
                        onCancel={handleCancel}
                        cancelling={cancelling}
                    />
                )}
            </div>
        </div>
    );
}

export default FindBooking;