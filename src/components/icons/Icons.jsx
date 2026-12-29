import React from "react";

const iconProps = (className = "w-5 h-5") => ({
  className,
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true
});

export function HomeIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5" />
      <path d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6" />
    </svg>
  );
}

export function BookOpenIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H9a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 1 2 15.5v-10Z" />
      <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H15a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 0 2.5-2.5v-10Z" />
    </svg>
  );
}

export function UsersIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function PlayCircleIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FileTextIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  );
}

export function FlameIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.7 2.4c.3 2.5-1.2 4.3-2.5 5.6-1.4 1.4-2.7 2.9-2.7 5.2a4.5 4.5 0 0 0 9 0c0-1.9-.9-3.4-2-4.6-.2 1.2-.9 2-1.9 2.2.7-2.2 1.1-5.5.1-8.4ZM12 22a7.5 7.5 0 0 1-7.5-7.5c0-3.3 2-5.4 3.7-7.1 1.3-1.3 2.3-2.4 2.1-4.6a.75.75 0 0 1 1.2-.65c3.5 2.5 4.8 6.1 4.1 9.1.7-.4 1.1-1.1 1.3-1.9a.75.75 0 0 1 1.35-.25A8.4 8.4 0 0 1 19.5 14.5 7.5 7.5 0 0 1 12 22Z" />
    </svg>
  );
}

export function StarIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.03l-5.7 3 1.09-6.34-4.61-4.49 6.37-.93L12 2.5z" />
    </svg>
  );
}

export function CheckIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function CheckCircleIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <circle cx="12" cy="12" r="9.5" />
      <polyline points="8.5 12.5 11 15 16 9.5" />
    </svg>
  );
}

export function SearchIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <circle cx="11" cy="11" r="7.5" />
      <line x1="20" y1="20" x2="16.4" y2="16.4" />
    </svg>
  );
}

export function PlusIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export function ArrowLeftIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="11 6 5 12 11 18" />
    </svg>
  );
}

export function ArrowRightIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

export function LogoutIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export function MailIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <polyline points="3.5 7 12 13 20.5 7" />
    </svg>
  );
}

export function LockIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <rect x="5" y="11" width="14" height="10" rx="2.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function UserIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </svg>
  );
}

export function TagIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <circle cx="7" cy="7" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ImagePlusIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 15l-4.5-4.5L9 18" />
    </svg>
  );
}

export function TrashIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    </svg>
  );
}

export function EditIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function TrophyIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

export function MenuIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

export function XIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function ClockIcon({ className }) {
  return (
    <svg {...iconProps(className)}>
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

/**
 * Original friendly Sprout Buddy mascot illustration (warm, Duolingo-energetic, non-trademarked)
 */
export function SproutBuddy({ mood = "happy", className = "w-20 h-20" }) {
  const isCelebrate = mood === "celebrate";
  const isEmpty = mood === "empty";

  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="60" cy="108" rx="34" ry="7" fill="#E6DFD5" />

      {/* Sprout leaves on top */}
      <path
        d="M60 32C60 20 46 12 36 18C32 28 45 36 60 32Z"
        fill="#2D9F5D"
        stroke="#1F7342"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M60 32C62 18 76 11 86 18C88 28 74 36 60 32Z"
        fill="#3CB870"
        stroke="#1F7342"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Round cozy seed body */}
      <rect
        x="24"
        y="30"
        width="72"
        height="72"
        rx="34"
        fill="#2D9F5D"
        stroke="#1F7342"
        strokeWidth="3.5"
      />
      {/* Warm belly highlight */}
      <ellipse cx="60" cy="79" rx="22" ry="15" fill="#E8F7EE" />

      {/* Cheeks */}
      <circle cx="38" cy="67" r="5" fill="#F59E0B" opacity="0.45" />
      <circle cx="82" cy="67" r="5" fill="#F59E0B" opacity="0.45" />

      {/* Eyes */}
      {isCelebrate ? (
        <>
          <path d="M40 58C43 53 49 53 52 58" stroke="#2B2620" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M68 58C71 53 77 53 80 58" stroke="#2B2620" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="46" cy="57" r="6.5" fill="#FFFFFF" />
          <circle cx="74" cy="57" r="6.5" fill="#FFFFFF" />
          <circle cx={isEmpty ? 46 : 47.5} cy={isEmpty ? 58 : 56.5} r="3.2" fill="#2B2620" />
          <circle cx={isEmpty ? 74 : 75.5} cy={isEmpty ? 58 : 56.5} r="3.2" fill="#2B2620" />
          <circle cx="48.8" cy="54.8" r="1.2" fill="#FFFFFF" />
          <circle cx="76.8" cy="54.8" r="1.2" fill="#FFFFFF" />
        </>
      )}

      {/* Smile */}
      {isEmpty ? (
        <path d="M54 71C57 69 63 69 66 71" stroke="#2B2620" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path
          d="M51 68C54 74 66 74 69 68"
          stroke="#2B2620"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}

      {/* Celebration star accents */}
      {isCelebrate && (
        <>
          <circle cx="16" cy="36" r="4" fill="#D97706" />
          <circle cx="104" cy="32" r="3.5" fill="#D97706" />
          <circle cx="101" cy="54" r="2.5" fill="#3CB870" />
        </>
      )}
    </svg>
  );
}
