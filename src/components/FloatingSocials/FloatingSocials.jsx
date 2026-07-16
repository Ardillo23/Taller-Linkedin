import { useState } from "react";
import { FaInstagram, FaTiktok } from "react-icons/fa";

const FloatingSocials = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Redes Sociales */}
      {open && (
        <div className="mb-3 bg-white border border-gray-300 rounded-2xl shadow-lg p-4 ">
          <div className="flex flex-col gap-4 text-3xl">
            <a
              href="https://incluy.com/"
              className="w-12 h-12 rounded-full bg-[#1A237E] text-white flex items-center justify-center hover:scale-110 hover:bg-[#6344D4] transition"
            >
              <FaInstagram size={22} />
            </a>

            <a
              href="#"
              className="w-12 h-12 rounded-full bg-[#1A237E] text-white flex items-center justify-center hover:scale-110 hover:bg-[#6344D4] transition"
            >
              <FaTiktok size={22} />
            </a>
          </div>
        </div>
      )}

      {/* Botón Principal */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-[#1A237E] text-white text-2xl shadow-xl hover:scale-105 transition"
      >
        {open ? "✕" : "🌐"}
      </button>
    </div>
  );
};

export default FloatingSocials;
