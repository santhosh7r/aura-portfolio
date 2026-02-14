const ModernBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
      {/* 1. Subtle Radial Gradient to break the flat black */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #1a1a1a 0%, #000000 100%)'
        }}
      />

      {/* 2. Razor thin grid */}
      <div 
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px), 
                            linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
        }}
      />
      
      {/* 3. Corner Vignette to focus center */}
      <div className="absolute inset-0 bg-[radial-gradient(transparent_0%,#000000_100%)] opacity-80" />

      {/* 4. Optional: very subtle animated noise or texture could go here if needed later */}
    </div>
  );
};

export default ModernBackground;
