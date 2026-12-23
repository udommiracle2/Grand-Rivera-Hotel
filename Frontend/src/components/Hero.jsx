import { Link } from "react-router-dom"
import heroVid from "../assets/Images/13680150_1280_720_60fps.mp4"

function Hero() {
  return (
    <div>
      <div className="relative h-[100vh]">
        <video className="h-screen w-full object-cover" autoPlay muted loop playsInline src={heroVid}></video>
      
        <div className="absolute inset-0 bg-black/50 w-full h-screen text-[#E8D8B9]  flex flex-col item-center justify-center text-center px-4">
          <h1 className="pinyon-script-regular text-6xl md:text-9xl">Grand <span className="pinyon-script-regular text-(--third)">Rivera</span></h1>
          <p className="text-2xl">A place to call home</p>
          <div className="flex justify-center mt-6">
            <Link to="/rooms"><button className="btn">Book Now</button></Link>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Hero