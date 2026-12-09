import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
export default function CategoryFAQ({items}:{items:{question:string;answer:string}[]}){
 const [active,setActive]=useState<number|null>(0);const prefix=useId();const reduce=useReducedMotion();
 return <div className="category-faq-list">{items.map((item,index)=>{const open=active===index;const id=`${prefix}-${index}`;return <div className="category-faq-item" key={item.question}>
 <h3><button id={`${id}-button`} type="button" aria-expanded={open} aria-controls={id} onClick={()=>setActive(open?null:index)}>{item.question}<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style={{transform:open?'rotate(45deg)':undefined}}><path d="M3 10h14M10 3v14" stroke="currentColor" strokeWidth="1.5"/></svg></button></h3>
 <motion.div id={id} role="region" aria-labelledby={`${id}-button`} inert={!open} initial={false} animate={{height:open?'auto':0,opacity:open?1:0}} transition={{duration:reduce?0:.35,ease:[.22,1,.36,1]}} style={{overflow:'hidden'}}><p>{item.answer}</p></motion.div>
 </div>})}</div>;
}
