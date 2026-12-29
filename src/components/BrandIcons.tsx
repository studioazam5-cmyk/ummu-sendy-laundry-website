import { useState } from 'react';
import { Star, ImageOff } from 'lucide-react';

export function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        d="M16.05 7C11.12 7 7.12 10.97 7.12 15.86c0 1.68.48 3.31 1.38 4.71L7 25.5l5.12-1.45a8.99 8.99 0 0 0 3.93.9c4.93 0 8.93-3.97 8.93-8.86C24.98 10.97 20.98 7 16.05 7Z"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M12.7 11.9c.2-.45.42-.46.62-.47h.53c.18 0 .45.06.68.32.23.26.86.95.86 2.13 0 .12-.02.25-.05.38-.03.11.01.24.09.33.36.44 1.15 1.35 2.09 1.99.66.45 1.34.72 1.8.88.24.08.5.04.69-.12l.7-.62c.19-.17.46-.2.69-.08.45.24 1.48.79 1.77.96.26.15.32.45.18.73-.26.52-.83 1.28-1.69 1.6-.68.26-1.57.33-2.99-.16-1.41-.49-2.82-1.36-4.02-2.55-1.2-1.19-2.09-2.61-2.51-3.98-.39-1.28-.14-2.29.24-2.95.21-.37.45-.58.68-.69Z"
        fill="#FFFFFF"
        transform="translate(16 15.8) scale(0.88) translate(-16.5 -15.7)"
      />
    </svg>
  );
}

export function GmailIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="5.5" width="28" height="21" rx="3.2" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
      <path d="M2.5 9.2v14.8c0 1.1.9 2 2 2h3.7V13.8L2.5 9.2Z" fill="#4285F4" />
      <path d="M29.5 9.2v14.8c0 1.1-.9 2-2 2h-3.7V13.8l5.7-4.6Z" fill="#34A853" />
      <path d="M23.8 13.8V7.6l3.3-1.9c1.2-.7 2.4.2 2.4 1.5v2l-5.7 4.6Z" fill="#FBBC04" />
      <path d="M8.2 13.8V7.6L4.9 5.7c-1.2-.7-2.4.2-2.4 1.5v2l5.7 4.6Z" fill="#C5221F" />
      <path d="M8.2 7.6 16 13.5l7.8-5.9v6.2L16 19.7l-7.8-5.9V7.6Z" fill="#EA4335" />
    </svg>
  );
}

export function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} dari 5 bintang`}>
      {Array.from({ length: count }).map((_, idx) => (
        <Star
          key={idx}
          className="h-5 w-5 fill-[#FFC107] text-[#FFC107]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#F2F1FE] text-[#191278]/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-8 w-8" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="px-3 text-center text-xs font-medium">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
