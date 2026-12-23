import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

// "James Bucky" -> "JB", "Madonna" -> "M"
const getInitials = (name = "") => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    const first = Array.from(parts[0])[0];
    const last = parts.length > 1 ? Array.from(parts[parts.length - 1])[0] : "";
    return (first + last).toUpperCase();
};

function UserMenu({ onNavigate }) {
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    // Close when clicking outside or pressing Escape
    useEffect(() => {
        const onClick = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, []);

    if (!user) return null;

    const close = () => {
        setOpen(false);
        onNavigate?.();
    };

    const itemClass =
        "block w-full text-left px-4 py-2 text-base hover:bg-(--text)/10 transition-colors";

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(!open)}
                aria-label="Account menu"
                aria-expanded={open}
                className="w-10 h-10 rounded-full bg-(--third) text-[#1B2A4A] font-bold text-base flex items-center justify-center cursor-pointer hover:opacity-85 transition"
            >
                {getInitials(user.name)}
            </button>

            {open && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-(--text)/30 bg-(--bg) text-(--text) shadow-lg overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-(--text)/20">
                        <p className="font-semibold truncate">{user.name}</p>
                        <p className="text-sm opacity-70 truncate">{user.email}</p>
                    </div>

                    <Link to="/my-bookings" onClick={close} className={itemClass}>
                        My bookings
                    </Link>

                    {user.role === "admin" && (
                        <Link to="/admin" onClick={close} className={itemClass}>
                            Admin
                        </Link>
                    )}

                    <button
                        onClick={() => {
                            logout();
                            close();
                        }}
                        className={`${itemClass} text-red-500 border-t border-(--text)/20 cursor-pointer`}
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}

export default UserMenu;