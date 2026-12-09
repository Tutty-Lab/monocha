import React from 'react';
type BrandLogoProps = { className?: string; stacked?: boolean; light?: boolean };
/** Original supplied logo, with its stacked composition preserved. */
export default function BrandLogo({ className = '' }: BrandLogoProps) {
  return <img className={`brand-logo ${className}`} src="/images/brand-stacked.png" alt="MONOCHA" width="146" height="179" />;
}
