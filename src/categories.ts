import type { Lang } from './i18n';

export type Category = { href: string; title: string; image: string; hero: string; alt: string; text: string; h1: string; body: string };

/** The five menu categories: card image, page hero slot and page intro. */
export const categories: Category[] = [
  { href: '/bubble-tea/', title: 'Bubble Tea', image: 'category-bubble-tea-lav.jpg', hero: 'page-bubble-tea.jpg', alt: 'Brown Sugar, Taro und Mango Bubble Tea', text: 'Milk Tea, Fruit Tea, Perlen und Boba.', h1: 'Bubble Tea in Heidenheim', body: 'Milk Tea mit Brown Sugar oder Taro, fruchtiger Eistee mit Popping Boba: Bei MONOCHA in den Schloss Arkaden wird jeder Bubble Tea frisch hinter der Theke gemischt, mit selbst gekochten Tapioka-Perlen.' },
  { href: '/matcha/', title: 'Matcha', image: 'matcha-lav.jpg', hero: 'page-matcha.jpg', alt: 'Matcha-Getränk im Glas', text: 'Frisch aufgeschlagen, grün geschichtet.', h1: 'Matcha in Heidenheim', body: 'Matcha Latte, Matcha Mango, Erdbeer oder Brown Sugar: Unser Matcha wird frisch aufgeschlagen und in grünen Schichten serviert, auch als Matcha Bubble Tea mit Perlen.' },
  { href: '/sushi/', title: 'Sushi & Bowls', image: 'sushi-lav.jpg', hero: 'page-sushi.jpg', alt: 'Sushi, Poke-Bowls und MONOCHA Becher auf einem Tisch', text: 'Maki, Inside-Out und Poke-Bowls.', h1: 'Sushi & Poke-Bowls in Heidenheim', body: 'Maki, Inside-Out, Sushi-Boxen und Poke-Bowls mit Lachs, Garnele oder Gemüse: das passende Essen zu deinem Bubble Tea, frisch bei MONOCHA in den Schloss Arkaden.' },
  { href: '/banh-mi/', title: 'Bánh Mì', image: 'banhmi-lav.jpg', hero: 'page-banh-mi.jpg', alt: 'Belegtes Bánh-Mì-Baguette', text: 'Chicken, Pork, Veggie oder Mix.', h1: 'Bánh Mì in Heidenheim', body: 'Knuspriges Baguette, hausgemachte Pate, frische Kräuter und Gemüse: Unser Bánh Mì gibt es als Chicken, Pork, Veggie mit Tofu oder Mix, frisch belegt bei MONOCHA in den Schloss Arkaden.' },
  { href: '/kaffee/', title: 'Kaffee', image: 'category-kaffee-lav.jpg', hero: 'page-kaffee.jpg', alt: 'Tiramisu Kaffee mit Kakao und Löffelbiskuit', text: 'Vietnamesischer Kaffee und Eiskaffee.', h1: 'Kaffee in Heidenheim', body: 'Vietnamesischer Kaffee mit gesüßter Kondensmilch, Eiskaffee mit Milch und Caramel Kaffee Latte, im Winter auch Biscoff und Tiramisu Kaffee: frisch zubereitet bei MONOCHA in den Schloss Arkaden.' },
];

type CategoryText = Pick<Category, 'title' | 'alt' | 'text' | 'h1' | 'body'>;
/* The same five categories in English and Vietnamese, in the same order. */
const translations: Record<Exclude<Lang, 'de'>, CategoryText[]> = {
  en: [
    { title: 'Bubble Tea', alt: 'Brown sugar, taro and mango bubble tea', text: 'Milk tea, fruit tea, pearls and boba.', h1: 'Bubble Tea in Heidenheim', body: 'Milk tea with brown sugar or taro, fruity iced tea with popping boba: at MONOCHA in the Schloss Arkaden every bubble tea is mixed fresh behind the counter, with tapioca pearls we cook ourselves.' },
    { title: 'Matcha', alt: 'Matcha drink in a glass', text: 'Freshly whisked, layered in green.', h1: 'Matcha in Heidenheim', body: 'Matcha latte, mango, strawberry or brown sugar matcha: our matcha is whisked fresh and served in green layers, and also comes as matcha bubble tea with pearls.' },
    { title: 'Sushi & Bowls', alt: 'Sushi, poke bowls and MONOCHA cups on a table', text: 'Maki, inside-out rolls and poke bowls.', h1: 'Sushi & Poke Bowls in Heidenheim', body: 'Maki, inside-out rolls, sushi boxes and poke bowls with salmon, prawn or vegetables: the right food to go with your bubble tea, made fresh at MONOCHA in the Schloss Arkaden.' },
    { title: 'Bánh Mì', alt: 'Filled bánh mì baguette', text: 'Chicken, pork, veggie or mixed.', h1: 'Bánh Mì in Heidenheim', body: 'Crispy baguette, homemade pâté, fresh herbs and vegetables: our bánh mì comes with chicken, pork, smoked tofu or a mix, filled fresh at MONOCHA in the Schloss Arkaden.' },
    { title: 'Coffee', alt: 'Tiramisu coffee with cocoa and a ladyfinger', text: 'Vietnamese coffee and iced coffee.', h1: 'Coffee in Heidenheim', body: 'Vietnamese coffee with sweetened condensed milk, iced coffee with milk and caramel coffee latte, and in winter Biscoff and tiramisu coffee too: made fresh at MONOCHA in the Schloss Arkaden.' },
  ],
  vi: [
    { title: 'Bubble Tea', alt: 'Bubble tea đường đen, khoai môn và xoài', text: 'Trà sữa, trà trái cây, trân châu và boba.', h1: 'Bubble Tea tại Heidenheim', body: 'Trà sữa đường đen hay khoai môn, trà trái cây mát lạnh với boba nổ: tại MONOCHA trong Schloss Arkaden, mỗi ly bubble tea đều được pha tươi ngay tại quầy, với trân châu do chúng tôi tự nấu.' },
    { title: 'Matcha', alt: 'Ly matcha', text: 'Đánh tươi, xếp lớp xanh mát.', h1: 'Matcha tại Heidenheim', body: 'Matcha latte, matcha xoài, dâu hay đường đen: matcha của chúng tôi được đánh tươi và rót thành từng lớp xanh, có cả matcha bubble tea với trân châu.' },
    { title: 'Sushi & Bowl', alt: 'Sushi, poke bowl và ly MONOCHA trên bàn', text: 'Maki, inside-out và poke bowl.', h1: 'Sushi & Poke Bowl tại Heidenheim', body: 'Maki, inside-out, hộp sushi và poke bowl với cá hồi, tôm hoặc rau củ: món ăn hợp với ly bubble tea của bạn, làm tươi tại MONOCHA trong Schloss Arkaden.' },
    { title: 'Bánh mì', alt: 'Ổ bánh mì đầy nhân', text: 'Gà, thịt heo, chay hoặc thập cẩm.', h1: 'Bánh mì tại Heidenheim', body: 'Vỏ bánh giòn, pa-tê nhà làm, rau thơm và rau củ tươi: bánh mì của chúng tôi có nhân gà, thịt heo, đậu hũ xông khói hoặc thập cẩm, kẹp tươi tại MONOCHA trong Schloss Arkaden.' },
    { title: 'Cà phê', alt: 'Cà phê tiramisu với bột cacao và bánh sâm panh', text: 'Cà phê Việt Nam và cà phê đá.', h1: 'Cà phê tại Heidenheim', body: 'Cà phê Việt Nam với sữa đặc, cà phê đá sữa tươi và latte caramel, mùa đông thêm cà phê Biscoff và tiramisu: pha tươi tại MONOCHA trong Schloss Arkaden.' },
  ],
};
/** The categories with their text in a language; `href` stays the German base path. */
export const categoriesIn = (lang: Lang): Category[] => lang === 'de' ? categories : categories.map((category, i) => ({ ...category, ...translations[lang][i] }));

export const instagramUrl = 'https://www.instagram.com/monocha.heidenheim/';
export const mapsDirectionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=MONOCHA%2C%20Karlstra%C3%9Fe%2012%2C%2089518%20Heidenheim%20an%20der%20Brenz%2C%20Deutschland';
