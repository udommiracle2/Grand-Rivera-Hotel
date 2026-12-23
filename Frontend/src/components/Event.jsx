import { Link } from "react-router-dom"
import event from "../assets/Images/pexels-mavarodi-33126401.jpg"

function Event() {
    return (
        <div>
            <svg width="0" height="0" className="absolute">
                <clipPath id="wiggle" clipPathUnits="objectBoundingBox">
                    <path d="M0,.1 C.15,0 .3,0 .45,.08 C.6,.16 .8,.14 1,.03 L1,.9 C.85,1 .7,1 .55,.92 C.4,.84 .2,.86 0,.97 Z">
                        <animate
                            attributeName="d"
                            dur="6s"
                            repeatCount="indefinite"
                            values="M0,.1 C.15,0 .3,0 .45,.08 C.6,.16 .8,.14 1,.03 L1,.9 C.85,1 .7,1 .55,.92 C.4,.84 .2,.86 0,.97 Z; M0,.04 C.15,.14 .3,.16 .45,.08 C.6,0 .8,0 1,.1 L1,.96 C.85,.86 .7,.84 .55,.92 C.4,1 .2,1 0,.9 Z; M0,.1 C.15,0 .3,0 .45,.08 C.6,.16 .8,.14 1,.03 L1,.9 C.85,1 .7,1 .55,.92 C.4,.84 .2,.86 0,.97 Z"
                        />
                    </path>
                </clipPath>
            </svg>

            <div className="drop-shadow-[0_0_20px_#FF8C2B]">
                <div className="relative h-[500px]" style={{ clipPath: "url(#wiggle)" }}>
                    <img src={event} alt="Event Halls" className="w-full h-full object-cover" />

                    <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-[#E8D8B9]">Events</h1>
                        <p className="max-w-2xl mt-4 text-[20px] text-[#E8D8B9]">Explore our unique events halls, ranging different seating capacities. We possess three event halls
                            capable of hosting seminars, concerts, award shows & many more.</p>

                        <div className="flex justify-center mt-6">
                            <Link to="/halls"><button className="btn">Book Now</button></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Event