import { motion } from "framer-motion";

const TrustSection = () => {
  const leaders = [
    { name: "Uma Rajendra", role: "Digital Authority", imgUrl: "/Uma Rajendra.png" },
    { name: "Goldstar Biriyani", role: "Market Presence Expansion", imgUrl: "/Goldstarbiriyani.png" },
    { name: "Mr. Mujibur Rahman", role: "MD, Mujib Briyani", imgUrl: "/MujibBriyaniMD-founder.PNG" },
    { name: "Cake & Cream", role: "12k+ Leads Generated", imgUrl: "/cake&cream.png" },
    { name: "Heavens", role: "45k+ New Customers", imgUrl: "/heavens.png" },
  ];

  return (
    <section className="w-full bg-black py-20 px-4 md:px-0 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* 1. Trusted Leaders Section */}
      <div className="flex flex-col items-center z-10 w-full mb-12">
        <h3 className="text-gray-400 font-barlow text-sm uppercase tracking-[0.2em] mb-12 text-center">
            Founders who trust us to grow their digital presence
        </h3>
        
        {/* Infinite Marquee Animation - All Screens */}
        <div 
            className="w-full max-w-[1200px] mx-auto overflow-hidden flex relative"
            style={{ 
                maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' 
            }}
        >
            <motion.div 
                className="flex gap-12 md:gap-32 items-center pr-12 md:pr-32"
                animate={{ x: "-50%" }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                style={{ width: "fit-content" }}
            >
                {[...leaders, ...leaders, ...leaders].map((leader, index) => (
                    <div key={index} className="flex items-center gap-4 min-w-max">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl">
                            <img src={leader.imgUrl} alt={leader.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col items-start">
                            <p className="text-white text-base md:text-2xl font-bold font-league leading-tight">{leader.name}</p>
                            <p className="text-gray-500 text-[10px] md:text-sm font-barlow leading-tight mt-1 uppercase tracking-widest">{leader.role}</p>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
      </div>

    </section>
  );
};

export default TrustSection;
