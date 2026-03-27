
'use client';
import React from 'react';

// Using the original SVG data for all icons to ensure they render correctly.

export const Theodolite = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22V12"/>
    <path d="m9 12-4 10"/>
    <path d="m15 12 4 10"/>
    <path d="M8 12h8"/>
    <rect x="10" y="7" width="4" height="3" rx="1"/>
    <path d="M14 8h2"/>
  </svg>
);

export const Gps = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m7.5 4.5-1 1"/>
    <path d="m21 3-6.6 6.6"/>
    <path d="M3 21l6.6-6.6"/>
    <path d="M16.5 7.5l1 1"/>
    <path d="M12 12a5.96 5.96 0 0 0-4.24 1.76 5.96 5.96 0 0 0 0 8.48 5.96 5.96 0 0 0 8.48 0 5.96 5.96 0 0 0-4.24-10.24Z"/>
  </svg>
);

export const Drone = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 12h.01"/>
    <path d="M12 6.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7Z"/>
    <path d="M12 2v2.5"/>
    <path d="M12 22v-2.5"/>
    <path d="m17 7-1.1 1.1"/>
    <path d="m8.1 16-1.1 1.1"/>
    <path d="M7 17l-1.1-1.1"/>
    <path d="m16 8.1 1.1-1.1"/>
    <path d="M22 12h-2.5"/>
    <path d="M4.5 12H2"/>
  </svg>
);

export const HardHat = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12.42c0-2.34 1.45-4.47 3.5-5.42C7.62 6.03 10 5 12.5 5c2.76 0 5.25.86 7.5 2.42.17.13.33.27.48.42.75.75 1.17 1.77 1.17 2.82V14a2 2 0 0 1-2 2h-1a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1H4a2 2 0 0 1-2-2v-1.58Z"/>
    <path d="M9 12h6"/>
    <path d="M12 12v-2"/>
  </svg>
);

export const Bridge = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 17a5 5 0 0 0 9.59-2.11"/>
    <path d="M12.59 13.8A5 5 0 0 0 22 17"/>
    <path d="M2 17a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5"/>
    <path d="M6 22h12"/>
  </svg>
);

export const Cog = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"/>
    <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
    <path d="M12 2v2"/>
    <path d="M12 22v-2"/>
    <path d="m17 20.66-1-1.73"/>
    <path d="M11 10.27 7 3.34"/>
    <path d="m20.66 17-1.73-1"/>
    <path d="m3.34 7 1.73 1"/>
    <path d="M14 12h8"/>
    <path d="M2 12h2"/>
    <path d="m20.66 7-1.73 1"/>
    <path d="m3.34 17 1.73-1"/>
    <path d="m17 3.34-1 1.73"/>
    <path d="m11 13.73-4 6.93"/>
  </svg>
);

export const Crosshair = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="22" y1="12" x2="18" y2="12"/>
    <line x1="6" y1="12" x2="2" y2="12"/>
    <line x1="12" y1="6" x2="12" y2="2"/>
    <line x1="12" y1="22" x2="12" y2="18"/>
  </svg>
);

export const Compass = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4"/>
    <path d="M8.47 17.53c-3.91-3.91-3.91-10.24 0-14.14s10.24-3.91 14.14 0L12 12l-3.53-3.53"/>
    <path d="M6.6 9.4l-4.5 4.5"/>
    <path d="M2 12h4"/>
    <path d="M17.53 8.47c3.91 3.91 3.91 10.24 0 14.14s-10.24 3.91-14.14 0L12 12l3.53 3.53"/>
    <path d="M17.4 14.6l4.5-4.5"/>
  </svg>
);

export const Camera = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
    <path d="M22 20H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3.17L7 2h10l1.83 2H22a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2z"/>
  </svg>
);

export const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
