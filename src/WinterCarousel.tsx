import React, { useRef } from 'react';
import ResponsiveImage from './ResponsiveImage';

const drinks = [
  {name:'Biscoff Latte', price:'4,50 / 5,50 €', image:'winter-biscoff-latte-lav.jpg'},
  {name:'Biscoff Matcha', price:'5,00 / 6,00 €', image:'winter-biscoff-matcha-lav.jpg'},
  {name:'Tiramisu Kaffee', price:'5,00 / 6,00 €', image:'winter-tiramisu-kaffee-lav.jpg'},
  {name:'Tiramisu Matcha', price:'5,00 / 6,00 €', image:'winter-tiramisu-matcha-lav.jpg'},
];
export default function WinterCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const move = (direction:number) => {
    const element=track.current;
    if(element) element.scrollBy({left:direction*(element.firstElementChild?.getBoundingClientRect().width || 280),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  return <section className="winter-products" aria-labelledby="winter-products-title" aria-roledescription="Karussell">
    <div className="winter-products-heading"><div><h2 id="winter-products-title">GOLDEN WINTER ESSENTIALS</h2></div><div className="winter-controls"><button onClick={()=>move(-1)} aria-label="Vorherige Winterdrinks"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2"/></svg></button><button onClick={()=>move(1)} aria-label="Weitere Winterdrinks"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2"/></svg></button></div></div>
    <div className="winter-product-track" ref={track} tabIndex={0} aria-label="Winterdrinks, seitlich scrollbar">{drinks.map(drink=><a className="winter-product" href="/speisekarte/#winter" key={drink.name}><ResponsiveImage src={`/images/${drink.image}`} alt={drink.name} width={600} height={750} loading="lazy"/><div className="winter-product-info"><h3>{drink.name}</h3><p>{drink.price}</p></div></a>)}</div>
    
  </section>;
}
