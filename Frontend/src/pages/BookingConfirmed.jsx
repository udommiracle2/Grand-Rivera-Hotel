import { Link, useLocation } from "react-router-dom";

function BookingConfirmed() {
    const booking = useLocation().state?.booking;

    if (!booking)
        return (
            <div className="text-(--text) bg-(--bg) text-center py-20">
                <p>No booking to show.</p>
                <Link to="/rooms" className="underline font-semibold">
                    Browse rooms
                </Link>
            </div>
        );

    const rows = [
        ["Room", booking.room_title],
        ["Check-in", booking.check_in],
        ["Check-out", booking.check_out],
        ["Guest", booking.guest_name],
        ["Email", booking.guest_email],
        ["Total", booking.total_price.toLocaleString()],
    ];

    return (
        <div className="text-(--text) bg-(--bg) min-h-[70vh] flex items-center justify-center px-5 py-10">
            <div className="w-full max-w-md border border-[#E8D8B9]/60 rounded-2xl p-8 text-center">
                <h1 className="text-3xl font-bold">Booking confirmed</h1>
                <p className="mt-2 opacity-80">Your booking reference is</p>
                <p className="text-4xl font-bold tracking-widest my-4 text-[#FF8C2B]">
                    {booking.reference}
                </p>
                <p className="text-sm opacity-80 mb-6">
                    Save this reference. You need it with your email to view or cancel
                    your booking.
                </p>

                <dl className="text-left flex flex-col gap-2 border-t border-[#E8D8B9]/60 pt-4">
                    {rows.map(([label, value]) => (
                        <div key={label} className="flex justify-between gap-4">
                            <dt className="opacity-70">{label}</dt>
                            <dd className="font-medium text-right">{value}</dd>
                        </div>
                    ))}
                </dl>

                <Link
                    to="/"
                    className="inline-block mt-6 bg-(--btn-bg) text-(--btn-text) font-semibold px-6 py-3 rounded-lg hover:opacity-85 transition"
                >
                    Back to home
                </Link>
                <Link to="/find-booking" className="block mt-4 text-sm underline">
                    View or cancel this booking later
                </Link>
            </div>
        </div>
    );
}

export default BookingConfirmed;