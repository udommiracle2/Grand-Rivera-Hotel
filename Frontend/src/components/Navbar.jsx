import { useEffect, useState } from 'react';
import moon from '../assets/Images/moon.png';
import sun from '../assets/Images/sun.png';
import { faBars, faClose } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import { useAuth } from "../context/useAuth";
import UserMenu from "../components/UserMenu";

const links = [
    { to: "/", name: "Home" },
    { to: "/rooms", name: "Rooms" },
    // { to: "/gallery", name: "Gallery" },
    // { to: "/halls", name: "Halls" },
    { to: "/contact", name: "Contact" },
];

function Navbar() {
    const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
    const [open, setOpen] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        document.documentElement.classList.toggle("dark-mode", dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    }, [dark]);

    const linkClass = 'transition-colors duration-300 hover:text-[var(--third)]';

    return (
        <nav className='sticky top-0 z-50 bg-[var(--bg)] text-[var(--text)] px-6 py-4 transition-colors duration-500'>
            <div className='flex flex-wrap items-center justify-between'>
                <Link to="/">  <h2 className='pinyon-script-regular text-[28px] md:text-[36px]'>Grand Rivera</h2> </Link>
                
                <div className='flex items-center gap-4 md:order-3'>
                    {user && (
                        <>
                            {user.role === "admin" && (
                                <Link to="/admin" onClick={() => setOpen(false)} className={linkClass}>
                                    Admin
                                </Link>
                            )}
                            
                            <UserMenu onNavigate={() => setOpen(false)} />
                        </>
                    )}
                    
                    <div className='flex justify-center item-center gap-3'>
                        <button onClick={() => setDark(!dark)} className='cursor-pointer'>
                            <img src={dark ? sun : moon} alt="Theme change" className='w-6 h-6' />
                        </button>

                        <button onClick={() => setOpen(!open)} className='cursor-pointer md:hidden'>
                            <FontAwesomeIcon icon={open ? faClose : faBars} className="text-2xl" />
                        </button>
                    </div>
                    
                </div>

                <div className={`${open ? "max-h-96 pt-3" : "max-h-0"} flex w-full flex-col gap-3 overflow-hidden text-lg transition-all duration-500 md:max-h-none md:w-auto md:flex-row md:pt-0`}>
                    {links.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            onClick={() => setOpen(false)}
                            className={linkClass}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <Link to="/find-booking" onClick={() => setOpen(false)} className={linkClass}>
                        Manage booking
                    </Link>
                
                    {!user && (
                        <div className={`${open ? "max-h-96 pt-3" : "max-h-0"} flex flex-col w-full gap-3 overflow-hidden text-[17px] transition-all duration-500 md:max-h-none md:w-auto md:flex-row md:pt-0`}>
                            <Link to="/login" onClick={() => setOpen(false)} className={linkClass}>Login</Link>
                            <Link to="/register" onClick={() => setOpen(false)} className={linkClass}>Register</Link>
                        </div>
                    )}

                
                </div>
            </div>
        </nav>
    );
}

export default Navbar;