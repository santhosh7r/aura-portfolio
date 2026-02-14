function MinimalHeader() {
  return (
    <div className="flex flex-col items-center w-full z-20 text-center px-4 md:px-0">
      
      {/* Top Label - understated elegance */}
      <h3 className="font-barlow text-gray-400 text-[10px] md:text-2xl uppercase tracking-[0.2em] mb-2 md:mb-0 animate-fade-in text-center max-w-7xl mx-auto leading-relaxed">
        Transform Your Digital Presence Into A <br /> Powerful Revenue-Generating Engine With
      </h3>

      {/* Main Title - lowercase 'aura', massive scale, tight tracking */}
      <h1 
        className="font-league font-bold text-[9.5rem] sm:text-[12rem] md:text-[16rem] lg:text-[20rem] leading-[0.7] tracking-[-0.08em] text-white mix-blend-difference select-none animate-slide-up -mt-2 md:-mt-10"
        style={{ fontFamily: 'var(--font-league-spartan)' }}
      >
        aura
      </h1>

      {/* Sub Title - aligned with the aesthetic */}
      <div className="flex items-center justify-center gap-4 -mt-4 md:-mt-8">
         <p 
            className="font-league text-gray-400 text-lg md:text-2xl font-medium tracking-[0.3em] text-center"
            style={{ fontFamily: 'var(--font-league-spartan)' }}
         >
            Digital services
         </p>
      </div>

    </div>
  );
}
export default MinimalHeader;
