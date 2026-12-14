import React from 'react';

type IconProps = { className?: string };
const base = { width: 24, height: 24, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };

export const ArrowRight = ({ className }: IconProps) => <svg className={className} viewBox="0 0 24 24" {...base}><path d="M4 12h16M14 6l6 6-6 6" /></svg>;

export const Plus = ({ className }: IconProps) => <svg className={className} viewBox="0 0 20 20" {...base} strokeWidth={1.8}><path d="M3 10h14M10 3v14" /></svg>;
export const Pin = ({ className }: IconProps) => <svg className={className} viewBox="0 0 24 24" {...base}><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.6" /></svg>;
export const Instagram = ({ className }: IconProps) => <svg className={className} viewBox="0 0 24 24" {...base}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" /></svg>;
export const Burger = ({ className, open }: IconProps & { open?: boolean }) => <svg className={className} viewBox="0 0 24 24" {...base}>{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}</svg>;
export const Home = ({ className }: IconProps) => <svg className={className} viewBox="0 0 24 24" {...base}><path d="M4 11 12 4l8 7v9H4z" /><path d="M10 20v-5h4v5" /></svg>;

/* Chip icons */
export const Pearls = ({ className }: IconProps) => <svg className={className} viewBox="0 0 32 32" {...base}><path d="M9 6h14l-2 22H11L9 6Z" /><path d="M8 6h16M17 2l-2 8" /><circle cx="13.5" cy="23.5" r="1.5" /><circle cx="18.5" cy="23.5" r="1.5" /><circle cx="16" cy="20" r="1.5" /></svg>;
export const Whisk = ({ className }: IconProps) => <svg className={className} viewBox="0 0 32 32" {...base}><path d="M5 18h22a11 11 0 0 1-22 0Z" /><path d="M16 4v9M12.5 6l1.5 7M19.5 6 18 13" /></svg>;
export const Bowl = ({ className }: IconProps) => <svg className={className} viewBox="0 0 32 32" {...base}><path d="M4 15h24a12 12 0 0 1-24 0Z" /><path d="M9 15c0-3 2-5 4-5s3 2 3 5M17 15c0-2.5 1.6-4 3.4-4S24 12.5 24 15M24 5 13 12M27 7l-9 7" /></svg>;
export const Bag = ({ className }: IconProps) => <svg className={className} viewBox="0 0 32 32" {...base}><path d="M6 11h20l-1.5 17h-17L6 11Z" /><path d="M11 11V9a5 5 0 0 1 10 0v2" /></svg>;
