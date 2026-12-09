import React, { useState } from 'react';
import { MotionResponsiveImage } from './ResponsiveImage';
import { motion, useReducedMotion } from 'motion/react';

const moments = [
  { image: 'IMG_1672.jpg', label: 'Eingießen', title: 'Der erste\nMoment', alt: 'Milch wird in ein Glas mit Eis gegossen', copy: 'Eis im Glas, Milch im Fluss. Ein Blick auf die Zubereitung bei MONOCHA.' },
  { image: 'kaffee-pour-lav.jpg', label: 'Zusammenkommen', title: 'Hell trifft\nDunkel', alt: 'Kaffee fließt aus einem Kännchen in die Milch', copy: 'Kaffee trifft Milch. Für einen Augenblick bleiben beide im Glas sichtbar.' },
  { image: 'kaffee-cream-lav.jpg', label: 'Genießen', title: 'Zeit für\ndeinen Schluck', alt: 'Ein Löffel über dem fertig geschichteten Kaffee', copy: 'Noch ein letzter Handgriff. Dann gehört der Moment dir.' },
];

export default function TeaMotion() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = moments[active];
  return <div className="coffee-film" aria-label="Kaffeezubereitung in Bildern">
    <div className="coffee-film-photo">
      {moments.map((moment, index) => <MotionResponsiveImage key={moment.image} src={`/images/${moment.image}`} alt={index === active ? moment.alt : ''} aria-hidden={index !== active} width="1067" height="1600" loading="lazy" initial={false} animate={{ opacity: index === active ? 1 : 0, scale: index === active ? 1 : 1.035 }} transition={{ duration: reduce ? 0 : .85, ease: [.16, 1, .3, 1] }} />)}
    </div>
    <div className="coffee-film-caption" aria-live="polite"><h3>{current.title.split('\n').map((line, index) => <React.Fragment key={line}>{index > 0 && <br />}{line}</React.Fragment>)}</h3><p>{current.copy}</p></div>
    <div className="coffee-film-controls" role="group" aria-label="Moment auswählen">{moments.map((moment, index) => <button type="button" key={moment.label} aria-pressed={active === index} onClick={() => setActive(index)}><span>{moment.label}</span><span className="coffee-film-track" aria-hidden="true">{active === index && <motion.span layoutId="coffee-moment" transition={{ duration: reduce ? 0 : .45, ease: [.16,1,.3,1] }} />}</span></button>)}</div>
  </div>;
}
