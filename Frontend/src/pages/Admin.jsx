import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../context/useAuth";

const ROOM_TYPES = ["Guest Room", "Executive Suite", "Presidential Suite"];

const inputClass =
    "w-full bg-transparent border border-(--text) rounded-lg px-4 py-3 outline-none focus:border-[#FF8C2B]";

const emptyForm = { title: "", type: ROOM_TYPES[0], price: "", details: "" };

function RoomsTab() {
    const [rooms, setRooms] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [files, setFiles] = useState([]);
    const [fileKey, setFileKey] = useState(0); // resets the file input
    const [editing, setEditing] = useState(null); // the room being edited
    const [keep, setKeep] = useState([]); // existing photos to keep while editing
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const loadRooms = useCallback(() => {
        api("/rooms").then(setRooms).catch((err) => setError(err.message));
    }, []);

    useEffect(() => {
        loadRooms();
    }, [loadRooms]);

    const resetForm = () => {
        setForm(emptyForm);
        setFiles([]);
        setFileKey((k) => k + 1);
        setEditing(null);
        setKeep([]);
    };

    const startEdit = (room) => {
        setError("");
        setEditing(room);
        setForm({
            title: room.title,
            type: room.type,
            price: String(room.price),
            details: room.details.join(", "),
        });
        setKeep(room.image);
        setFiles([]);
        setFileKey((k) => k + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleFiles = (e) => {
        const picked = Array.from(e.target.files);
        if (keep.length + picked.length > 8) {
            setError("A room can have at most 8 photos.");
            setFileKey((k) => k + 1);
            return setFiles([]);
        }
        if (picked.some((f) => f.size > 5 * 1024 * 1024)) {
            setError("Each photo must be under 5 MB.");
            setFileKey((k) => k + 1);
            return setFiles([]);
        }
        setError("");
        setFiles(picked);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        if (!form.title.trim() || !form.price)
            return setError("Please enter a title and a price.");
        if (keep.length + files.length === 0)
            return setError("Please add at least one photo.");

        const data = new FormData();
        data.append("title", form.title.trim());
        data.append("type", form.type);
        data.append("price", form.price);
        data.append("details", form.details);
        files.forEach((f) => data.append("images", f));

        setSaving(true);
        try {
            if (editing) {
                data.append("keepImages", JSON.stringify(keep));
                await api(`/rooms/${editing.id}`, { method: "PUT", body: data });
            } else {
                await api("/rooms", { method: "POST", body: data });
            }
            resetForm();
            loadRooms();
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (room) => {
        if (!window.confirm(`Delete "${room.title}"?`)) return;
        setError("");
        try {
            await api(`/rooms/${room.id}`, { method: "DELETE" });
            if (editing?.id === room.id) resetForm();
            loadRooms();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="grid lg:grid-cols-2 gap-8">
            <form
                onSubmit={handleSubmit}
                className="border border-(--text) rounded-2xl p-6 flex flex-col gap-4 self-start"
            >
                <h2 className="text-2xl font-bold">
                    {editing ? `Edit: ${editing.title}` : "Add a room"}
                </h2>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <label className="flex flex-col gap-1">
                    <span className="font-medium">Title</span>
                    <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="Grand Guest Room 002"
                        className={inputClass}
                    />
                </label>

                <div className="grid grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Type</span>
                        <select
                            name="type"
                            value={form.type}
                            onChange={handleChange}
                            className={`${inputClass} bg-(--bg)`}
                        >
                            {ROOM_TYPES.map((t) => (
                                <option key={t} value={t}>
                                    {t}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Price per night</span>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            name="price"
                            value={form.price}
                            onChange={handleChange}
                            placeholder="649"
                            className={inputClass}
                        />
                    </label>
                </div>

                <label className="flex flex-col gap-1">
                    <span className="font-medium">Details (separate with commas)</span>
                    <input
                        name="details"
                        value={form.details}
                        onChange={handleChange}
                        placeholder="workspace, king-size bed, free Wi-Fi"
                        className={inputClass}
                    />
                </label>

                {editing && keep.length > 0 && (
                    <div className="flex flex-col gap-2">
                        <span className="font-medium">Current photos</span>
                        <div className="flex flex-wrap gap-3">
                            {keep.map((url) => (
                                <div key={url} className="relative">
                                    <img
                                        src={url}
                                        alt=""
                                        className="w-20 h-20 rounded-lg object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setKeep(keep.filter((u) => u !== url))}
                                        aria-label="Remove photo"
                                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-sm leading-6"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <label className="flex flex-col gap-1">
                    <span className="font-medium">
                        {editing ? "Add more photos" : "Photos"} (up to 8 in total, 5 MB each)
                    </span>
                    <input
                        key={fileKey}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFiles}
                        className={inputClass}
                    />
                    {files.length > 0 && (
                        <span className="text-sm opacity-70">
                            {files.length} new photo{files.length > 1 ? "s" : ""} selected
                        </span>
                    )}
                </label>

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={saving}
                        className="grow bg-(--btn-bg) text-(--btn-text) font-semibold py-3 rounded-lg hover:opacity-85 transition disabled:opacity-50"
                    >
                        {saving ? "Saving..." : editing ? "Save changes" : "Add room"}
                    </button>
                    {editing && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="px-5 border border-(--text) rounded-lg font-semibold hover:opacity-85 transition"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold">Rooms ({rooms.length})</h2>
                {rooms.length === 0 && <p className="opacity-70">No rooms yet.</p>}
                {rooms.map((room) => (
                    <div
                        key={room.id}
                        className={`border rounded-xl p-3 flex flex-row justify-center item-center gap-4 ${editing?.id === room.id
                                ? "border-(--bg)"
                                : "border-(--text)"
                            }`}
                    >
                        <div className="grow">
                            <p className="font-semibold">{room.title}</p>
                            <p className="text-sm opacity-70">
                                {room.type} · ${room.price.toLocaleString()}
                            </p>
                        </div>

                        <div>
                            {room.image[0] ? (
                                <img
                                    src={room.image[0]}
                                    alt=""
                                    className="w-20 h-20 mb-3 mt-3 rounded-lg object-cover"
                                />
                            ) : (
                                <div className="w-20 h-20 rounded-lg border border-(--text)" />
                            )}

                            <div className="flex gap-2">
                                <button
                                    onClick={() => startEdit(room)}
                                    className="border border-(--text) rounded-lg px-3 py-1 text-sm hover:bg-(--text) hover:text-(--bg) transition"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(room)}
                                    className="text-red-500 border border-red-500 rounded-lg px-3 py-1 text-sm hover:bg-red-500 hover:text-white transition"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function BookingsTab() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        api("/bookings")
            .then(setBookings)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div className="overflow-x-auto">
            <h2 className="text-2xl font-bold mb-4">
                Bookings ({bookings.length})
            </h2>
            <table className="w-full text-left border-collapse min-w-[720px]">
                <thead>
                    <tr className="border-b border-(--text)">
                        {["Reference", "Room", "Guest", "Dates", "Total", "Status"].map(
                            (h) => (
                                <th key={h} className="py-2 pr-4 font-semibold">
                                    {h}
                                </th>
                            )
                        )}
                    </tr>
                </thead>
                <tbody>
                    {bookings.map((b) => (
                        <tr key={b.id} className="border-b border-(--text)">
                            <td className="py-2 pr-4 font-mono">{b.reference}</td>
                            <td className="py-2 pr-4">{b.room_title}</td>
                            <td className="py-2 pr-4">
                                {b.guest_name}
                                <br />
                                <span className="text-sm opacity-70">{b.guest_email}</span>
                                {b.guest_phone && (
                                    <>
                                        <br />
                                        <span className="text-sm opacity-70">{b.guest_phone}</span>
                                    </>
                                )}
                            </td>
                            <td className="py-2 pr-4">
                                {b.check_in} → {b.check_out}
                            </td>
                            <td className="py-2 pr-4">{b.total_price.toLocaleString()}</td>
                            <td
                                className={`py-2 pr-4 font-semibold ${b.status === "confirmed" ? "text-green-600" : "text-red-500"
                                    }`}
                            >
                                {b.status}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {bookings.length === 0 && <p className="mt-4 opacity-70">No bookings yet.</p>}
        </div>
    );
}

function Admin() {
    const { user, loading } = useAuth();
    const [tab, setTab] = useState("rooms");

    if (loading)
        return <p className="text-(--text) bg-(--bg) text-center py-20">Loading...</p>;
    // This only hides the page. The API itself checks the admin role on every request.
    if (!user || user.role !== "admin") return <Navigate to="/login" replace />;

    return (
        <div className="text-(--text) bg-(--bg) min-h-[80vh] px-5 py-10">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Admin</h1>

                <div className="flex gap-2 mb-8">
                    {["rooms", "bookings"].map((t) => (
                        <button
                            key={t}
                            onClick={() => setTab(t)}
                            className={`px-5 py-2 rounded-full border border-(--text)/60 font-semibold capitalize transition ${tab === t ? "bg-(--text) text-(--bg)" : ""
                                }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                {tab === "rooms" ? <RoomsTab /> : <BookingsTab />}
            </div>
        </div>
    );
}

export default Admin;