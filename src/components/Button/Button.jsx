const Button = ({
  children,
  href = "https://docs.google.com/forms/d/e/1FAIpQLSd1d9tnSTYvVT8xhrBjFJmdErOzM0FzzSjBF5Ng1fmV48yRAQ/viewform?usp=header",
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <button
        className="
          bg-[#1A237E]
          hover:bg-[#161D6B]
          text-white
          font-semibold
          transition
          shadow-md
          hover:shadow-xl
          rounded-xl
          px-6
          py-3
          cursor-pointer
        "
      >
        {children}
      </button>
    </a>
  );
};

export default Button;