import { faBowlFood, faChair, faPeopleGroup, faSmokingBan, faSpa, faSwimmingPool } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Amenities() {
    return (
        <div className="py-15 px-5">
            <div>
                <h1 className="text-[25px] text-center font-bold pb-1.5">An exquisuite stay at <span className='pinyon-script-regular text-(--third)'>Grand Rivera</span></h1>
                <p className="text-center text-[14px] md:text-[18px]">Set on beautiful landscape, our hotel sits at the heart of the city. We are less that four kilometers from the Airport. Enjoy our tremondous service and hospitality</p>
            </div>

            <div className="flex flex-col mt-14 justify-center items-center">
                <h2 className="text-[25px] font-bold mb-6">Our amenities </h2>
                <div className="grid grid-cols-2 justify-items-start gap-10 w-full max-w-4xl">
                    <div className="text-[14px] flex gap-4 md:text-[18px]">
                        <FontAwesomeIcon icon={faSmokingBan} />
                        <p>Non-smoking rooms</p>
                    </div>
                    <div className="text-[14px] flex gap-4 md:text-[18px]">
                        <FontAwesomeIcon icon={faSwimmingPool} />
                        <p>Swimming pool</p>
                    </div>
                    <div className="text-[14px] flex gap-4 md:text-[18px]">
                        <FontAwesomeIcon icon={faSpa} />
                        <p>Spa</p>
                    </div>
                    <div className="text-[14px] flex gap-4 md:text-[18px]">
                        <FontAwesomeIcon icon={faBowlFood} />
                        <p>Restaurant</p>
                    </div>
                    <div className="text-[14px] flex gap-4 md:text-[18px]">
                        <FontAwesomeIcon icon={faChair} />
                        <p>Executive Lounge</p>
                    </div>
                    <div className="text-[14px] flex gap-4 md:text-[18px]">
                        <FontAwesomeIcon icon={faPeopleGroup} />
                        <p>Event Halls</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Amenities