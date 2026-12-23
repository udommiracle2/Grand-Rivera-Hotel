import { faFacebook, faInstagram, faTiktok, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import footerImg from "../assets/Images/pexels-the-ghazi-2152398165-36353416.jpg"

const links = [
  { to: "/", name: "Home" },
  { to: "/rooms", name: "Rooms" },
  { to: "/contact", name: "Contact" },
  { to: "/find-booking", name: "Manage booking" },
  // { to: "/halls", name: "Halls" },
];

function Footer() {
  const currentYear = new Date().getFullYear();


  return (
    <div className="relative w-full text-(--text) bg-(--bg)">
      <img src={footerImg} alt="Event Halls" className="w-full h-[65vh] object-cover" />
      <div className="absolute inset-0 z-40 bg-black/50 text-center flex flex-col justify-center items-center">
        <div className="flex flex-col text-center gap-5">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className='transition-colors text-[16px] duration-300 text-[#E8D8B9] md:text-[19px]'
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="flex text-2xl text-[#E8D8B9] gap-4 mt-9">
          <a href=""><FontAwesomeIcon icon={faInstagram} /></a>
          <a href=""><FontAwesomeIcon icon={faTiktok}/></a>
          <a href=""><FontAwesomeIcon icon={faXTwitter}/></a>
          <a href=""><FontAwesomeIcon icon={faFacebook}/></a>
        </div>
        <div className="mt-25 text-[12px] text-[#E8D8B9] md:text-[15px]">
          &copy; {currentYear} Grand Rivera. All rights reserved.
        </div>
      </div>
    </div>
  )
}

export default Footer