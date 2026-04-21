'use client';

import { Phone } from 'lucide-react';

const ZaloIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
    <rect width="48" height="48" rx="12" fill="#0068FF" />
    <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold" fontFamily="Arial">
      Z
    </text>
  </svg>
);

const MessengerIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
    <rect width="48" height="48" rx="12" fill="url(#messenger-gradient)" />
    <defs>
      <linearGradient id="messenger-gradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00C6FF" />
        <stop offset="1" stopColor="#0078FF" />
      </linearGradient>
    </defs>
    <path
      d="M24 8C15.16 8 8 14.71 8 23c0 4.54 2.06 8.6 5.33 11.4V40l4.87-2.68c1.26.35 2.59.54 3.97.54 8.84 0 16-6.71 16-15S32.84 8 24 8Zm1.6 20.14L22.21 24l-6.95 4.14 7.47-7.95 3.39 4.14 6.95-4.14-7.47 7.95Z"
      fill="white"
    />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
    <rect width="48" height="48" rx="12" fill="#1877F2" />
    <path
      d="M32 8h-4c-2.5 0-6 1.5-6 6v4h-4v6h4v16h6V24h4l1-6h-5v-3c0-1.7 1.3-3 3-3h2V8Z"
      fill="white"
    />
  </svg>
);

const socialLinks = [
  {
    label: 'Zalo',
    href: 'https://zalo.me/0969595475',
    icon: <ZaloIcon />,
    bg: 'bg-[#0068FF]',
    pulse: 'bg-blue-400',
  },
  {
    label: 'Hotline',
    href: 'tel:0969595475',
    icon: <Phone className="w-6 h-6 text-white" />,
    bg: 'bg-green-500',
    pulse: 'bg-green-400',
  },
  {
    label: 'Messenger',
    href: 'https://m.me/everflow.vn',
    icon: <MessengerIcon />,
    bg: 'bg-gradient-to-br from-cyan-400 to-blue-500',
    pulse: 'bg-cyan-400',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/everflow.vn',
    icon: <FacebookIcon />,
    bg: 'bg-[#1877F2]',
    pulse: 'bg-blue-400',
  },
];

export function FloatingSocialBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      {/* Main bottom bar */}
      <div className="pointer-events-auto w-full max-w-screen-sm mx-auto">
        <div className="bg-white/90 backdrop-blur-md border-t border-gray-200 shadow-2xl px-4 py-3 flex items-center justify-around">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-1 group"
              aria-label={link.label}
            >
              {/* Icon with pulse animation */}
              <div className="relative">
                {/* Pulse ring */}
                <span className={`absolute -inset-1 rounded-full ${link.pulse} opacity-30 animate-ping`} />
                <div
                  className={`relative w-12 h-12 rounded-full ${link.bg} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}
                >
                  {link.icon}
                </div>
              </div>
              <span className="text-xs font-medium text-gray-600 group-hover:text-blue-600 transition-colors">
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
