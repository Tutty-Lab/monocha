import React from 'react';
import { motion } from 'motion/react';

/** Original src remains available; modern browsers select responsive WebP sources. */
export default function ResponsiveImage({ src, sizes, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const optimized = typeof src === 'string' && /^\/images\/[^/]+\.jpg$/.test(src);
  const widths = src === "/images/monocha-winter-studio.jpg" ? [480, 800, 1067, 1280] : [480, 800, 1067];
  return <img {...props} src={src} srcSet={optimized ? widths.map(width => `${src.replace('/images/', '/images/responsive/').replace('.jpg', '')}-${width}.webp ${width}w`).join(', ') : undefined} sizes={optimized ? sizes ?? '(max-width: 760px) 100vw, 60vw' : sizes} />;
}
export const MotionResponsiveImage = motion.create(ResponsiveImage);

