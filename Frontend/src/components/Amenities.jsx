import { faBowlFood, faChair, faPeopleGroup, faSmokingBan, faSpa, faSwimmingPool } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Amenities() {
    return (
        <div className="py-15 px-5">
            <div>
                <h1 className="text-4xl text-center font-bold pb-1.5">An exquisuite stay, <span className='pinyon-script-regular text-(--third)'>Grand Rivera</span></h1>
                <p className="text-center text-[20px]">Set on beautiful landscape, our hotel sits at the heart of the city. We are less that four kilometers from the Airport. Enjoy our tremondous service and hospitality</p>
            </div>

            <div className="flex flex-col mt-14 justify-center items-center">
                <h2 className="text-3xl font-bold mb-6">Our amenities </h2>
                <div className="grid grid-cols-2 justify-items-start gap-10 w-full max-w-4xl">
                    <div className="text-[17px] flex gap-4">
                        <FontAwesomeIcon icon={faSmokingBan} />
                        <p>Non-smoking rooms</p>
                    </div>
                    <div className="text-2xl flex gap-4">
                        <FontAwesomeIcon icon={faSwimmingPool} />
                        <p>Swimming pool</p>
                    </div>
                    <div className="text-2xl flex gap-4">
                        <FontAwesomeIcon icon={faSpa} />
                        <p>Spa</p>
                    </div>
                    <div className="text-2xl flex gap-4">
                        <FontAwesomeIcon icon={faBowlFood} />
                        <p>Restaurant</p>
                    </div>
                    <div className="text-2xl flex gap-4">
                        <FontAwesomeIcon icon={faChair} />
                        <p>Executive Lounge</p>
                    </div>
                    <div className="text-2xl flex gap-4">
                        <FontAwesomeIcon icon={faPeopleGroup} />
                        <p>Event Halls</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Amenities