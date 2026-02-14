import { motion } from "framer-motion";
import CompactGrowthGraph from "../components/minimal/CompactGrowthGraph";
import MinimalHeader from "../components/minimal/MinimalHeader";
import ModernBackground from "../components/modern/ModernBackground";
import Button from "../ui/Button";

const HeroSection = ({
  heroRef,
  projectsRef,
  contactRef,
  scrollToSection,
}: {
  heroRef: React.RefObject<HTMLInputElement>;
  projectsRef: React.RefObject<HTMLInputElement>;
  contactRef: React.RefObject<HTMLInputElement>;
  scrollToSection: (refSection: React.RefObject<HTMLInputElement>) => void;
}) => {
  return (
    <section id="heroSection" ref={heroRef} className="relative w-full min-h-screen overflow-hidden bg-black flex flex-col items-center justify-center py-20 md:py-0">
      
      <ModernBackground />
      
      {/* Main Content - Centered & Minimal */}
      <div className="relative z-20 flex flex-col items-center justify-center w-full px-4 md:px-12 max-w-[1400px] mx-auto mt-0 md:mt-20">
        
        <MinimalHeader />

        {/* Growth Indicator - Centered Inline Graph */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-2 mb-10 md:mt-4 md:mb-14 flex justify-center w-full"
        >
            <CompactGrowthGraph />
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 w-full justify-center items-center"
        >
          <Button
            variant="primary"
            text="Get Started"
            onClick={() => scrollToSection(contactRef)}
            className="w-48 sm:w-auto"
          />
          <Button
            variant="secondary"
            text="Our Work"
            onClick={() => scrollToSection(projectsRef)}
            className="w-48 sm:w-auto"
          />
        </motion.div>

      </div>
      
    </section>
  );
};

export default HeroSection;
