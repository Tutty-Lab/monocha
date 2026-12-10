import type { Lang } from '../i18n';

type Meta = { title: string; description: string };
/* Title and meta description of every fixed page, per language. Blog posts take theirs
   from the post data. Every title and description must be unique across all languages. */
export const pageMeta: Record<Lang, Record<string, Meta>> = {
  de: {
    '/': { title: 'Bubble Tea, Matcha & Sushi in Heidenheim | MONOCHA', description: 'Dein Bubble Tea Shop in den Schloss Arkaden Heidenheim: frischer Bubble Tea, Matcha Latte, Sushi und Poke-Bowls. Komm vorbei oder nimm alles mit.' },
    '/bubble-tea/': { title: 'Bubble Tea in Heidenheim | MONOCHA Schloss Arkaden', description: 'Bubble Tea in Heidenheim: Milk Tea, Fruit Tea und Eistee mit Tapioka-Perlen, Jelly und Popping Boba. Frisch zubereitet bei MONOCHA in den Schloss Arkaden.' },
    '/matcha/': { title: 'Matcha Latte & Matcha Drinks in Heidenheim | MONOCHA', description: 'Matcha in Heidenheim: Matcha Latte, Matcha Mango, Erdbeer, Brown Sugar und Matcha Bubble Tea bei MONOCHA in den Schloss Arkaden.' },
    '/sushi/': { title: 'Sushi & Poke-Bowls in Heidenheim | MONOCHA', description: 'Sushi in Heidenheim: Maki, Inside-Out, Sushi-Boxen und Poke-Bowls bei MONOCHA in den Schloss Arkaden, perfekt zu Bubble Tea und Matcha.' },
    '/banh-mi/': { title: 'Bánh Mì in Heidenheim | MONOCHA Schloss Arkaden', description: 'Bánh Mì bei MONOCHA in Heidenheim: vietnamesisches Baguette mit Chicken, Pork, Veggie oder Mix, frisch belegt in den Schloss Arkaden.' },
    '/kaffee/': { title: 'Kaffee in Heidenheim: Vietnamesischer Kaffee | MONOCHA', description: 'Vietnamesischer Kaffee mit Kondensmilch, Eiskaffee und Caramel Kaffee Latte, im Winter Biscoff und Tiramisu Kaffee. Bei MONOCHA in den Schloss Arkaden.' },
    '/ueber-monocha/': { title: 'Über MONOCHA | Bubble Tea Shop in Heidenheim', description: 'Das Team hinter MONOCHA, dem Bubble Tea Shop in den Schloss Arkaden Heidenheim: Bubble Tea, Matcha und Sushi, jeden Tag frisch.' },
    '/blog/': { title: 'MONOCHA Blog | Bubble Tea, Matcha & Sushi', description: 'Wissen zu Bubble Tea, Matcha und Sushi. Originale Beiträge von MONOCHA und Ideen für deinen Besuch in Heidenheim.' },
    '/speisekarte/': { title: 'Speisekarte: Bubble Tea, Matcha & Sushi | MONOCHA Heidenheim', description: 'Die MONOCHA Speisekarte mit Preisen: Bubble Tea, Milk Tea, Fruit Tea, Matcha, Sushi, Poke-Bowls, Bingsu und Bánh Mì in Heidenheim.' },
    '/impressum/': { title: 'Impressum | MONOCHA Heidenheim', description: 'Impressum und Anbieterkennzeichnung von MONOCHA in den Schloss Arkaden Heidenheim.' },
    '/datenschutz/': { title: 'Datenschutzerklärung | MONOCHA Heidenheim', description: 'Datenschutzerklärung von MONOCHA: welche Daten beim Besuch der Website verarbeitet werden und welche Rechte du hast.' },
  },
  en: {
    '/': { title: 'Bubble Tea, Matcha & Sushi Café in Heidenheim | MONOCHA', description: 'MONOCHA is a bubble tea shop in the Schloss Arkaden, Heidenheim: fresh bubble tea, matcha latte, sushi and poke bowls. Drop by or take it away.' },
    '/bubble-tea/': { title: 'Bubble Tea in Heidenheim: Milk Tea & Fruit Tea | MONOCHA', description: 'Bubble tea in Heidenheim: milk tea, fruit tea and iced tea with tapioca pearls, jelly and popping boba. Made fresh at MONOCHA in the Schloss Arkaden.' },
    '/matcha/': { title: 'Matcha Latte & Iced Matcha in Heidenheim | MONOCHA', description: 'Matcha in Heidenheim: matcha latte, mango, strawberry and brown sugar matcha, plus matcha bubble tea, at MONOCHA in the Schloss Arkaden.' },
    '/sushi/': { title: 'Sushi Rolls & Poke Bowls in Heidenheim | MONOCHA', description: 'Sushi in Heidenheim: maki, inside-out rolls, sushi boxes and poke bowls at MONOCHA in the Schloss Arkaden, perfect with bubble tea and matcha.' },
    '/banh-mi/': { title: 'Vietnamese Bánh Mì in Heidenheim | MONOCHA', description: 'Bánh mì at MONOCHA in Heidenheim: Vietnamese baguette with chicken, pork, veggie or mixed filling, made fresh in the Schloss Arkaden.' },
    '/kaffee/': { title: 'Coffee in Heidenheim: Iced & Vietnamese Coffee | MONOCHA', description: 'Vietnamese coffee with condensed milk, iced coffee and caramel coffee latte, plus Biscoff and tiramisu coffee in winter. At MONOCHA in the Schloss Arkaden.' },
    '/ueber-monocha/': { title: 'About MONOCHA | Bubble Tea Shop in Heidenheim', description: 'The team behind MONOCHA, the bubble tea shop in the Schloss Arkaden Heidenheim: bubble tea, matcha and sushi, fresh every day.' },
    '/blog/': { title: 'MONOCHA Blog | Bubble Tea, Matcha & Sushi Guides', description: 'Guides to bubble tea, matcha and sushi. Original articles by MONOCHA and ideas for your visit to Heidenheim.' },
    '/speisekarte/': { title: 'Menu: Bubble Tea, Matcha & Sushi | MONOCHA Heidenheim', description: 'The MONOCHA menu with prices: bubble tea, milk tea, fruit tea, matcha, sushi, poke bowls, bingsu and bánh mì in Heidenheim.' },
  },
  vi: {
    '/': { title: 'Bubble Tea, Matcha & Sushi tại Heidenheim | MONOCHA', description: 'MONOCHA là quán bubble tea trong Schloss Arkaden, Heidenheim: bubble tea, matcha latte, sushi và poke bowl tươi mỗi ngày. Ghé quán hoặc mua mang đi.' },
    '/bubble-tea/': { title: 'Bubble Tea tại Heidenheim: Trà sữa & Trà trái cây | MONOCHA', description: 'Bubble tea tại Heidenheim: trà sữa, trà trái cây và trà đá với trân châu, thạch và boba nổ. Pha tươi tại MONOCHA trong Schloss Arkaden.' },
    '/matcha/': { title: 'Matcha Latte & Đồ uống Matcha tại Heidenheim | MONOCHA', description: 'Matcha tại Heidenheim: matcha latte, matcha xoài, dâu, đường đen và matcha bubble tea tại MONOCHA trong Schloss Arkaden.' },
    '/sushi/': { title: 'Sushi & Poke Bowl tại Heidenheim | MONOCHA', description: 'Sushi tại Heidenheim: maki, inside-out, hộp sushi và poke bowl tại MONOCHA trong Schloss Arkaden, rất hợp với bubble tea và matcha.' },
    '/banh-mi/': { title: 'Bánh mì Việt Nam tại Heidenheim | MONOCHA', description: 'Bánh mì tại MONOCHA ở Heidenheim: bánh mì Việt Nam nhân gà, thịt heo, chay hoặc thập cẩm, kẹp tươi trong Schloss Arkaden.' },
    '/kaffee/': { title: 'Cà phê tại Heidenheim: Cà phê sữa đá Việt Nam | MONOCHA', description: 'Cà phê tại MONOCHA trong Schloss Arkaden, Heidenheim: cà phê Việt Nam với sữa đặc, cà phê đá sữa tươi, latte caramel, cùng cà phê Biscoff và tiramisu.' },
    '/ueber-monocha/': { title: 'Về MONOCHA | Quán Bubble Tea tại Heidenheim', description: 'Đội ngũ đứng sau MONOCHA, quán bubble tea trong Schloss Arkaden Heidenheim: bubble tea, matcha và sushi, tươi mới mỗi ngày.' },
    '/blog/': { title: 'Blog MONOCHA | Bubble Tea, Matcha & Sushi', description: 'Kiến thức về bubble tea, matcha và sushi. Bài viết của MONOCHA và gợi ý cho chuyến ghé thăm Heidenheim của bạn.' },
    '/speisekarte/': { title: 'Thực đơn: Bubble Tea, Matcha & Sushi | MONOCHA Heidenheim', description: 'Thực đơn MONOCHA kèm giá: bubble tea, trà sữa, trà trái cây, matcha, sushi, poke bowl, bingsu và bánh mì tại Heidenheim.' },
  },
};
