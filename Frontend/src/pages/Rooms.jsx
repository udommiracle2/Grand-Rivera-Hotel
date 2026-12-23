import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

// label shown on the tab, and the exact room type stored in the database
const roomOptions = [
  { label: "All", type: null },
  { label: "Guest Rooms", type: "Guest Room" },
  { label: "Executive Suites", type: "Executive Suite" },
  { label: "Presidential Suites", type: "Presidential Suite" },
];

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    api("/rooms")
      .then(setRooms)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const selectedType = roomOptions[active].type;
  const filtered = selectedType
    ? rooms.filter((room) => room.type === selectedType)
    : rooms;

  return (
    <div className="py-15 px-5 bg-(--bg) text-(--text)">
      {/* Tabs */}
      <div className="relative grid grid-cols-4 w-full border border-(--text)/60 max-w-2xl mx-auto rounded-full p-1">
        {/* Sliding pill */}
        <span
          className="absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/4)] rounded-full bg-(--text) transition-transform duration-300"
          style={{ transform: `translateX(${active * 100}%)` }}
        />

        {roomOptions.map((item, i) => (
          <button
            key={item.label}
            onClick={() => setActive(i)}
            className={`relative cursor-pointer z-10 py-2 text-xs sm:text-sm md:text-base font-semibold transition-colors duration-300 ${active === i ? "text-(--bg)" : ""
              }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading && <p className="text-center mt-10">Loading rooms...</p>}
      {error && <p className="text-center mt-10 text-red-500">{error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p className="text-center mt-10 opacity-70">No rooms available yet.</p>
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 max-w-7xl mx-auto">
        {filtered.map((room) => (
          <div
            key={room.id}
            className="border border-(--text)/60 rounded-2xl overflow-hidden flex flex-col"
          >
            {room.image[0] ? (
              <img
                src={room.image[0]}
                alt={room.title}
                className="h-64 w-full object-cover"
              />
            ) : (
              <div className="h-64 flex items-center justify-center opacity-60">
                No photo yet
              </div>
            )}

            <div className="p-4 flex flex-col gap-3 grow">
              <div>
                <h2 className="text-xl font-bold">{room.title}</h2>
                <p>
                  ${room.price.toLocaleString()}{" "}
                  <span className="opacity-70">per night</span>
                </p>
              </div>

              <Link
                to={`/book/${room.id}`}
                className="mt-auto text-center bg-(--btn-bg) text-(--btn-text) font-semibold py-2 rounded-lg hover:opacity-85 transition"
              >
                Book now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Rooms;