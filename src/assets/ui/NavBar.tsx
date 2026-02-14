import LogoSVG from "../svg/LogoSVG";

const NavBar = ({
    heroRef,
    projectsRef,
    contactRef,
    scrollToSection
  }: {
    heroRef? : React.RefObject<HTMLInputElement> 
    projectsRef?: React.RefObject<HTMLInputElement> 
    contactRef?: React.RefObject<HTMLInputElement> 
    scrollToSection?: (refSection: React.RefObject<HTMLInputElement>) => void
  }) => {
    return (
        <>
            <div className="fixed top-0 left-0 w-full z-[100] pointer-events-none flex justify-center">
                <div className="mt-4 md:mt-6 px-4 pointer-events-auto">
                    <header className="flex justify-between items-center h-[55px] pl-4 px-2 bg-white/10 backdrop-blur-lg border border-white/5 shadow-2xl rounded-xl min-w-[300px] md:w-auto">
                        <div className="flex justify-between w-full h-full gap-4">
                            <div className="h-full flex items-center">
                                <button onClick={() => scrollToSection ? scrollToSection(heroRef!) : (window.location.href = '/')}>
                                    <LogoSVG />
                                </button>
                            </div>
                            <div className="flex justify-center items-center font-sora">
                                <ul className="flex gap-0">
                                    <li className="text-white/80 hover:text-white text-sm md:text-base px-4 py-3 rounded-full">
                                        <a href="/projects" className="cursor-pointer">
                                            Projects
                                        </a>
                                    </li>
                                    <li className="relative text-white/80 hover:text-white text-sm md:text-base px-4 py-3 rounded-full">
                                        <button
                                            className="cursor-pointer"
                                            onClick={() => scrollToSection ? scrollToSection(contactRef!) : (window.location.href = '/#contact')}
                                        >
                                            Contact Us
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </header>
                </div>
            </div>
        </>
    );
};


// const menus = [
//     {
//         name: "Projects",
//         href: "#ourWorks",
//     },
//     {
//         name: "Contact Us",
//         href: "#contactUs",
//     }
// ]


export default NavBar;
