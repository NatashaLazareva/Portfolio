import { timelineItems, aboutItems } from "../constant/data";

const Experience = () => {
    return (
        <section id="experience" className="bg-[#eef1f6] py-12 overflow-hidden">
            <div className="container">
                <div className="mb-12 space-y-8 lg:w-4xl mx-auto">
                    {/* Title */}
                    <div>
                        <h2 className="mb-10 -rotate-3 font-extrabold text-white text-4xl md:text-6xl xl:text-8xl font-Inter text-center bg-pink px-4 lg:px-12 pt-1 pb-2 lg:pt-2 lg:pb-4 rounded-md inline-block mx-auto relative shadow-lg drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] text-stroke md:text-stroke text-shadow [paint-order:stroke_fill]">Work History</h2>
                        <p className="text-center text-2xl">Below you will find a summary of my past employment experience additionally.if you require. you can
                            <a href="/images/resume_Natalia_Lazareva.pdf" download
                                className='group btn inline-flex font-Inter no-underline text-gray-900 uppercase ml-5 text-xl font-bold relative before:absolute before:left-0 before:w-full before:h-2 before:bottom-[3px] before:bg-[#ff87dc] before:transition-all hover:before:h-full hover:before:bottom-0  transition-all'
                            >
                                <span className="z-2">Download my resume</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none" className="group-hover:rotate-45 transition-all ml-4"><path d="M1.81213 19.1203L19.4395 1.43779M5.76584 1.24781L19.6484 1.2279L19.6922 15.1104" stroke="#101828" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                            </a>
                        </p>
                    </div>

                    {/* Wrapper */}
                    <div className="space-y-10 border-l border-zinc-200 dark:border-zinc-800 lg:w-2xl mx-auto">
                        {timelineItems.map(item => (
                            <div key={item.id} className="space-y-4 pl-7 relative">
                                <div className="absolute -left-2.5 top-1.5 bg-emerald-700/40 size-5
                                rounded-full flex items-center justify-center animate-pulse">
                                    <span className="size-2.5 bg-emerald-600 rounded-full block" />
                                </div>
                                <h3 className="uppercase font-Inter font-bold my-2">{item.title}</h3>
                                <p className="px-2 my-2 bg-pink inline-block tracking-wide">{item.company}</p>
                                <p className="my-2">{item.responsibilies}</p>
                                <p className="my-2 text-sm text-gray-700">{item.time}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    {/*Title */}
                    <div className="lg:w-4xl mx-auto text-center">
                        <h2 className="my-10 rotate-3 font-extrabold text-white text-4xl md:text-6xl xl:text-8xl font-Inter text-center bg-violet-300 px-4 lg:px-12 pt-1 pb-2 lg:pt-2 lg:pb-4 rounded-md inline-block mx-auto relative shadow-lg drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] text-stroke md:text-stroke text-shadow [paint-order:stroke_fill]">Skills</h2>
                        <p className="text-2xl">Here are the frameworks,libaries,services and runtimes i have experience with. This is not a complete list i'm constantly going new skills and hence it can be a little bit outdated.</p>
                    </div>

                    {/*Wrapper */}
                    <div className="-rotate-4 my-12 lg:my-24">
                        <div className="flex w-max gap-7 bg-violet-900 relative -left-[2%] px-[2%] text-white animate-scroll">
                            {aboutItems.map((item) => (
                                <div key={item.id} className="flex items-center gap-2">
                                    <span className="size-24 flex items-center justify-center">
                                        <img src={item.icon} alt={item.label} width={72} height={72} className="max-h-[75px]" />
                                    </span>
                                    <p className="text-2xl">{item.label}</p>
                                </div>
                            ))}{aboutItems.map((item) => (
                                <div key={item.id} className="flex items-center gap-2">
                                    <span className="size-24 flex items-center justify-center">
                                        <img src={item.icon} alt={item.label} width={72} height={72} className="max-h-[75px]" />
                                    </span>
                                    <p className="text-2xl">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
};

export default Experience;