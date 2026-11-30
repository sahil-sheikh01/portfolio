import { useEffect } from "react";
import { LuX } from "react-icons/lu";
import { navItems } from "../assets/assets";

const Sidebar = ({menu, setMenu}) => {

    useEffect(() => {
        document.body.style.overflow = menu ? "hidden" : "auto"

        return() => {
            document.body.style.overflow = "auto"
        };
    }, [menu]);

    return (
        <div className={`fixed sm:hidden top-0 right-0 z-20 w-[73%] h-screen bg-(--secondary-color)/50 backdrop-blur-md transition-transform duration-500 ease-out ${menu ? "translate-x-0" : "translate-x-full"}`}>
            <p onClick={() => setMenu(false)} className="flex justify-end text-(--primary-color) text-lg p-4 cursor-pointer hover:bg-accent-green active:bg-accent-green transition-colors duration-300">
                <LuX />
            </p>
            <hr className="text-(--primary-color)/50" />
            {
                navItems.map((item, index) => (
                    <div key={index}>
                        <a href={item.href}>
                            <p onClick={() => setMenu(false)} className="text-(--primary-color) font-body text-lg px-6 py-3 cursor-pointer hover:bg-accent-green active:bg-accent-green transition-colors duration-300">{item.name}</p>
                        </a>
                        <hr className="text-(--primary-color)/50" />
                    </div>
                ))
            }
        </div>
    )
}

export default Sidebar