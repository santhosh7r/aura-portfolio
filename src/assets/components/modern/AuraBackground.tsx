
const AuraBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Deep dark background base */}
      <div className="absolute inset-0 bg-[#050505]"></div>

      {/* Glowing Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/30 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: "10s" }} />
      <div className="absolute top-[20%] left-[30%] w-[400px] h-[400px] bg-rose-900/10 rounded-full blur-[100px] animate-bounce" style={{ animationDuration: "20s" }} />

      {/* Grid overlay for texture */}
      {/* <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" opacity="0.1"></div> */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, 
            backgroundSize: `50px 50px` 
        }}
      ></div>
      
      {/* Radial fade for the grid */}
      <div className="absolute inset-0 bg-primary/20 bg-[radial-gradient(circle_at_center,transparent_20%,#0F0F0F_100%)]"></div>
    </div>
  );
};

export default AuraBackground;
