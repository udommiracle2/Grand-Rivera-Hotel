import { faChevronCircleDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";


const faqs = [
    { q: "What time is check-in and check-out?", a: "Check-in starts at 1:00 PM and check-out is at 12:00 PM." },
    { q: "Does Grand Rivera provide free WiFi?", a: "WiFi is free at Grand Rivera." },
    { q: "What is the cancellation policy at Grand Rivera?", a: "Cancellation policies may vary depending on the rate or dates of your reservation. Please refer to your reservation confirmation to verify your cancellation policy. If you need further assistance, call the hotel directly or visit the Help Center. Alternatively, you can cancel your reservation online." },
    { q: "Are pets allowed at Grand Rivera?", a: "Pets are not allowed at Grand Rivera." }
//     { q: "Are musical concerts allowed at Grand Rivera's event halls?", a: "Musical concerts are allowed at Grand Rivera's event halls." }
];

function FAQ() {
    const [openFaq, setOpenFaq] = useState(null);

    return (
        <div className="py-15 px-5">
            <div>
                <h1 className="text-center font-bold pb-1.5">Frequently Asked Questions</h1>
            </div>

            <div>
                {faqs.map((item, i) => {
                    const isOpen = openFaq === i;
                    return (
                        <div key={item.q} className="border mt-6 rounded-xl overflow-hidden">
                            <button
                                onClick={() => setOpenFaq(isOpen ? null : i)}
                                aria-expanded={isOpen}
                                className="w-full flex items-center justify-between gap-4 cursor-pointer p-4 text-left font-semibold text-[14px] md:text-[18px]"
                            >{item.q}
                            <span> <FontAwesomeIcon className="text-[18px]" icon={faChevronCircleDown}/> </span>
                            </button>

                            <div
                                className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="px-4 pb-4 text-[14px] md:text-[18px]">{item.a}</p>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default FAQ