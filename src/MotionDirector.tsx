import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { animate, inView, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

function Word({text,index,total,progress}:{text:string;index:number;total:number;progress:MotionValue<number>}) {
 const opacity=useTransform(progress,[index/total,(index+1)/total],[.22,1]);
 return <motion.span style={{opacity}}>{text}{' '}</motion.span>
}
export function ScrollStatement(){
 const ref=useRef<HTMLElement>(null); const reduce=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:['start 85%','end 55%']});
 const words='Kleine Pause Großer Geschmack'.split(' ');
 return <section ref={ref} className="statement scroll-statement"><h2 aria-label="Kleine Pause Großer Geschmack">{words.map((text,index)=>reduce?<span key={index}>{text} </span>:<Word key={index} text={text} index={index} total={words.length} progress={scrollYProgress}/>)}</h2><p>Etwas trinken. Etwas essen.<br/>Und kurz bei dir ankommen.</p></section>
}
export default function MotionDirector(){
 useEffect(()=>{
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  let smooth: Lenis | undefined;
  const configureScroll=()=>{
   smooth?.destroy();
   smooth=preference.matches?undefined:new Lenis({autoRaf:true,smoothWheel:true,lerp:0.11,syncTouch:false,anchors:{offset:-110}});
  };
  configureScroll();
  preference.addEventListener('change',configureScroll);
  const header=document.querySelector<HTMLElement>('.site-header');
  let frame=0;
  const update=()=>{header?.classList.toggle('is-scrolled',window.scrollY>36);frame=0};
  const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
  window.addEventListener('scroll',onScroll,{passive:true});update();
  const stops:(()=>void)[]=[]; const animations:{stop:()=>void}[]=[];
  if(!preference.matches){
   document.querySelectorAll<HTMLElement>('.craft-image,.journal-gallery figure,.shared-photos figure,.brand-closing-photo,.story-image').forEach((element,index)=>{
    stops.push(inView(element,()=>{const control=animate(element,{clipPath:['inset(9% 0 0 0 round 16px)','inset(0% 0 0 0 round 16px)'],opacity:[.65,1]},{duration:.9,delay:Math.min(index%2*.1,.1),ease:[.16,1,.3,1]});animations.push(control)},{amount:.16}));
   });
   document.querySelectorAll<HTMLElement>('.welcome h2,.collection-heading h2,.journal-heading h2,.blog-heading h2').forEach(element=>{
    stops.push(inView(element,()=>{const control=animate(element,{clipPath:['inset(0 0 100% 0)','inset(0 0 0% 0)'],y:[20,0]},{duration:.75,ease:[.16,1,.3,1]});animations.push(control)},{amount:.6}));
   });
  }
  return ()=>{smooth?.destroy();preference.removeEventListener('change',configureScroll);window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame);stops.forEach(stop=>stop());animations.forEach(a=>a.stop());header?.classList.remove('is-scrolled')};
 },[]);
 return null;
}
