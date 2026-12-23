const todayStr = () => new Date().toISOString().slice(0, 10);

function BookingCard({ booking, onCancel, cancelling }) {
    const canCancel =
        booking.status === "confirmed" && booking.check_in > todayStr();

    const rows = [
        ["Check-in", booking.check_in],
        ["Check-out", booking.check_out],
        ["Guest", booking.guest_name],
        ["Email", booking.guest_email],
        ["Total", booking.total_price.toLocaleString()],
    ];

    return (
        <div className="border border-(--text) rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm opacity-70">Reference</p>
                    <p className="text-2xl font-bold tracking-widest text-[#FF8C2B]">
                        {booking.reference}
                    </p>
                </div>
                <span
                    className={`text-sm font-semibold px-3 py-1 rounded-full border ${booking.status === "confirmed"
                            ? "border-green-600 text-green-600"
                            : "border-red-500 text-red-500"
                        }`}
                >
                    {booking.status === "confirmed" ? "Confirmed" : "Cancelled"}
                </span>
            </div>

            <h2 className="text-xl font-bold mt-4">{booking.room_title}</h2>

            <dl className="mt-3 flex flex-col gap-2">
                {rows.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4">
                        <dt className="opacity-70">{label}</dt>
                        <dd className="font-medium text-right">{value}</dd>
                    </div>
                ))}
            </dl>

            {canCancel && (
                <button
                    onClick={onCancel}
                    disabled={cancelling}
                    className="mt-5 w-full border border-red-500 text-red-500 font-semibold py-2 rounded-lg hover:bg-red-500 hover:text-white transition disabled:opacity-50"
                >
                    {cancelling ? "Cancelling..." : "Cancel booking"}
                </button>
            )}
        </div>
    );
}

export default BookingCard;