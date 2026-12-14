export function SkillBrandIcon({ name }: { name: string }) {
  const key = name.toLowerCase();

  // Official C Hexagon Logo
  if (key === "c") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#659AD2"
          d="M12 1.8L21 7v10l-9 5.2L3 17V7l9-5.2z"
        />
        <path
          fill="#00599C"
          d="M12 1.8v20.4L21 17V7l-9-5.2z"
        />
        <path
          fill="#004482"
          d="M21 17l-9 5.2L3 17l9-5.2L21 17z"
        />
        <path
          fill="#ffffff"
          d="M12 6.8a5.2 5.2 0 1 0 4.5 7.8l-2.2-1.3a2.6 2.6 0 1 1 0-2.6l2.2-1.3A5.2 5.2 0 0 0 12 6.8z"
        />
      </svg>
    );
  }

  // Official Python Dual-Snake Logo
  if (key === "python") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#3776AB"
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.9s2.2 3.8 2.2 3.8h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2zm-2 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5S20 18 20 14.1s-2.2-3.8-2.2-3.8h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.6S8 22 12.1 22zm2-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
        />
      </svg>
    );
  }

  // Official HTML5 Shield Logo
  if (key === "html5" || key === "html") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path fill="#E34F26" d="M3.5 2h17l-1.5 17.5L12 22l-7-2.5L3.5 2z" />
        <path fill="#EF652A" d="M12 3.5v17l5.6-1.9L18.9 3.5H12z" />
        <path
          fill="#ffffff"
          d="M7.2 6.5h9.6l-.3 2.3H9.7l.2 2.3h6.4l-.6 6.2-3.7 1.1-3.7-1.1-.2-2.7h2.3l.1 1.3 1.5.4 1.5-.4.2-2.5H7.7l-.5-6.9z"
        />
      </svg>
    );
  }

  // Official CSS3 Shield Logo
  if (key === "css" || key === "css3") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path fill="#1572B6" d="M3.5 2h17l-1.5 17.5L12 22l-7-2.5L3.5 2z" />
        <path fill="#33A9DC" d="M12 3.5v17l5.6-1.9L18.9 3.5H12z" />
        <path
          fill="#ffffff"
          d="M7.1 6.5h9.8l-.3 2.3H9.6l.2 2.2h6.5l-.6 6.3-3.7 1.1-3.7-1.1-.2-2.7h2.3l.1 1.3 1.5.4 1.5-.4.2-2.5H7.8l-.2-2.3h6l.2-2.3H7.4l-.3-2.3z"
        />
      </svg>
    );
  }

  // Official Node.js Hexagon Logo
  if (key.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#5FA04E"
          d="M12 1.8l8.8 5.1v10.2L12 22.2l-8.8-5.1V6.9L12 1.8z"
        />
        <path
          fill="#ffffff"
          d="M12 7.2c-2.6 0-4.4 1.4-4.4 3.3 0 2 1.5 2.7 3.9 3.1 1.9.3 2.3.7 2.3 1.3 0 .8-.8 1.2-1.9 1.2-1.3 0-2-.5-2.2-1.5H7.7c.2 2 1.7 3.2 4.2 3.2 2.4 0 4.2-1.2 4.2-3.2 0-1.9-1.2-2.7-3.8-3.1-1.8-.3-2.4-.6-2.4-1.3 0-.6.7-1.2 1.8-1.2 1.1 0 1.8.5 2 1.4h2c-.2-1.9-1.6-3.2-3.7-3.2z"
        />
      </svg>
    );
  }

  // Official Firebase Flame Logo
  if (key.includes("firebase")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#FFA000"
          d="M5.2 17.8L7.6 3.5c.1-.7 1-.9 1.4-.3l2.6 4.9-6.4 9.7z"
        />
        <path
          fill="#F57C00"
          d="M5.2 17.8l10-9.6 1.5-2.9c.3-.6 1.2-.5 1.4.2L19.6 18 12 22.2l-6.8-4.4z"
        />
        <path
          fill="#FFCA28"
          d="M5.2 17.8l9.8-9.5c.3-.3.8-.2 1 .2l3.6 9.5L12 22.2l-6.8-4.4z"
        />
      </svg>
    );
  }

  // Official Vercel Triangle Logo
  if (key.includes("vercel")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-3.5 shrink-0 text-foreground"
      >
        <path d="M12 3L22 20H2L12 3Z" />
      </svg>
    );
  }

  // Official Git Diamond Branch Logo
  if (key === "git") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#F05032"
          d="M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.3 2.3a1.5 1.5 0 0 1 1.9 1.9l2.2 2.2a1.5 1.5 0 1 1-.9.9l-2.1-2.1v5.5a1.5 1.5 0 1 1-1.2 0V9.5a1.5 1.5 0 0 1-.8-2L8.4 5.2 2.6 11.1a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8z"
        />
      </svg>
    );
  }

  // Official GitHub Octocat Mark
  if (key === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="size-4 shrink-0 text-foreground"
      >
        <path d="M12 1.8a10.2 10.2 0 0 0-3.2 19.9c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 1.6 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10.2 10.2 0 0 0 12 1.8z" />
      </svg>
    );
  }

  // Official npm Crimson Logo
  if (key === "npm") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <rect x="2" y="6.5" width="20" height="11" rx="1.5" fill="#CB3837" />
        <path
          fill="#ffffff"
          d="M4.2 9h3.4v5.5H6.5v-4.4H5.3v4.4H4.2V9zm4.4 0h3.4v4.4h-1.7v1.1H8.6V9zm1.7 1.1v2.2h.6v-2.2h-.6zM13 9h6.8v5.5h-1.1v-4.4h-1.1v4.4h-1.2v-4.4h-1.1v4.4H13V9z"
        />
      </svg>
    );
  }

  // Official React Atom Logo
  if (key === "react" || key === "react.js") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 text-sky-400">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <g fill="none" stroke="currentColor" strokeWidth="1.3">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </g>
      </svg>
    );
  }

  // Official TypeScript Square Badge
  if (key === "typescript") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#3178C6" />
        <path
          fill="#ffffff"
          d="M6.8 11.4h5.4v1.5h-1.8v5.7H8.6v-5.7H6.8v-1.5zm6.5 5.4c.5.3 1.2.5 1.8.5.7 0 1.1-.2 1.1-.6 0-.4-.3-.6-1.2-.9-1.3-.4-2-1-2-2.1 0-1.3 1-2.2 2.6-2.2.8 0 1.5.2 1.9.4l-.4 1.4c-.4-.2-.9-.4-1.5-.4-.6 0-.9.2-.9.6 0 .4.4.6 1.3.9 1.3.5 1.9 1.1 1.9 2.1 0 1.3-1 2.3-2.8 2.3-.8 0-1.7-.2-2.1-.5l.3-1.5z"
        />
      </svg>
    );
  }

  // Official JavaScript Square Badge
  if (key === "javascript") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" fill="#F7DF1E" />
        <path
          fill="#0a0a0a"
          d="M11.6 16.4c0 1.4-.8 2.2-2.2 2.2-.9 0-1.5-.3-1.9-.9l1.2-.8c.2.4.4.6.8.6.4 0 .6-.2.6-.9v-4.9h1.5v4.7zm2.1.3c.4.6 1 .9 1.9.9.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1l-.5-.2c-1.2-.5-2-1.1-2-2.3 0-1.2.9-2.1 2.3-2.1 1 0 1.7.3 2.2 1.1l-1.2.8c-.3-.4-.6-.6-1-.6s-.7.2-.7.6c0 .4.3.6 1.1.9l.5.2c1.4.6 2.1 1.2 2.1 2.4 0 1.4-1.1 2.2-2.6 2.2-1.4 0-2.4-.6-2.9-1.5l1-.7z"
        />
      </svg>
    );
  }

  // Official Next.js Circle Mark
  if (key === "next.js" || key === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 text-foreground">
        <circle cx="12" cy="12" r="9.5" fill="currentColor" />
        <path
          stroke="var(--bg)"
          strokeWidth="1.6"
          strokeLinecap="round"
          d="M8.5 16V8.5l8 10.5M15.5 8.5v4.5"
        />
      </svg>
    );
  }

  // Official FastAPI Bolt Circle
  if (key === "fastapi") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <circle cx="12" cy="12" r="9.5" fill="#009688" />
        <path fill="#ffffff" d="M12.7 5.5L7.5 13h4.2l-.4 5.5L16.5 11h-4.2l.4-5.5z" />
      </svg>
    );
  }

  // Official Tailwind CSS Waves
  if (key.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#38BDF8"
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z"
        />
      </svg>
    );
  }

  // Leaflet Leaf Logo
  if (key === "leaflet") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#199900"
          d="M18.5 3.5C11 4 5.5 9.5 5.5 16.5c0 1.4.4 2.7 1.1 3.8 4.4-.2 8.9-2.8 11.4-7.5 1.3-2.5 1.5-5.8.5-9.3z"
        />
        <path stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" d="M7.5 19.5c2-4.5 5.5-8.5 9.5-11.5" />
      </svg>
    );
  }

  // Three.js Wireframe Triangle
  if (key.includes("three")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="size-4 shrink-0 text-foreground">
        <path d="M4 19L12 4l8 15H4z" />
        <path d="M8 19l4-7.5L16 19M10 11.5h4" />
      </svg>
    );
  }

  // Gemini Sparkle Star
  if (key.includes("gemini")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#60A5FA"
          d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"
        />
      </svg>
    );
  }

  // Express Monogram
  if (key === "express") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 text-foreground">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.2" />
        <text x="12" y="15" textAnchor="middle" fill="currentColor" fontSize="9" fontFamily="monospace" fontWeight="700">ex</text>
      </svg>
    );
  }

  // Docker Whale Mark
  if (key === "docker") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path
          fill="#2496ED"
          d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm-3 0h2v2H7V7zm3-3h2v2h-2V4zm3 0h2v2h-2V4zM4 10h13.5c.9 0 1.7-.4 2.3-1 .3.7.4 1.6.1 2.4-.5 1.7-1.6 3.2-3.2 4.3-2.1 1.4-4.7 2.1-7.4 2.1-4.1 0-7.2-2-8-5.4C1.1 11.4 2.3 10 4 10z"
        />
      </svg>
    );
  }

  // Pytest / Uvicorn ASGI Mark
  if (key === "pytest" || key === "uvicorn") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <rect x="4" y="4" width="3.2" height="16" rx="1" fill="#0A9EDC" />
        <rect x="8.8" y="6" width="3.2" height="12" rx="1" fill="#22D3EE" />
        <rect x="13.6" y="8" width="3.2" height="8" rx="1" fill="#10B981" />
        <rect x="18.4" y="10" width="2.4" height="4" rx="1" fill="#F59E0B" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      className="size-3.5 shrink-0 text-accent-cyan"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
