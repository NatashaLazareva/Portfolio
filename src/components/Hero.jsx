import { heroBtns } from "../constant/data";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Hero = () => {
    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {
        let tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                scrub: 0.5,
                pin: true,
            //  markers: true
            }
        });

        tl.to(".dot", {scale:1.2});
    }, []);

    return (
    <section className='hero mt-28 py-14 lg:py-28 overflow-hidden min-h-full' id="#">
        <div className="container">
            <div className="grid gap-14 md:grid-cols-3 md:items-center">
                {/* Content */}
                <div className="z-100">
                    <p className='text-lg md:text-xl font-light text-[#ff87dc] text-right'>Hi Everyone 👋 I'm Natalia Lazareva!</p>                        
                    <h1 className='flex flex-wrap justify-end text-2xl md:text-3xl my-[10px_16px]'> 
                        <span className="ml-auto inline-block h-12 overflow-hidden">
                            <span className="animate-flip flex"><span className="ml-auto text-white p-[4px_12px] h-[45px] inline-block mb-[45px] bg-[#ff87dc]">Web</span></span>
                            <span className="flex"><span className="ml-auto text-white p-[4px_12px] h-[45px] inline-block mb-[45px] bg-[#91a6ff]">Wordpress</span></span>
                            <span className="flex"><span className="ml-auto text-white p-[4px_12px] h-[45px] inline-block mb-[45px] bg-[#ff5153]">FrontEnd</span></span>
                        </span>
                        <span className="inline-block h-12 ml-1">Developer</span></h1>
                    <p className="text-right">Passionate full stack developer with 8+ years of experience building scalable web applications.</p>
                </div>
                <div className='rounded-full overflow-hidden mx-auto'>
                    <span className="dot"></span>
                    <img src="/images/avatar.png" width={350} height={350} className='max-w-[280px] md:max-w-[450px] w-full h-full object-cover object-top z-100' />
                </div>
                {/* Hero Buttons */}
                <div className="flex flex-col gap-4 mt-8 h-full justify-evenly">
                    {heroBtns.map((item, i) => (
                        <a href={item.href} 
                            className={`group btn inline-flex font-Inter no-underline text-gray-900 uppercase text-xl md:text-2xl font-bold relative before:absolute before:left-0 before:w-full before:h-2 before:bottom-[3px] before:bg-[#ff87dc] before:-z-1 before:transition-all hover:before:h-full hover:before:bottom-0  ${i%2 == 0 ? 'mr-0 ml-auto' : 'mr-auto'}  transition-all`} 
                            key={item.id} 
                            download={item.isDownloadable}
                        >
                            {item.label}
                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none" className="group-hover:rotate-45 transition-all ml-4"><path d="M1.81213 19.1203L19.4395 1.43779M5.76584 1.24781L19.6484 1.2279L19.6922 15.1104" stroke="#101828" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    </section>)
}

export default Hero;