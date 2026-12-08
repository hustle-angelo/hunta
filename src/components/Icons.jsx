const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function ArrowRight({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function ArrowUpRight({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

export function ArrowUp({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M12 20V4" />
      <path d="m5 11 7-7 7 7" />
    </svg>
  )
}

export function Sun({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} {...base} {...props}>
      <circle cx="16" cy="16" r="5.2" />
      <path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4M6.5 6.5l2.8 2.8M22.7 22.7l2.8 2.8M25.5 6.5l-2.8 2.8M9.3 22.7l-2.8 2.8" />
    </svg>
  )
}

export function Star({ size = 14, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </svg>
  )
}

export function House({ size = 14, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9v11h13V9" />
      <path d="M9.5 20v-6h5v6" />
    </svg>
  )
}

export function Check({ size = 14, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  )
}

export function CheckCircle({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.6 2.6L16.5 9" />
    </svg>
  )
}

export function Clock({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.4 2" />
    </svg>
  )
}

export function MapPin({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

export function Phone({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M7.1 3.5 9.8 8 8.2 9.8a15.1 15.1 0 0 0 6 6L16 14.2l4.5 2.7-.9 3.1a2 2 0 0 1-2.2 1.4C10.2 20.2 3.8 13.8 2.6 6.6a2 2 0 0 1 1.4-2.2l3.1-.9Z" />
    </svg>
  )
}

export function Mail({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function Instagram({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  )
}

export function Facebook({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M14.5 21v-7h2.7l.5-3.2h-3.2V8.6c0-.9.3-1.6 1.7-1.6H18V4.2A20 20 0 0 0 15.6 4c-2.4 0-4.1 1.5-4.1 4.3v2.5H8.3V14h3.2v7" />
    </svg>
  )
}

export function MenuIcon({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function Close({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

export function Minus({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M5 12h14" />
    </svg>
  )
}

export function Plus({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function Beer({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M7 8h10v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8Z" />
      <path d="M7 10H5.8A1.8 1.8 0 0 0 4 11.8v3.4A1.8 1.8 0 0 0 5.8 17H7" />
      <path d="M9 5.5c0-1.4 1.3-2.5 3-2.5s3 1.1 3 2.5" />
      <path d="M10 12v5M14 12v5" />
    </svg>
  )
}

export function Leaf({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M20 4c-8 0-13 4.2-13 10 0 2.4 1 4.2 2.5 5.5C17 19 20 12.5 20 4Z" />
      <path d="M4 21c1.5-5 5-9 11-12" />
    </svg>
  )
}

export function Sparkle({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props}>
      <path d="M12 3c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.6-.7 6.3-2.4 7-7Z" />
    </svg>
  )
}
