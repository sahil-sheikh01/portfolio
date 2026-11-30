import { useEffect, useState } from "react";
import { navItems } from "../assets/assets";
import { LuMenu, LuMoon, LuSun } from "react-icons/lu";
import Sidebar from "../components/Sidebar";

const Navbar = () => {

    const [menu, setMenu] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkMode);
    }, [darkMode]);

    return (
        <>
            <nav className="animate-slide-down fixed top-0 w-full z-10 px-6 sm:px-12 py-6 flex justify-between border-b border-(--secondary-color)/30 backdrop-blur-md">
                <a href="#home">
                    <h1 className="font-bold cursor-pointer">PORTFOLIO</h1>
                </a>
                <ul className="hidden gap-6 font-body text-lg sm:flex">
                    {
                        navItems.map((item, index) => (
                            <a key={index} href={item.href}>
                                <li className="cursor-pointer">{item.name}</li>
                            </a>
                        ))
                    }
                </ul>
                <div className="flex items-center gap-6">
                    <button onClick={() => setDarkMode(prev => !prev)} className="cursor-pointer">
                        {
                            darkMode ? <LuSun /> : <LuMoon />
                        }
                    </button>
                    <button onClick={() => setMenu(prev => !prev)} className="flex sm:hidden cursor-pointer">
                        <LuMenu />
                    </button>
                </div>
            </nav>

            <Sidebar menu={menu} setMenu={setMenu} />
        </>
    )
}

export default Navbar