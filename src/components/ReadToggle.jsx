export default function ReadToggle({ isRead, onToggle }) {
  return (
    <button
      className={`read-toggle ${isRead ? "read-toggle--read" : ""}`}
      onClick={onToggle}
      aria-label={isRead ? "Marcar como no leido" : "Marcar como leido"}
      title={isRead ? "Marcar como no leido" : "Marcar como leido"}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
        {isRead ? (
          <>
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
              fill="currentColor"
              opacity="0.15"
            />
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M8 12l3 3 5-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.5"
            />
            <path
              d="M9 12l2 2 4-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
            />
          </>
        )}
      </svg>
    </button>
  );
}
