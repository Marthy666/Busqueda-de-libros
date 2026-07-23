export default function BookPlaceholder({ size = "small" }) {
  return (
    <div className={`book-placeholder book-placeholder--${size}`}>
      <svg
        className="book-placeholder__icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4 4C4 2.89543 4.89543 2 6 2H18C19.1046 2 20 2.89543 20 4V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V4Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M8 2V22"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M12 7H16"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 11H15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="book-placeholder__text">Portada no disponible</span>
    </div>
  );
}
