'use client';

export function GithubFilledIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.31 3.435 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.004-.404c1.02.005 2.047.138 3.005.404 2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.234 1.91 1.234 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.814 1.102.814 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.696.825.578C20.565 22.295 24 17.81 24 12.5 24 5.87 18.63 0.5 12 0.5Z" />
    </svg>
  );
}

function TechIcon({ name }) {
  switch (name) {
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M8.5 17.2c-2.5.7 1.5 2.1 5.2 1.5 1.1-.2 2.1-.5 2.8-.9-.8-.3-1.4-.6-2.1-.9-2.2.4-4.2.5-5.9.3Zm6.4-2.5c-2.3.5-4.7.6-6.9.2-1.7-.3.5-1.3 1.4-1.5-1-.5-.1-1.3.9-1.5 1.9.4 3.9.4 5.8 0 1 .2 1.1 1.2-.1 1.6.9.3 1.3.9-1.1 1.2Z"
            fill="#5382A1"
          />
          <path
            d="M12.7 3.2c1.2 1.4-1.1 2.7-1.6 4-.4 1.1.4 2.1 1.5 3.1-1.9-1-2.9-2.2-2.4-3.7.5-1.3 2.3-2 2.5-3.4Zm2.8 2.2c.8 1.2-.9 2.3-1.3 3.4-.3.9.3 1.6 1 2.4-1.5-.8-2.2-1.7-1.8-2.9.4-1 1.8-1.7 2.1-2.9Z"
            fill="#F89820"
          />
          <path
            d="M17.3 13.7c1.6-.5 2.7.5 1.9 1.9-.6 1-1.9 1.5-3 1.7.7-.5 1.5-1.1 1.8-1.8.4-.8-.1-1.3-.7-1.8ZM6.2 19.6c3.8.9 9.7.8 12.2-.4.5-.2-.2-.6-.8-.7-2.6.8-7.4.9-10.7.3-.9-.2-1.5.5-.7.8Z"
            fill="#E76F00"
          />
        </svg>
      );
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M12 2 20.6 7v10L12 22 3.4 17V7L12 2Z"
            fill="#00599C"
          />
          <path
            d="M11.6 15.2a3.3 3.3 0 1 1 0-6.4c1.1 0 2 .5 2.6 1.3l-1.4.8a1.7 1.7 0 1 0 0 2.2l1.4.8c-.6.8-1.5 1.3-2.6 1.3Z"
            fill="#FFFFFF"
          />
          <path
            d="M15.4 11.4h1v-1h.9v1h1v.9h-1v1h-.9v-1h-1v-.9Zm3.4 0h.9v-1h.8v1h.9v.9h-.9v1h-.8v-1h-.9v-.9Z"
            fill="#93C5FD"
          />
        </svg>
      );
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.4v15.1l5.2-1.4L18.4 4.4H12Z" fill="#EF652A" />
          <path
            d="M7.6 7.5h8.8l-.2 2H9.7l.2 2h6.1l-.5 5.1-3.5 1-3.5-1-.2-2.5h2l.1 1 1.6.5 1.6-.5.2-1.7H8l-.4-5.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.4v15.1l5.2-1.4L18.4 4.4H12Z" fill="#33A9DC" />
          <path
            d="M7.6 7.5h8.8l-.2 2H12l3.9 1.6-.4 4.5-3.5 1-3.5-1-.2-2.2h2l.1.9 1.6.5 1.6-.5.2-1.7H8.2l-.2-1.9 3.6-1.4H7.8l-.2-1.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'Spring Boot':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z"
            fill="#6DB33F"
          />
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeDasharray="19 8" strokeDashoffset="-3" />
          <path d="M12 6.8v4.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" fill="none" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" fill="none" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );
    case 'MySQL (SQL)':
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#00758F" />
          <path
            d="M4.5 6.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5c0 1.7-3.4 3-7.5 3s-7.5-1.3-7.5-3Z"
            fill="#0EA5E9"
          />
          <path
            d="M4.5 11.5v5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-5c0 1.7-3.4 3-7.5 3s-7.5-1.3-7.5-3Z"
            fill="#F29111"
          />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M12 3.2c-4.4 0-7.5 2.7-7.5 6.8 0 2.7 1.2 4.7 2.8 5.6.3 2.1.8 4.4 2.1 5 .7.3 1.3-.3 1.5-1.3.2-1.1.4-2.2 1.1-2.2s.9 1.1 1.1 2.2c.2 1 .8 1.6 1.5 1.3 1.3-.6 1.8-2.9 2.1-5 1.6-.9 2.8-2.9 2.8-5.6 0-4.1-3.1-6.8-7.5-6.8Z"
            fill="#336791"
          />
          <circle cx="9.6" cy="9.5" r="1.1" fill="#FFFFFF" />
          <circle cx="14.4" cy="9.5" r="1.1" fill="#FFFFFF" />
          <path d="M12 11.5v4.2" stroke="#93C5FD" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M12 2.4c2.9 3.6 4.8 6.8 4.8 10.2 0 3.2-1.8 5.9-4.3 7.3v2.1h-1v-2.1c-2.5-1.4-4.3-4.1-4.3-7.3 0-3.4 1.9-6.6 4.8-10.2Z"
            fill="#47A248"
          />
          <path d="M12 3.5v16" stroke="#A7F3D0" strokeWidth="1.1" />
        </svg>
      );
    case 'Kafka':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M10.5 7.5v9M11.8 10.8l4.5-2.6M11.8 13.2l4.5 2.6" stroke="#FBBF24" strokeWidth="1.7" />
          <circle cx="10.5" cy="5.2" r="2.1" fill="#F59E0B" />
          <circle cx="10.5" cy="12" r="2.6" fill="#FBBF24" />
          <circle cx="10.5" cy="18.8" r="2.1" fill="#F59E0B" />
          <circle cx="17.5" cy="7.5" r="2" fill="#FDE68A" />
          <circle cx="17.5" cy="16.5" r="2" fill="#FDE68A" />
        </svg>
      );
    case 'Redis':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M12 13.5 3.5 17l8.5 3.5 8.5-3.5-8.5-3.5Z" fill="#A41E11" />
          <path d="M12 9.5 3.5 13l8.5 3.5 8.5-3.5L12 9.5Z" fill="#DC382D" />
          <path d="M12 5.5 3.5 9l8.5 3.5L20.5 9 12 5.5Z" fill="#F87171" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M5 9.5h3v2.6H5V9.5Zm3.8 0h3v2.6h-3V9.5Zm3.8 0h3v2.6h-3V9.5ZM8.8 6h3v2.6h-3V6Zm3.8 0h3v2.6h-3V6Z"
            fill="#38BDF8"
          />
          <path
            d="M2.5 13h15.2c1.1-.4 2-.1 2.7.5.7-.4 1.6-.2 2 .3-.5 1.3-1.4 2.1-2.5 2.4-1.3 2.5-4.3 3.8-8.1 3.8-5.1 0-8.9-2.2-9.3-7Z"
            fill="#2496ED"
          />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect
            x="4.5"
            y="4.5"
            width="15"
            height="15"
            rx="3"
            transform="rotate(45 12 12)"
            fill="#F05032"
          />
          <path
            d="M9.5 6.8 14.2 11.5M12 9.3v5.4"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="9.3" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="14.9" r="1.4" fill="#FFFFFF" />
          <circle cx="15" cy="12" r="1.4" fill="#FFFFFF" />
        </svg>
      );
    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#FF6C37" />
          <path d="m8.2 15.8 7.8-7.8-1.9 5.5-5.9 2.3Z" fill="#FFFFFF" />
          <circle cx="14.6" cy="9.4" r="1.3" fill="#FF6C37" />
        </svg>
      );
    case 'WebRTC':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="#10B981" strokeWidth="1.8" />
          <circle cx="12" cy="7.2" r="2.1" fill="#34D399" />
          <circle cx="7.8" cy="14.6" r="2.1" fill="#38BDF8" />
          <circle cx="16.2" cy="14.6" r="2.1" fill="#FBBF24" />
        </svg>
      );
    case 'WebSocket':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M13.5 3.5 6.5 13h5l-1 7.5 7-9.5h-5l1-7.5Z"
            fill="#FACC15"
          />
        </svg>
      );
    case 'JWT':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M12 3v6M12 15v6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="m5.5 7 4.8 3.2M13.7 13.8l4.8 3.2" stroke="#D63AFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="m18.5 7-4.8 3.2M10.3 13.8 5.5 17" stroke="#00F2E6" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'REST APIs':
    case 'REST Design':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M8.5 7 4 12l4.5 5M15.5 7 20 12l-4.5 5M13.2 6l-2.4 12"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Microservices':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" fill="#A78BFA" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" fill="#60A5FA" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" fill="#34D399" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" fill="#F472B6" />
        </svg>
      );
    case 'LLD':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M12 4 3.5 8.5 12 13l8.5-4.5L12 4Z" fill="#818CF8" />
          <path d="m3.5 12.5 8.5 4.5 8.5-4.5" fill="none" stroke="#A5B4FC" strokeWidth="1.8" strokeLinecap="round" />
          <path d="m3.5 16.5 8.5 4.5 8.5-4.5" fill="none" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'DSA':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M12 7.5 6.8 14.5M12 7.5l5.2 7" stroke="#6EE7B7" strokeWidth="1.7" />
          <circle cx="12" cy="6" r="2.4" fill="#10B981" />
          <circle cx="6.2" cy="16" r="2.4" fill="#34D399" />
          <circle cx="17.8" cy="16" r="2.4" fill="#34D399" />
        </svg>
      );
    case 'OOP':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path d="M12 3.5 19.5 7.8v8.4L12 20.5 4.5 16.2V7.8L12 3.5Z" fill="#FB7185" />
          <path d="M12 12v8.5M12 12l7.5-4.2M12 12 4.5 7.8" stroke="#FFE4E6" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400" />
      );
  }
}

export function TechBadge({ name, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-md border border-neutral-800 px-2.5 py-1 text-sm text-neutral-200 ${
        dark ? 'bg-neutral-950' : 'bg-[#0d0d10]'
      }`}
    >
      <TechIcon name={name} />
      <span>{name}</span>
    </span>
  );
}
