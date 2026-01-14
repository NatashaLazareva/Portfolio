import { useRef } from "react";
import { socialLinks } from "../constant/data";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Footer = () => {
    const btnContainer = useRef(null);
    const btn = useRef(null);
    const btnText = useRef(null);


    const onBtnMove = (e) => {
        const rect = btnContainer.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Move the button background (faster)
        gsap.to(btn.current, {
            x: x * 0.4,
            y: y * 0.4,
            duration: 0.5,
            ease: "power2.out"
        });

        // Move the text (slower - creates depth)
        gsap.to(btnText.current, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.5,
            ease: "power2.out"
        });
    }

    const onBtnLeave = () => {
        // Reset both elements with that nice elastic bounce
        gsap.to([btn.current, btnText.current], {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.3)" 
        });
    }


    return (
        <section id="contact" className="pt-20 md:pt-40 bg-gray-800 text-white">
            <div className="container text-center">
                <h2 className="mb-10 -rotate-3 font-extrabold text-white text-4xl md:text-6xl xl:text-8xl font-Inter text-center bg-cyan-300 px-4 lg:px-12 pt-1 pb-2 lg:pt-2 lg:pb-4 rounded-md inline-block mx-auto relative shadow-lg drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] text-stroke md:text-stroke text-shadow [paint-order:stroke_fill]">Contact me</h2>
                <p className="text-2xl">Let’s start the conversation</p>
                <div className="inline-block p-10" onMouseMove={onBtnMove} onMouseLeave={onBtnLeave} ref={btnContainer}>
                    <a href="mailto:natalia.lazareva.2705@gmail.com" className="relative inline-flex content-center justify-center overflow-hidden py-5 w-[200px] h-[200px] border-cyan-300 border-2 border-solid text-cyan-300 before:block before:bg-[#dd648a] before:h-full before:w-full before:absolute before:-z-1 before:translate-y-full before:transition-all before:t-0 hover:text-white hover:border-[#dd648a] hover:before:translate-y-none rounded-full transition-all cursor-pointer" ref={btn}>
                        <span className="inline-block pointer-events-none self-center text-2xl font-Source-Code-Pro font-black" ref={btnText}>Contact</span>
                    </a>
                </div>
                <ul className="flex justify-center py-5 gap-2">
                    {socialLinks.map((social) => (
                        <li key={social.id}>
                            <a href={social.link} className="hover:text-cyan-300 transition-colors"><social.icon/></a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Footer;