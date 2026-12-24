import { Link } from "react-router-dom";
import guestRoom from "../assets/Images/pexels-chrislyn-dsouza-424969149-34496702.jpg";
import executive from "../assets/Images/pexels-mographe-34672512.jpg";
import presidential from "../assets/Images/pexels-ranamatloob567-26886814.jpg";

const rooms = [
    { name: "Guest Rooms", image: guestRoom },
    { name: "Executive Suites", image: executive },
    { name: "Presidential Suites", image: presidential },
];

function HomeRooms() {
    return (
        <div className="py-15 px-5">
            <h1 className="text-4xl text-center font-bold pb-1.5">Rooms & Suites</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 max-w-7xl mx-auto">
                {rooms.map((room) => (
                    <Link to="/rooms">
                        <div key={room.name} className="relative h-100 overflow-hidden rounded-2xl border border-[#E8D8B9]">
                            <img src={room.image} alt={room.name} className="w-full h-full object-cover" />

                            <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/55">
                                <h2 className="text-3xl lg:text-4xl text-center font-semibold text-[#E8D8B9]">
                                    {room.name}
                                </h2>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            <div className="flex justify-center mt-6">
                <Link to="/rooms"><button className="btn">Book Now</button></Link>
            </div>
        </div>
    );
}

export default HomeRooms;