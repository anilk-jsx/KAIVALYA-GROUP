export function GroupEmblem({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#kg-bg)" stroke="#C89B3C" strokeWidth="1.5" />
      <path d="M24 9L34 24L24 39L14 24L24 9Z" stroke="#E0B85A" strokeWidth="1.6" fill="none" />
      <path d="M24 15L29.5 24L24 33L18.5 24L24 15Z" fill="url(#kg-gold)" />
      <circle cx="24" cy="24" r="2.2" fill="#12231C" />
      <path d="M9 24H14M34 24H39" stroke="#C89B3C" strokeWidth="1.4" strokeLinecap="round" />
      <defs>
        <linearGradient id="kg-bg" x1="2" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#224034" />
          <stop offset="1" stopColor="#11211B" />
        </linearGradient>
        <linearGradient id="kg-gold" x1="18" y1="15" x2="30" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0CE78" />
          <stop offset="1" stopColor="#B88A2E" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function AgriEmblem({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="52" stroke="url(#agri-g)" strokeWidth="2.2" opacity="0.85" />
      <circle cx="60" cy="60" r="44" stroke="url(#agri-g)" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
      <path d="M60 90V38" stroke="url(#agri-g)" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M60 44C50 44 43 36 43 26C53 26 60 34 60 44Z"
        fill="url(#agri-leaf)"
      />
      <path
        d="M60 44C70 44 77 36 77 26C67 26 60 34 60 44Z"
        fill="url(#agri-g)"
      />
      <path
        d="M60 64C48 64 38 56 36 44C48 44 58 52 60 64Z"
        fill="url(#agri-g)"
        opacity="0.92"
      />
      <path
        d="M60 64C72 64 82 56 84 44C72 44 62 52 60 64Z"
        fill="url(#agri-leaf)"
      />
      <path
        d="M34 89C43 81 51 78 60 78C69 78 77 81 86 89"
        stroke="url(#agri-g)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="agri-g" x1="30" y1="22" x2="90" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F2D27E" />
          <stop offset="1" stopColor="#BA8B2C" />
        </linearGradient>
        <linearGradient id="agri-leaf" x1="40" y1="26" x2="78" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="#77B983" />
          <stop offset="1" stopColor="#2F6E43" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function ItEmblem({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <polygon
        points="60,12 102,36 102,84 60,108 18,84 18,36"
        stroke="url(#it-g)"
        strokeWidth="2.2"
        fill="rgba(26,88,80,0.22)"
      />
      <polygon
        points="60,28 86,43 86,77 60,92 34,77 34,43"
        stroke="#57C0A8"
        strokeWidth="1.6"
        fill="none"
        opacity="0.85"
      />
      <path d="M60 28V92M34 43L86 77M86 43L34 77" stroke="url(#it-g)" strokeWidth="1.2" opacity="0.45" />
      <circle cx="60" cy="60" r="10" fill="url(#it-g)" />
      <circle cx="60" cy="60" r="4.5" fill="#0F1F29" />
      <circle cx="60" cy="28" r="4" fill="#6FD1BA" />
      <circle cx="86" cy="43" r="4" fill="#E6BE63" />
      <circle cx="86" cy="77" r="4" fill="#6FD1BA" />
      <circle cx="60" cy="92" r="4" fill="#E6BE63" />
      <circle cx="34" cy="77" r="4" fill="#6FD1BA" />
      <circle cx="34" cy="43" r="4" fill="#E6BE63" />
      <defs>
        <linearGradient id="it-g" x1="18" y1="12" x2="102" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F2D27E" />
          <stop offset="1" stopColor="#BA8B2C" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function CheckCircleIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8.5 12.3 2.4 2.4 4.8-5.1" />
    </svg>
  )
}

export function MapPinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  )
}

export function ShieldIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 5 6v6c0 4.8 3.2 7.8 7 9 3.8-1.2 7-4.2 7-9V6l-7-3Z" />
      <path d="m9.2 12 2 2 3.8-4" />
    </svg>
  )
}

export function CloseIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export function LeafIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  )
}

export function LayersIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3 9 4.5-9 4.5L3 7.5 12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  )
}

export function CycleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>
  )
}

export function SparkleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.9 5.8L19.7 11l-5.8 2.2L12 19l-1.9-5.8L4.3 11l5.8-2.2L12 3z" />
    </svg>
  )
}
