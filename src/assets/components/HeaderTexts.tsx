function HeaderHeadings() {
  return (
    <>
    <div className="flex flex-col items-center w-full z-20">
      {/* Top Tagline */}
      <div className="animate-fade-in-up">
        <p className="font-barlow text-gray-400 text-lg md:text-2xl tracking-wide uppercase mb-2">
          Grow Your <span className="text-white font-semibold">Brand</span> With
        </p>
      </div>

      {/* Main Title - AURA */}
      <h1 className="font-league font-extrabold text-[120px] sm:text-[160px] md:text-[220px] leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500/20 select-none">
        aura
      </h1>

      {/* Sub Title */}
      <h2 className="font-league font-medium text-3xl sm:text-5xl md:text-6xl text-gray-300 tracking-tight mt-2 md:-mt-4">
        digital services
      </h2>
    </div>

    </>
  );
}
export default HeaderHeadings;