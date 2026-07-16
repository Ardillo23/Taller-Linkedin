import Favicon from "..//../assets/images/Favicon.png"

const FloatingButton = () => {
  return (
    <a
      href="https://incluy.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-23 right-9 z-50"
    >
      <div
        className="
        fixed
bottom-21
right-5
md:bottom-23
md:right-9
z-50
w-11
h-11
md:w-13
md:h-13

 
          bg-[#1a237e]
          rounded-full
          shadow-xl
          flex
          items-center
          justify-center
          hover:scale-110
          transition-all
          duration-300
          border-2
          border-[#1A237E]
        "
        title="Incluy.com"
      >
        <img
          src={Favicon}
          alt="Volver a Incluy"
          className="w-14 h-14 object-contain"
        />
      </div>
    </a>
  );
};

export default FloatingButton;