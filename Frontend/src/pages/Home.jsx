import Amenities from "../components/Amenities"
// import Event from "../components/Event"
import FAQ from "../components/FAQ"
import Hero from "../components/Hero"
import HomeRooms from "../components/HomeRooms"


function Home() {
  return (
    <>
      <div className="text-(--text) bg-(--bg)">
        <Hero />
        <Amenities />
        <HomeRooms />
        {/* <Event /> */}
        <FAQ/>
      </div>
    </>
  )
}

export default Home
