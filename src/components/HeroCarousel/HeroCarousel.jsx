import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

import Hero1 from "../../assets/images/Hero1.png";
import Hero2 from "../../assets/images/Hero2.png";

import ImageModal from "../../components/Modal/ImagenModal";
import VideoModal from "../../components/Modal/VideoModal";

const slides = [
  {
    type: "image",
    src: Hero1,
  },
  {
    type: "image",
    src: Hero2,
  },
  {
    type: "video",
    thumbnail: "https://img.youtube.com/vi/d3fc3cSmqTY/maxresdefault.jpg",
    youtube: "https://www.youtube.com/watch?v=d3fc3cSmqTY",
    embed: "https://www.youtube.com/embed/d3fc3cSmqTY?autoplay=1",
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  const [selectedImage, setSelectedImage] = useState(null);

  const [openVideo, setOpenVideo] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <>
      <div
        className="
        relative
        w-full
        max-w-xl
        h-65
        sm:h-88
        md:h-[420px]
        lg:h-[500px]
        overflow-hidden
        rounded-3xl
        shadow-2xl
        bg-white
      "
      >
        {/* Slides */}

        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="
                min-w-full
                h-full
                relative
                group
                cursor-pointer
                flex
                items-center
                justify-center
                bg-white
              "
            >
              {/* IMAGEN */}

              {slide.type === "image" && (
                <>
                  <img
                    src={slide.src}
                    alt="Hero"
                    onClick={() => setSelectedImage(slide.src)}
                    className="w-full h-full object-contain"
                  />

                  <div
                    onClick={() => setSelectedImage(slide.src)}
                    className="
                      absolute
                      inset-0
                      bg-black/40
                      opacity-0
                      group-hover:opacity-100
                      transition-all
                      duration-300
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <span className="text-white text-lg font-semibold">
                      🔍 Ver imagen
                    </span>
                  </div>
                </>
              )}

              {/* VIDEO */}

              {slide.type === "video" && (
                <>
                  <img
                    src={slide.thumbnail}
                    alt="Video"
                    onClick={() => setOpenVideo(true)}
                    className="
                      w-full
                      h-full
                      object-cover
                    "
                  />

                  <div
                    onClick={() => setOpenVideo(true)}
                    className="
                      absolute
                      inset-0
                      bg-black/40
                      flex
                      flex-col
                      items-center
                      justify-center
                      gap-4
                      cursor-pointer
                      transition-all
                      duration-300
                      group-hover:bg-black/60
                    "
                  >
                    <div
                      className="
                        w-20
                        h-20
                        rounded-full
                        bg-white
                        flex
                        items-center
                        justify-center
                        shadow-xl
                        group-hover:scale-110
                        transition
                      "
                    >
                      <Play
                        fill="#1A237E"
                        className="text-[#1A237E] ml-1"
                        size={34}
                      />
                    </div>

                    <span className="text-white text-lg font-semibold">
                      Ver video en LSCh
                    </span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Flecha izquierda */}

        <button
          onClick={prevSlide}
          className="
          absolute
          left-3
          sm:left-5
          top-1/2
          -translate-y-1/2
          w-10
          h-10
          sm:w-12
          sm:h-12
          rounded-full
          bg-white/90
          hover:bg-white
          shadow-lg
          transition-all
          duration-300
          hover:scale-110
          flex
          items-center
          justify-center
        "
        >
          <ChevronLeft size={24} className="text-[#1A237E]" />
        </button>

        {/* Flecha derecha */}

        <button
          onClick={nextSlide}
          className="
          absolute
          right-3
          sm:right-5
          top-1/2
          -translate-y-1/2
          w-10
          h-10
          sm:w-12
          sm:h-12
          rounded-full
          bg-white/90
          hover:bg-white
          shadow-lg
          transition-all
          duration-300
          hover:scale-110
          flex
          items-center
          justify-center
        "
        >
          <ChevronRight size={24} className="text-[#1A237E]" />
        </button>

        {/* Indicadores */}

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition ${
                current === index
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Modal Imagen */}

      <ImageModal
        isOpen={selectedImage !== null}
        image={selectedImage}
        alt="Imagen"
        onClose={() => setSelectedImage(null)}
      />

      {/* Modal Video */}

      <VideoModal
        isOpen={openVideo}
        onClose={() => setOpenVideo(false)}
        videoUrl={slides[2].embed}
        youtubeUrl={slides[2].youtube}
      />
    </>
  );
};

export default HeroCarousel;
