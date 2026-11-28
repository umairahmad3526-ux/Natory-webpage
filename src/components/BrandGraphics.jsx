export function NovaterLogo({ className = '', light = false }) {
  const stroke = light ? '#FFFFFF' : '#432B47';
  const accent = light ? 'rgba(255,255,255,0.65)' : '#7D6383';

  return (
    <svg
      className={className}
      width="46"
      height="46"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Tilted wireframe globe */}
      <circle cx="29" cy="35" r="20" stroke={accent} strokeWidth="1.15" />
      <ellipse
        cx="29"
        cy="35"
        rx="10.5"
        ry="20"
        transform="rotate(-14 29 35)"
        stroke={accent}
        strokeWidth="1.05"
      />
      <ellipse
        cx="29"
        cy="35"
        rx="20"
        ry="8"
        transform="rotate(-14 29 35)"
        stroke={accent}
        strokeWidth="1.05"
      />
      <path d="M11 27C20 30 39 25 47 22" stroke={accent} strokeWidth="0.95" />
      <path d="M13 44C23 40 39 38 48 40" stroke={accent} strokeWidth="0.95" />
      {/* Stylized serif N monogram */}
      <path
        d="M17.5 47L25 21H28.8L36.2 41L42.2 21H45.5L37.8 47H34.2L26.8 26.8L20.8 47H17.5Z"
        fill={stroke}
      />
      {/* Two 4-point sparkles at top-right */}
      <path
        d="M50 8L51.3 12.7L56 14L51.3 15.3L50 20L48.7 15.3L44 14L48.7 12.7L50 8Z"
        fill={stroke}
      />
      <path
        d="M56.5 20L57.2 22.3L59.5 23L57.2 23.7L56.5 26L55.8 23.7L53.5 23L55.8 22.3L56.5 20Z"
        fill={stroke}
      />
    </svg>
  );
}

export function WhatsAppIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.3.6.9 1.2 1.5 1.5.2.1.4 0 .5-.1l.5-.4c.2-.1.4-.1.6 0l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.4.5-2.6.1-1.3-.4-2.8-1.5-3.8-2.9-.9-1.2-1.3-2.3-1.1-3.1.1-.4.4-.9.6-1.2z" />
    </svg>
  );
}

export function InstagramIcon({ size = 13 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function LinkedInIcon({ size = 13 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function BosphorusSilhouette({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 260 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 76L22 28L28 28L40 76M90 76L104 24L110 24L122 76"
        stroke="currentColor"
        strokeWidth="1.3"
        opacity="0.32"
      />
      <path
        d="M0 56H140M25 30C48 54 80 54 106 26M0 50C12 44 18 38 23 30M108 26C118 38 128 46 144 52"
        stroke="currentColor"
        strokeWidth="1.15"
        opacity="0.28"
      />
      <path
        d="M162 76V52C162 42 170 36 180 36C190 36 198 42 198 52V76M180 36V29M151 76V33L154 23L157 33V76M203 76V35L206 25L209 35V76M140 76H258"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.3"
      />
    </svg>
  );
}

export function GalataSilhouette({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 80H220M18 80V64H42V80M48 80V58H72V80M78 80V54H102V80M108 80V62H132V80"
        stroke="currentColor"
        strokeWidth="1.15"
        opacity="0.26"
      />
      <path
        d="M148 80V36L145 34H173L170 36V80M147 34L159 10L171 34M159 10V5M154 48V55M164 48V55M154 63V70M164 63V70"
        stroke="currentColor"
        strokeWidth="1.25"
        opacity="0.36"
      />
      <path
        d="M176 80V60H200V80M204 80V68H220"
        stroke="currentColor"
        strokeWidth="1.15"
        opacity="0.26"
      />
    </svg>
  );
}
