import { useState, useRef } from "react";
import { navItems } from "../constant/data";
//import ToggleTheme from "./ToggleTheme";
import { RiMenuLine, RiCloseLine } from "@remixicon/react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import SplitText from 'gsap/SplitText';


const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState(navItems[0].id);
    const handleLinkClick = (id) => {
        setIsMenuOpen(false);
        setActiveLink(id);
    }

    const menuRef = useRef([]);

    // useGSAP(() => {
    //     menuRef.current.forEach((el) => {
    //         const split = new SplitText(el, {type: "chars"});
    //         el.split = split;
    //     });
    // });


    // const onEnter = (el) => {
    //         console.log(el.split); 
    //     gsap.to(el.split.chars, {
    //         y: -10,
    //         stagger: 0.03,
    //         duration: 0.4,
    //         ease: "power3.out",
    //         color: '#00b894',
    //         repeat: 1, 
    //         yoyo: true,
    //     });
    // }

    // const onLeave = (el) => {
    //     gsap.to(el.split.chars,  {
    //         y: 0,
    //         stagger: 0.02,
    //         duration: 0.3,
    //         ease: "power3.out",
    //         color: "#000",
    //     })
    // }

    return (
        <header className="fixed top-0 left-0 w-full pt-3 z-40">
            <div className="container">
                <div className="flex items-center justify-between bg-zinc-100/80
                 px-4 py-3 dark:bg-zinc-900 backdrop-blur-lg">
                    {/* social Links */}
                    <div className="w-100 mr-5">
                        <a className="font-Poppins font-weight-400 text-3xl" href="/">Natalia<br/> Lazareva</a>
                    </div>

                    {/* mobile menu */}
                    <ul className={`lg:hidden absolute top-full right-6 bg-zinc-200 
                        min-w-36 mt-3 rounded-lg p-5 space-y-3 scale-y-0 transition-transform
                        origin-top-right dark:bg-zinc-800 ${isMenuOpen ? 'scale-y-100' : ''}`}>
                        {navItems.map((item, i) => (
                            <li key={item.id}>
                                <a href={item.href} 
                                    className={`font-medium ${activeLink === item.id ? '!text-emerald-700' : ''}`}
                                    onClick={() => handleLinkClick(item.id)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* desktop menu */}
                    <ul className="hidden lg:flex gap-8 items-end">
                        {navItems.map((item, i) => (
                            <li key={item.id}>
                                <a href={item.href}
                                    className={`text-lg tracking-wide py-3 relative transition-all duration-300 ease-in-out bg-clip-text bg-size-[200%_100%] bg-[position:-100%]
 font-semibold bg-linear-to-r from-pink via-pink via-50% to-black to-50% text-transparent hover:bg-left ${activeLink === item.id ? '!text-pink before:w-full' : ''} 
 before:block before:absolute before:-bottom-[3px] before:left-0 before:w-0 before:h-[3px] before:transition-all before:duration-300 before:ease-in-out hover:before:w-full before:bg-pink`}
                                    onClick={() => handleLinkClick(item.id)}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* <ToggleTheme /> */}
                    <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <RiCloseLine /> : <RiMenuLine />}
                    </button>
                </div>
            </div>
        </header>
    )
}

export default  Header;