const InfiniteTicker = () => {
  return (
    <div className="w-full overflow-hidden whitespace-nowrap py-4 border-t border-white/10 bg-black absolute bottom-0 z-30">
      <div className="inline-flex animate-infinite-scroll">
        {[...Array(8)].map((_, i) => (
          <span key={i} className="text-gray-500 font-barlow uppercase text-sm tracking-[0.3em] mx-12">
            Strategy • Design • Development • Marketing • 
          </span>
        ))}
      </div>
    </div>
  );
};

export default InfiniteTicker;
