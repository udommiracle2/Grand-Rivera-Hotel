import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/useAuth";
import RoomGallery from "../components/RoomGallery";

const CURRENCY = "$";

const inputClass =
    "w-full bg-transparent border border-(--text) rounded-lg px-4 py-3 outline-none focus:border-[#FF8C2B]";

const todayStr = () => new Date().toISOString().slice(0, 10);

const addDays = (dateStr, n) => {
    const d = new Date(dateStr + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
};

function BookRoom() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [room, setRoom] = useState(null);
    const [loadError, setLoadError] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [guest, setGuest] = useState({ name: "", email: "", phone: "" });
    const [availability, setAvailability] = useState(null);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);


    useEffect(() => {
        api(`/rooms/${id}`)
            .then(setRoom)
            .catch((err) => setLoadError(err.message));
    }, [id]);

    
    const name = guest.name || user?.name || "";
    const email = guest.email || user?.email || "";

    const nights =
        checkIn && checkOut
            ? Math.round(
                (new Date(checkOut + "T00:00:00Z") -
                    new Date(checkIn + "T00:00:00Z")) /
                86400000
            )
            : 0;
    const validDates = nights >= 1;
    const key = `${checkIn}|${checkOut}`;


    useEffect(() => {
        if (!validDates) return;
        api(
            `/bookings/availability?roomId=${id}&checkIn=${checkIn}&checkOut=${checkOut}`
        )
            .then((data) => setAvailability({ key, available: data.available }))
            .catch(() => setAvailability(null));
    }, [id, checkIn, checkOut, validDates, key]);

    const available =
        validDates && availability?.key === key ? availability.available : null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!validDates) return setError("Please choose valid dates.");
        if (!name.trim() || !email.trim())
            return setError("Please enter your name and email.");

        setSubmitting(true);
        try {
            const booking = await api("/bookings", {
                method: "POST",
                body: {
                    roomId: room.id,
                    checkIn,
                    checkOut,
                    guestName: name,
                    guestEmail: email,
                    guestPhone: guest.phone,
                },
            });
            navigate("/booking-confirmed", { state: { booking } });
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    if (loadError)
        return <p className="text-center py-20 text-red-500">{loadError}</p>;
    if (!room) return <p className="text-center py-20">Loading...</p>;

    return (
        <div className="text-(--text) bg-(--bg) px-5 py-10">
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
                <div>
                    <RoomGallery key={room.id} images={room.image} title={room.title} />
                    <h1 className="text-3xl font-bold mt-4">{room.title}</h1>
                    <p className="text-xl mt-1">
                        {CURRENCY}
                        {room.price.toLocaleString()} <span className="opacity-70">per night</span>
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {room.details.map((d) => (
                            <li
                                key={d}
                                className="border border-(--text) rounded-full px-3 py-1 text-sm"
                            >
                                {d}
                            </li>
                        ))}
                    </ul>
                </div>


                <form
                    onSubmit={handleSubmit}
                    className="border border-(--text) rounded-2xl p-6 flex flex-col gap-4"
                >
                    <h2 className="text-2xl font-bold">Book this room</h2>

                    {!user && (
                        <p className="text-sm opacity-80">
                            No account needed.{" "}
                            <Link to="/login" className="underline font-semibold">
                                Log in
                            </Link>{" "}
                            to see all your bookings in one place.
                        </p>
                    )}

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1">
                            <span className="font-medium">Check-in</span>
                            <input
                                type="date"
                                min={todayStr()}
                                value={checkIn}
                                onChange={(e) => {
                                    setCheckIn(e.target.value);
                                    if (checkOut && checkOut <= e.target.value) setCheckOut("");
                                }}
                                className={inputClass}
                            />
                        </label>
                        <label className="flex flex-col gap-1">
                            <span className="font-medium">Check-out</span>
                            <input
                                type="date"
                                min={checkIn ? addDays(checkIn, 1) : todayStr()}
                                value={checkOut}
                                onChange={(e) => setCheckOut(e.target.value)}
                                className={inputClass}
                            />
                        </label>
                    </div>

                    {validDates && (
                        <p
                            className={
                                available === false
                                    ? "text-red-500 font-medium"
                                    : available
                                        ? "text-green-600 font-medium"
                                        : "opacity-70"
                            }
                        >
                            {available === null && "Checking availability..."}
                            {available === true && "Available for these dates"}
                            {available === false && "Not available for these dates"}
                        </p>
                    )}

                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Full name</span>
                        <input
                            value={name}
                            onChange={(e) => setGuest({ ...guest, name: e.target.value })}
                            placeholder="Your name"
                            className={inputClass}
                        />
                    </label>

                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Email</span>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                            placeholder="you@example.com"
                            className={inputClass}
                        />
                    </label>

                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Phone (optional)</span>
                        <input
                            type="tel"
                            value={guest.phone}
                            onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                            placeholder="0801 234 5678"
                            className={inputClass}
                        />
                    </label>

                    {validDates && (
                        <div className="border-t border-(--text) pt-4 flex justify-between text-lg font-semibold">
                            <span>
                                {nights} night{nights > 1 ? "s" : ""}
                            </span>
                            <span>
                                {CURRENCY}
                                {(room.price * nights).toLocaleString()}
                            </span>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={submitting || available === false}
                        className="bg-(--btn-bg) text-(--btn-text) font-semibold py-3 cursor-pointer hover:opacity-85 transition disabled:opacity-50"
                    >
                        {submitting ? "Booking..." : "Confirm booking"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default BookRoom;