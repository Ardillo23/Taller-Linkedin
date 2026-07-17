import { X } from "lucide-react";

const ImageModal = ({ isOpen, onClose, image, alt }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[999] bg-black/80 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <button
        className="absolute top-6 right-6 text-white hover:text-gray-300 transition"
        onClick={onClose}
      >
        <X size={36} />
      </button>

      <img
        src={image}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="
          max-h-[85vh]
          max-w-[90vw]
          object-contain
          rounded-3xl
          shadow-2xl
        "
      />
    </div>
  );
};

export default ImageModal;