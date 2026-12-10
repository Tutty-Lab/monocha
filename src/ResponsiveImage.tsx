import React from 'react';
import { imageWidths } from './imageWidths';

/** <img> with a WebP srcset for photos in /images/*.jpg and /images/home/<section>/*.(jpg|png). */
export default function ResponsiveImage({ src, sizes, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  const match = typeof src === 'string' ? /^\/images\/([^/]+\.jpg|home\/[^/]+\/[^/]+\.(?:jpg|png))$/.exec(src) : null;
  const file = match?.[1] ?? '';
  const srcSet = match ? imageWidths(file).map(width => `/images/responsive/${file.replace(/\.(jpg|png)$/, '')}-${width}.webp ${width}w`).join(', ') : undefined;
  return <img decoding="async" {...props} src={src} srcSet={srcSet} sizes={match ? sizes ?? '(max-width: 760px) 100vw, 50vw' : sizes} />;
}
