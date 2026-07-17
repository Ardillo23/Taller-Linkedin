import { ExternalLink } from "lucide-react";

const VideoModal = ({
  isOpen,
  onClose,
  videoUrl,
  youtubeUrl,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="
        fixed
        inset-0
        z-[999]
        bg-black/80
        backdrop-blur-sm
        flex
        items-center
        justify-center
        p-4
        animate-fadeIn
      "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
relative
w-full
max-w-sm
sm:max-w-md
md:max-w-5xl
        "
      >
        {/* Video */}
        <div className="    w-full
    aspect-9/16
    md:aspect-video">
          <iframe
            className="w-full h-full"
            src={videoUrl}
            title="Video LSCh"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
};

export default VideoModal;