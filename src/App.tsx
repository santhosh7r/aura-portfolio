import { useRef } from "react"
import ContactSection from "./assets/sections/ContactSection"
import Footer from "./assets/sections/Footer"
import FounderSection from "./assets/sections/FounderSection"
import HeroSection from "./assets/sections/HeroSection"
import OurWorks from "./assets/sections/OurWorks"
import ServiceCTA from "./assets/sections/ServiceCTA"
import Services from "./assets/sections/Services"
import TrustSection from "./assets/sections/TrustSection"
import WhyAura from "./assets/sections/WhyAura"
import NavBar from "./assets/ui/NavBar"
import { scrollToSection } from "./assets/utils/config"


function App() {
  // Use useRef to create references for each section
  const heroRef: React.RefObject<HTMLInputElement> = useRef(null);
  const whySecRef: React.RefObject<HTMLInputElement>  = useRef(null);
  const projectsRef: React.RefObject<HTMLInputElement>  = useRef(null);
  const testiRef: React.RefObject<HTMLInputElement>  = useRef(null);
  const contactRef: React.RefObject<HTMLInputElement>  = useRef(null);
  const servicesRef: React.RefObject<HTMLInputElement>  = useRef(null);


  return (
    <>
      <div className="w-full relative bg-primary">
        {/* <HeroSection /> */}
        <NavBar heroRef={heroRef} projectsRef={projectsRef} contactRef={contactRef} scrollToSection={scrollToSection} />
        

        <HeroSection heroRef={heroRef} projectsRef={projectsRef} contactRef={contactRef} scrollToSection={scrollToSection} />
        <TrustSection />
        <WhyAura whySecRef={whySecRef} projectsRef={projectsRef}/>
        <FounderSection />
        <OurWorks projectsRef={projectsRef} />
        <Services servicesRef={servicesRef}/>
        <ServiceCTA />
        <ContactSection contactRef={contactRef} />
        <Footer heroRef={heroRef} projectsRef={projectsRef} servicesRef={servicesRef} contactRef={contactRef} scrollToSection={scrollToSection}  />
      </div>
    </>
  );
}

export default App;

// return (
//     <>
//       <div className="w-screen h-auto  bg-primary overflow-hidden">
//         <NavBar />
//         {/* <NavBar2 /> */}
//         <div className=" relative flex justify-center">
//           <div className="h-screen w-screen overflow-hidden z-0 ">
//             <HeroBG />
//           </div>
//           <div className="absolute top-[5%] z-10">
//             <h1 className="h-auto font-league  text-[12rem] sm:text-[20rem]  lg:text-[35rem] leading-72 tracking-tighter font-bold text-white opacity-20">aura</h1>
//             {/* <AURA opacity={0.2}  /> */}
//             <div className="flex justify-center md:mt-40 gap-5 -z-40">
//               <Button
//                 variant="primary"
//                 text="Get Started"
//                 onClick={() => alert("Get Started")}
//                 />
//               <Button
//                 variant="secondary"
//                 text="Our Works"
//                 onClick={() => alert("Our Works")}
//                 />
//               </div>
//           </div>

//           <div className=" absolute z-20 bottom-[10%]">
//             <GraphSVG />
//           </div>
//         </div>

//         <div className="h-32"></div>
//         <VideoCarousel />

//         <div className="h-72"></div>
//       </div>
//     </>
//   )
