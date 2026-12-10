import { useEffect } from 'react';
import Lenis from 'lenis';
import { animate, inView } from 'motion/react';

const REVEAL = '.home-intro > *, .home-head, .home-collection, .home-feature, .home-brand__body, .sec-head, .cat-card, .rail > li, .story-card, .collage, .split__copy, .outline-card, .post-card, .faq-box, .product-grid > li, .feature-img, .film, .visit > *';

/** Smooth scrolling, sticky-header shadow and gentle fade-up reveals. */
export default function MotionDirector() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let smooth: Lenis | undefined;
    const configureScroll = () => {
      smooth?.destroy();
      smooth = preference.matches ? undefined : new Lenis({ autoRaf: true, smoothWheel: true, lerp: .11, syncTouch: false, anchors: { offset: -110 } });
    };
    configureScroll();
    preference.addEventListener('change', configureScroll);

    const header = document.querySelector<HTMLElement>('.site-header');
    let frame = 0;
    const update = () => {
      header?.classList.toggle('is-scrolled', window.scrollY > 40);
      document.documentElement.classList.toggle('past-fold', window.scrollY > window.innerHeight * .5);
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    const stops: (() => void)[] = [];
    if (!preference.matches) {
      document.querySelectorAll<HTMLElement>(REVEAL).forEach(element => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.style.opacity = '0';
        element.style.transform = 'translateY(28px)';
        const siblings = element.parentElement ? [...element.parentElement.children] : [];
        const delay = Math.min(siblings.indexOf(element), 4) * .07;
        stops.push(inView(element, () => { animate(element, { opacity: 1, transform: 'translateY(0px)' }, { duration: .9, delay, ease: [.16, 1, .3, 1] }); }, { amount: .15 }));
      });
    }
    return () => {
      smooth?.destroy();
      preference.removeEventListener('change', configureScroll);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      stops.forEach(stop => stop());
    };
  }, []);
  return null;
}
