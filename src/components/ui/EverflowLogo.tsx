'use client';

export function EverflowLogo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src="/logos/everflow-brand.png" 
        alt="Everflow Logo" 
        className="h-full w-auto object-contain"
        style={{ mixBlendMode: 'multiply' }}
      />
    </div>
  );
}
