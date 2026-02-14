import { allVideos, featuredVideos } from "../utils/resources";

const VideoCarousel = () => {
  // On mobile (via CSS/Tailwind) we'll only show the 3 featured videos to keep it compact
  // but we still loop them for the animation
  const desktopVideos = [...allVideos, ...allVideos];
  // Slice to exactly 3 for mobile as requested previously
  const mobileFeatured = featuredVideos.slice(0, 3);
  const mobileVideos = [...mobileFeatured, ...mobileFeatured, ...mobileFeatured];

  return (
    <div className="relative w-full overflow-hidden">
        
      {/* Gradient Masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      {/* Desktop Marquee (All Videos) */}
      <div className="hidden md:flex gap-6 w-max animate-infinite-scroll hover:[animation-play-state:paused] will-change-transform">
        {desktopVideos.map((video, index) => (
          <VideoItem key={`desktop-${index}`} video={video} index={index} />
        ))}
      </div>

      {/* Mobile Marquee (3 Featured Videos only - Left to Right) */}
      <div className="flex md:hidden gap-4 w-max animate-infinite-scroll will-change-transform">
        {mobileVideos.map((video, index) => (
          <VideoItem key={`mobile-${index}`} video={video} index={index} />
        ))}
      </div>

    </div>
  );
};

const VideoItem = ({ video, index }: { video: string; index: number }) => {
  return (
    <div 
        className="relative group w-[200px] md:w-[360px] aspect-[9/16] bg-neutral-900 overflow-hidden border border-white/10 hover:border-white/40 transition-colors duration-300"
    >
        {/* Video */}
        <video
            className="w-full h-full object-cover transition-all duration-500 ease-out"
            muted
            loop
            autoPlay
            playsInline
        >
            <source src={video} type="video/mp4" />
        </video>

        {/* Tech Overlay */}
        <div className="absolute top-3 left-3 flex gap-2">
            <div className="px-2 py-1 bg-black/50 backdrop-blur-md border border-white/10 text-[10px] text-white/70 font-mono uppercase tracking-wider">
                CAM.0{index + 1}
            </div>
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse mt-1.5" />
        </div>

    </div>
  );
};

export default VideoCarousel;
