import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    type: "image",
    title: "Imagen 1",
    color: "from-[#1A237E] to-[#6344D4]",
  },
  {
    type: "image",
    title: "Imagen 2",
    color: "from-[#6344D4] to-[#1A237E]",
  },
  {
    type: "video",
    title: "Video",
    color: "from-[#F4B400] to-[#E6A800]",
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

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
    <div className="    relative
    w-full
    max-w-xl
    h-65
    sm:h-87.5
    md:h-105
    lg:h-125
    overflow-hidden
    rounded-3xl
    shadow-2xl">

      {/* Contenedor que se desliza */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${current * 100}%)`,
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`min-w-full h-full bg-gradient-to-br ${slide.color}
            flex items-center justify-center`}
          >
            <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold  ">
              {slide.title}
            </h2>
          </div>
        ))}
      </div>

{/* Flecha izquierda */}
<button
  onClick={prevSlide}
  className="
    absolute left-3 sm:left-5 top-1/2 -translate-y-1/2
    w-10 h-10 sm:w-12 sm:h-12
    rounded-full
    bg-white/90
    hover:bg-white
    shadow-lg
    transition-all
    duration-300
    hover:scale-110
    flex items-center justify-center
  "
>
  <ChevronLeft size={24} className="text-[#1A237E]" />
</button>

{/* Flecha derecha */}
<button
  onClick={nextSlide}
  className="
    absolute right-3 sm:right-5 top-1/2 -translate-y-1/2
    w-10 h-10 sm:w-12 sm:h-12
    rounded-full
    bg-white/90
    hover:bg-white
    shadow-lg
    transition-all
    duration-300
    hover:scale-110
    flex items-center justify-center
  "
>
  <ChevronRight size={24} className="text-[#1A237E]" />
</button>

      {/* Indicadores */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === index
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;