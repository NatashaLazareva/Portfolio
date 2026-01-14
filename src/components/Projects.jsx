import { useState } from "react";
import { projectsItems } from "../constant/data";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Cursor from './Cursor';

const Projects = () => {
    
    const [isCursorActive, setIsCursorActive] = useState(false);

    gsap.registerPlugin(ScrollTrigger);

    useGSAP(() => {
        const bgColors = ['#EAEDF4', '#F7EBEC', "#E2EEFA", "#eef1f6"]
        const details = gsap.utils.toArray(".desktopContentSection:not(:first-child)")
        const photos = gsap.utils.toArray(".desktopPhoto:not(:first-child)")

        //only set opacity:0 to start
        gsap.set(photos, {opacity:0})


        // create
        let mm = gsap.matchMedia();

        // add a media query. When it matches, the associated function will run
        mm.add("(min-width: 641px)", () => {

            // this setup code only runs when viewport is at least 600px wide
            console.log("desktop")
            
            ScrollTrigger.create({
                trigger:".projects-list",
                start:"top top",
                end:"bottom bottom",
                pin:".right"
            })

            //create scrolltrigger for each details section
            //trigger photo animation when headline of each details section 
            //reaches 80% of window height
            details.forEach((detail, index)=> {

                let headline = detail.querySelector("h3")
                let animation = gsap.timeline()
                    .to(photos[index], {opacity:1, zIndex:10, ease: "expo" })
                    .to('.projects-list', {backgroundColor: bgColors[index], ease: "expo"}, '<0.001');
                
                
                ScrollTrigger.create({
                    trigger:headline,	
                    start:"top 85%",
                    end:"top 85%",		
                    animation:animation,
                    toggleActions:"restart none reverse none",
                    markers:false,
                })
            })
                
            
        
            return () => { // optional
                // custom cleanup code here (runs when it STOPS matching)
                console.log("mobile")
            };
        });
    }, []);

    return (
        <>        
            <section className="pt-20 z-100 bg-[#fae1ee]" id="projects">
                <div className="container text-center">
                    {/* {Title} */}
                    <h2 className="mb-10 rotate-3 font-extrabold text-white text-3xl md:text-6xl xl:text-8xl font-Inter text-center bg-[#09B78A] px-4 lg:px-12 pt-1 pb-2 lg:pt-2 lg:pb-4 rounded-md inline-block mx-auto relative shadow-lg drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] text-stroke md:text-stroke text-shadow [paint-order:stroke_fill]">Projects</h2>
                    <p className="text-2xl">Explore a selection of my recent work</p>
                </div>
                <div className="projects-list flex py-5">
                    <div className="hidden sm:block w-6/12">
                        <div className="m-auto w-4/5">
                            {projectsItems.map((item, i) => (
                                <div key={item.id} 
                                    className="desktopContentSection min-h-screen flex flex-col items-start justify-center"
                                    style={{'--color-project': item.color}}>
                                    <h3 className='text-4xl text-project mb-5 transition-colors'>{item.title}</h3>
                                    <p className="text-2xl line-clamp-2 hover:line-clamp-none">{item.text}</p>

                                    {/* tags */}
                                    <div className="flex gap-2 pt-5 flex-wrap">
                                        {item.tags.map((tag, index) => (
                                            <span key={index} className='px-3 py-1 text-md bg-gray-100 rounded-full border border-project text-project font-medium'>{tag}</span>
                                        ))}
                                    </div>
                                    <a href={item.link} target="_blank" rel="noreferrer noopener" className='group btn z-1 mt-7 inline-flex font-Inter no-underline text-gray-900 uppercase text-lg font-bold relative before:absolute before:left-0 before:w-full before:h-2 before:bottom-[3px] before:bg-project before:opacity-30 before:-z-1 before:transition-all hover:before:h-full hover:before:bottom-0 transition-all'>
                                        View More
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 21 21" fill="none" className="group-hover:rotate-45 transition-all ml-4"><path d="M1.81213 19.1203L19.4395 1.43779M5.76584 1.24781L19.6484 1.2279L19.6922 15.1104" stroke="#101828" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="right sm:h-screen w-full sm:w-6/12 flex flex-col items-start justify-center">
                        <div className="block sm:hidden">
                            <div className="container">
                                {projectsItems.map((item, i) => (<>
                                    <a key={item.id} href={item.link} target="_blank" rel="noreferrer noopener" 
                                        onMouseOver={() => setIsCursorActive(true)} 
                                        onMouseLeave={() => setIsCursorActive(false)} 
                                        style={{'--color-project': item.color}}
                                        className='group flex justify-center w-[80vw] h-[80vw] mt-2 mx-auto rounded-xl bg-project'>
                                        <img src={item.img} alt={item.title}
                                            className="w-[80%] h-[80%] object-cover transition-transform group-hover:scale-105 self-center"/>
                                    </a>
                                    <div className="p-5 space-y-3" 
                                        style={{'--color-project': item.color}}>
                                        <h3 className="text-xl text-project transition-colors">{item.title}</h3>
                                        <p className="line-clamp-2 hover:line-clamp-none">{item.text}</p>

                                        {/* tags */}
                                         <div className="flex gap-2 pt-5 flex-wrap">
                                            {item.tags.map((tag, index) => (
                                                <span key={index} className='px-3 py-1 text-md bg-gray-100 rounded-full border border-project text-project font-medium'>{tag}</span>
                                            ))}
                                        </div>
                                        <a href={item.link} target="_blank" rel="noreferrer noopener" className='group btn z-1 inline-flex font-Inter no-underline text-gray-900 uppercase text-xl md:text-2xl font-bold relative before:absolute before:left-0 before:w-full before:h-2 before:bottom-[3px] before:bg-project  before:opacity-30 before:-z-1 before:transition-all hover:before:h-full hover:before:bottom-0 transition-all'>
                                            View More
                                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none" className="group-hover:rotate-45 transition-all ml-4"><path d="M1.81213 19.1203L19.4395 1.43779M5.76584 1.24781L19.6484 1.2279L19.6922 15.1104" stroke="#101828" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                                        </a>
                                    </div></>
                                ))}
                            </div>
                        </div>

                        <div className="hidden sm:block relative overflow-hidden w-[40vw] h-[40vw]">
                            {projectsItems.map((item, i) => {
                                //let bgClass = `bg-[${item.color}]`;
                                return (
                                <a key={item.id} href={item.link} target="_blank" rel="noreferrer noopener" 
                                    onMouseOver={() => setIsCursorActive(true)} 
                                    onMouseLeave={() => setIsCursorActive(false)} 
                                    style={{'--color-project': item.color}}
                                    className='group first:z-9 desktopPhoto absolute p-4 rounded-xl flex justify-center bg-project w-[70%] h-[70%] top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 transition-all'>
                                    <img src={item.img} alt={item.title}
                                        className="w-[70%] h-auto object-contain transition-all ease-in-out duration-600 group-hover:scale-115"/>
                                </a>
                            )})}
                        </div>
                    </div>
                </div>
            </section>
            <Cursor isActive={isCursorActive} />
        </>
    )
}

export default Projects;