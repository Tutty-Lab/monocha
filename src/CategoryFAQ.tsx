import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Plus } from './icons';

export default function CategoryFAQ({ items, initial = 0 }: { items: { question: string; answer: string }[]; initial?: number | null }) {
  const [active, setActive] = useState<number | null>(initial);
  const prefix = useId();
  const reduce = useReducedMotion();
  return <div className="faq-list">{items.map((item, index) => {
    const open = active === index;
    const id = `${prefix}-${index}`;
    return <div className="faq-item" key={item.question}>
      <h3><button id={`${id}-button`} className="faq-q" type="button" aria-expanded={open} aria-controls={id} onClick={() => setActive(open ? null : index)}>{item.question}<Plus /></button></h3>
      <motion.div id={id} className="faq-a" role="region" aria-labelledby={`${id}-button`} inert={!open} initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={{ duration: reduce ? 0 : .35, ease: [.22, 1, .36, 1] }} style={{ overflow: 'hidden' }}><p>{item.answer}</p></motion.div>
    </div>;
  })}</div>;
}
