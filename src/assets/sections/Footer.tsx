import React from "react";
import { GmailF, InstagramF, LinkedInF } from "../svg/Icons";
import LogoSVG from "../svg/LogoSVG";

const Footer = ({
  heroRef,
  projectsRef,
  contactRef,
  servicesRef,
  scrollToSection,
}: {
  heroRef?: React.RefObject<HTMLInputElement>;
  projectsRef?: React.RefObject<HTMLInputElement>;
  contactRef?: React.RefObject<HTMLInputElement>;
  servicesRef?: React.RefObject<HTMLInputElement>;
  scrollToSection?: (refSection: React.RefObject<HTMLInputElement>) => void;
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-black pt-32 md:pt-48 pb-12 px-4 md:px-12 relative overflow-hidden border-t border-white/5">
      {/* Dynamic Background Element */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-neutral-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Top Section: High-Impact Branding */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 mb-24 md:mb-32">
            <div className="space-y-10">
                <div 
                  className="cursor-pointer scale-125 md:scale-150 origin-left" 
                  onClick={() => scrollToSection ? scrollToSection(heroRef!) : (window.location.href = '/')}
                >
                  <LogoSVG />
                </div>
                <h2 className="text-white font-league font-bold text-5xl md:text-8xl tracking-tighter leading-[0.85] uppercase">
                   DIGITAL <br /> 
                   <span className="text-neutral-700">DOMINANCE.</span>
                </h2>
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-6 text-left md:text-right">
                <div className="space-y-1">
                    <span className="font-mono text-[10px] text-white/20 uppercase tracking-[0.5em]">CAMPAIGN.STATUS</span>
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        <span className="font-barlow text-white text-sm uppercase tracking-widest font-medium">REVENUE ENGINE ACTIVE</span>
                    </div>
                </div>
                <p className="text-neutral-500 font-barlow text-[10px] md:text-xs uppercase tracking-[0.2em] max-w-[250px] leading-relaxed">
                    Transforming attention into capital through high-velocity marketing strategy.
                </p>
            </div>
        </div>

        {/* Middle Section: Minimal Link Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 pt-16 border-t border-white/10">
            
            <div className="md:col-span-2 space-y-8">
                <h4 className="font-mono text-[10px] text-white/30 uppercase tracking-[0.4em]">Philosophy</h4>
                <p className="text-neutral-400 font-barlow text-sm md:text-lg max-w-md leading-relaxed uppercase tracking-widest font-light">
                    Aura is a performance marketing foundry. We engineer high-velocity growth, digital resonance, and visual authority for industry-leading brands.
                </p>
            </div>

            <div className="space-y-8">
                <h4 className="font-mono text-[10px] text-white/30 uppercase tracking-[0.4em]">Sitemap</h4>
                <div className="flex flex-col gap-4 font-league font-bold text-xl text-white uppercase tracking-tighter">
                    <a href="/projects" className="hover:text-neutral-500 transition-colors">Portfolio</a>
                    <button onClick={() => scrollToSection ? scrollToSection(servicesRef!) : (window.location.href = '/#services')} className="text-left hover:text-neutral-500 transition-colors uppercase">Services</button>
                    <button onClick={() => scrollToSection ? scrollToSection(contactRef!) : (window.location.href = '/#contact')} className="text-left hover:text-neutral-500 transition-colors uppercase">Contact</button>
                </div>
            </div>

            <div className="space-y-8">
                <h4 className="font-mono text-[10px] text-white/30 uppercase tracking-[0.4em]">Socials</h4>
                <div className="flex items-center gap-8">
                    <a href="https://www.instagram.com/_aura.innn_/" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-white transition-all transform hover:-translate-y-1 scale-110"><InstagramF /></a>
                    <a href="#" className="text-neutral-500 hover:text-white transition-all transform hover:-translate-y-1 scale-110"><LinkedInF /></a>
                    <a href="mailto:auradigitalservices25@gmail.com" className="text-neutral-500 hover:text-white transition-all transform hover:-translate-y-1 scale-110"><GmailF /></a>
                </div>
            </div>

        </div>

        {/* Bottom Section: Immutable Meta Data */}
        <div className="mt-32 pt-8 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 font-mono text-[10px] text-neutral-600 uppercase tracking-[0.4em]">
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
                <span className="text-white font-league font-bold text-sm md:text-xl tracking-tighter">&copy; {year} AURA DIGITAL SERVICES</span>
            </div>
            
            <div className="flex items-center gap-4">
                <a 
                  href="https://webzystudios.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group py-2"
                >
                  <span className="font-league font-bold text-xs md:text-lg text-white tracking-[0.3em] uppercase transition-all duration-300 group-hover:text-neutral-400">
                    WEBSITE BY <span className="text-white">WEBZY STUDIOS</span>
                  </span>
                  <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white transform origin-left transition-transform duration-500 scale-x-100 group-hover:scale-x-50" />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2/3 h-4 bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>
            </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
