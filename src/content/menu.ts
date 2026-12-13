import type { Lang } from '../i18n';

/* English and Vietnamese labels for the menu in MenuPage.tsx. The German menu stays the
   source of truth for items, prices and photos; these maps only change what is shown
   (photoAlts: alt text of the section photos in menuPhotos, by section id).
   A name that is missing here is shown as it is on the German menu. */
type MenuText = {
  groups: Record<string, { title: string; size?: string; intro?: string }>;
  names: Record<string, string>;
  descriptions: Record<string, string>;
  photoAlts: Record<string, string>;
};

const en: MenuText = {
  groups: {
    milchtee: { title: 'Bubble Tea · Milk Tea' },
    eistee: { title: 'Fruit Tea · Iced Tea' },
    matcha: { title: 'Matcha' },
    winter: { title: 'Golden Winter', size: 'Two prices, see winter menu' },
    latte: { title: 'Latte & Shakes' },
    sushi: { title: 'Sushi' },
    bowls: { title: 'Poke Bowls', intro: 'With avocado, corn, cucumber, bell pepper, ginger, sushi rice and salad, plus teriyaki or cocktail sauce' },
    bingsu: { title: 'Bingsu & Yoghurt' },
    kaffee: { title: 'Coffee & Hot Tea' },
    'banh-mi': { title: 'Bánh Mì' },
    extras: { title: 'Toppings & Extras' },
  },
  names: {
    'Jasmin Milk Tea': 'Jasmine Milk Tea',
    'Erdbeere': 'Strawberry', 'Erdbeer-Orange': 'Strawberry Orange', 'Blaubeere': 'Blueberry', 'Litschi-Himbeere': 'Lychee Raspberry', 'Guave-Pfirsich': 'Guava Peach', 'Pfirsich': 'Peach', 'Mango-Maracuja': 'Mango Passion Fruit', 'Zitrone-Honig': 'Lemon Honey', 'Kiwi-Apfel': 'Kiwi Apple',
    'Matcha Erdbeer': 'Strawberry Matcha', 'Karamell Matcha Latte': 'Caramel Matcha Latte', 'Matcha Blaubeer': 'Blueberry Matcha',
    'Biscoff Kaffee': 'Biscoff Coffee', 'Tiraminsu Matcha': 'Tiramisu Matcha', 'Tiraminsu Kaffee': 'Tiramisu Coffee',
    'Taro Kokos Latte': 'Taro Coconut Latte', 'Mango Kokos Latte': 'Mango Coconut Latte', 'Oreo Schoko Shake': 'Oreo Chocolate Shake', 'Kokos Latte': 'Coconut Latte', 'Schoko Erdbeer Shake': 'Chocolate Strawberry Shake',
    'Maki Avocado · 8 Stk.': 'Avocado maki · 8 pcs', 'Maki Gurke · 8 Stk.': 'Cucumber maki · 8 pcs', 'Maki Lachs · 8 Stk.': 'Salmon maki · 8 pcs',
    'Maki Avocado, Gurke · 16 Stk.': 'Maki avocado & cucumber · 16 pcs', 'Maki Avocado, Lachs · 16 Stk.': 'Maki avocado & salmon · 16 pcs', 'Maki Gurke, Lachs · 16 Stk.': 'Maki cucumber & salmon · 16 pcs',
    'Inside-Out Lachs, Avocado, Käse, Sesam · 8 Stk.': 'Inside-out salmon, avocado, cheese, sesame · 8 pcs',
    'Inside-Out Lachs, Gurke, Käse, Sesam · 8 Stk.': 'Inside-out salmon, cucumber, cheese, sesame · 8 pcs',
    'Inside-Out gekochter Lachs, Gurke, geröstete Zwiebeln, Sesam · 8 Stk.': 'Inside-out cooked salmon, cucumber, crispy onions, sesame · 8 pcs',
    'Inside-Out gekochter Thunfisch, geröstete Zwiebeln, Sesam · 8 Stk.': 'Inside-out cooked tuna, crispy onions, sesame · 8 pcs',
    'Inside-Out Avocado, Sesam · 8 Stk.': 'Inside-out avocado, sesame · 8 pcs', 'Inside-Out Gurke, Sesam · 8 Stk.': 'Inside-out cucumber, sesame · 8 pcs',
    'Inside-Out Gurke, Avocado, Rucola, Karotte · 8 Stk.': 'Inside-out cucumber, avocado, rocket, carrot · 8 pcs',
    'Futo Lachs, Avocado, Gurke · 5 Stk.': 'Futo salmon, avocado, cucumber · 5 pcs', 'Futo Lachs, Avocado · 5 Stk.': 'Futo salmon, avocado · 5 pcs',
    'Sake': 'Sake (salmon)', 'Ebi': 'Ebi (prawn)',
    'Erdbeer Bingsu': 'Strawberry Bingsu', 'Brown Sugar with Tapioka Bingsu': 'Brown Sugar Tapioca Bingsu', 'Schoko Oreo Bingsu': 'Chocolate Oreo Bingsu', 'Honigmelone Bingsu': 'Honeydew Melon Bingsu',
    'Erdbeer Joghurt': 'Strawberry Yoghurt', 'Mango Joghurt': 'Mango Yoghurt', 'Litchi Joghurt': 'Lychee Yoghurt', 'Blaubeer Joghurt': 'Blueberry Yoghurt',
    'Eiskaffee mit Milch': 'Iced Coffee with Milk', 'Caramel Kaffee Latte': 'Caramel Coffee Latte', 'Vietnamesischer Kaffee': 'Vietnamese Coffee', 'Jasmin Tea': 'Jasmine Tea', 'Ingwer Orangen Tea': 'Ginger Orange Tea',
    'Chicken Banh Mi': 'Chicken Bánh Mì', 'Pork Banh Mi': 'Pork Bánh Mì', 'Veggie Banh Mi': 'Veggie Bánh Mì', 'Mix Banh Mi': 'Mixed Bánh Mì',
    'Wasser': 'Water', 'Saft Drink': 'Juice drink', 'Soja-Milch': 'Soy milk', 'Mandel-Milch': 'Almond milk', 'Creme Brulee': 'Crème brûlée', 'Matcha Creme': 'Matcha cream', 'Brown Sugar Tapioka': 'Brown sugar tapioca',
    'Litchi Boba': 'Lychee boba', 'Erdbeer Boba': 'Strawberry boba', 'Blaubeer Boba': 'Blueberry boba', 'Maracuja Boba': 'Passion fruit boba', 'Wassermelone Boba': 'Watermelon boba', 'Honigmelone Boba': 'Honeydew boba', 'Litchi Jelly': 'Lychee jelly',
  },
  descriptions: {
    '2× Nigiri Lachs, 1× Futo Lachs-Avocado': '2× salmon nigiri, 1× salmon & avocado futo',
    '1× Nigiri Inagi, 1× Nigiri Avocado, 4× IO Avocado-Gurke, 4× IO Mango-Paprika': '1× inari nigiri, 1× avocado nigiri, 4× inside-out avocado & cucumber, 4× inside-out mango & bell pepper',
    'Mit Kondensmilch': 'With condensed milk',
    'Gegrilltes Hähnchenfleisch, hausgemachte Pate, Karotte, Koriander, Kohlrabi, Gurke, Mayonnaise, hausgemachte Sauce': 'Grilled chicken, homemade pâté, carrot, coriander, kohlrabi, cucumber, mayonnaise, homemade sauce',
    'Mariniertes Schweinefleisch, hausgemachte Pate, Karotte, Koriander, Kohlrabi, Gurke, Xa Xiu Sauce, hausgemachte Sauce': 'Marinated pork, homemade pâté, carrot, coriander, kohlrabi, cucumber, xá xíu sauce, homemade sauce',
    'Geräucherter Tofu, Karotte, Koriander, Kohlrabi, Gurke, Mayonnaise, hausgemachte Sauce': 'Smoked tofu, carrot, coriander, kohlrabi, cucumber, mayonnaise, homemade sauce',
    'Mariniertes Schweinefleisch, gegrilltes Hähnchenfleisch, hausgemachte Pate, Karotte, Koriander, Kohlrabi, Gurke, Mayonnaise, hausgemachte Sauce': 'Marinated pork, grilled chicken, homemade pâté, carrot, coriander, kohlrabi, cucumber, mayonnaise, homemade sauce',
  },
  photoAlts: {
    milchtee: 'Brown sugar milk tea with tapioca pearls in a MONOCHA cup',
    eistee: 'Orange fruit tea in a MONOCHA cup',
    matcha: 'Two green matcha drinks side by side',
    winter: 'Biscoff latte with a biscuit and caramel',
    latte: 'Taro matcha cream in purple and green',
    sushi: 'Salmon maki on a wooden board, MONOCHA cups behind',
    bowls: 'Poke bowl with salad and vegetables',
    kaffee: 'Coffee being poured over milk and ice',
    'banh-mi': 'Two bánh mì on a wooden board',
    extras: 'Milk tea with plenty of tapioca pearls',
  },
};

const vi: MenuText = {
  groups: {
    milchtee: { title: 'Bubble Tea · Trà sữa' },
    eistee: { title: 'Fruit Tea · Trà trái cây' },
    matcha: { title: 'Matcha' },
    winter: { title: 'Golden Winter', size: 'Hai mức giá theo thực đơn mùa đông' },
    latte: { title: 'Latte & Shake' },
    sushi: { title: 'Sushi' },
    bowls: { title: 'Poke Bowl', intro: 'Gồm bơ, bắp, dưa leo, ớt chuông, gừng, cơm sushi và xà lách, kèm sốt teriyaki hoặc sốt cocktail' },
    bingsu: { title: 'Bingsu & Sữa chua' },
    kaffee: { title: 'Cà phê & Trà nóng' },
    'banh-mi': { title: 'Bánh mì' },
    extras: { title: 'Topping & Gọi thêm' },
  },
  names: {
    'Brown Sugar Milk Tea': 'Trà sữa Brown Sugar', 'Jasmin Milk Tea': 'Trà sữa Nhài', 'Royal Milk Tea': 'Trà sữa Royal', 'Oolong Milk Tea': 'Trà sữa Ô long', 'Taro Dream Milk Tea': 'Trà sữa Taro Dream', 'Golden Caramel Milk Tea': 'Trà sữa Golden Caramel', 'Lovely Strawberry Milk Tea': 'Trà sữa Lovely Strawberry', 'Mango Paradise Milk Tea': 'Trà sữa Mango Paradise', 'Matcha Milk Tea': 'Trà sữa Matcha', 'Roasted Oolong Cookie Milk Tea': 'Trà sữa Roasted Oolong Cookie',
    'Erdbeere': 'Dâu tây', 'Erdbeer-Orange': 'Dâu – Cam', 'Blaubeere': 'Việt quất', 'Litschi-Himbeere': 'Vải – Mâm xôi', 'Guave-Pfirsich': 'Ổi – Đào', 'Pfirsich': 'Đào', 'Mango-Maracuja': 'Xoài – Chanh dây', 'Zitrone-Honig': 'Chanh – Mật ong', 'Kiwi-Apfel': 'Kiwi – Táo',
    'Matcha Mango': 'Matcha Xoài', 'Matcha Erdbeer': 'Matcha Dâu', 'Karamell Matcha Latte': 'Matcha Latte Caramel', 'Matcha Blaubeer': 'Matcha Việt quất', 'Matcha Brown Sugar': 'Matcha Đường đen',
    'Biscoff Kaffee': 'Cà phê Biscoff', 'Tiraminsu Matcha': 'Matcha Tiramisu', 'Tiraminsu Kaffee': 'Cà phê Tiramisu',
    'Taro Latte': 'Latte Khoai môn', 'Taro Kokos Latte': 'Latte Khoai môn Dừa', 'Mango Latte': 'Latte Xoài', 'Mango Kokos Latte': 'Latte Xoài Dừa', 'Oreo Schoko Shake': 'Shake Socola Oreo', 'Kokos Latte': 'Latte Dừa', 'Taro Matcha Cream': 'Taro Matcha Cream', 'Schoko Erdbeer Shake': 'Shake Socola Dâu',
    'Maki Avocado · 8 Stk.': 'Maki bơ · 8 miếng', 'Maki Gurke · 8 Stk.': 'Maki dưa leo · 8 miếng', 'Maki Lachs · 8 Stk.': 'Maki cá hồi · 8 miếng',
    'Maki Avocado, Gurke · 16 Stk.': 'Maki bơ, dưa leo · 16 miếng', 'Maki Avocado, Lachs · 16 Stk.': 'Maki bơ, cá hồi · 16 miếng', 'Maki Gurke, Lachs · 16 Stk.': 'Maki dưa leo, cá hồi · 16 miếng',
    'Inside-Out Lachs, Avocado, Käse, Sesam · 8 Stk.': 'Inside-out cá hồi, bơ, phô mai, mè · 8 miếng',
    'Inside-Out Lachs, Gurke, Käse, Sesam · 8 Stk.': 'Inside-out cá hồi, dưa leo, phô mai, mè · 8 miếng',
    'Inside-Out gekochter Lachs, Gurke, geröstete Zwiebeln, Sesam · 8 Stk.': 'Inside-out cá hồi chín, dưa leo, hành phi, mè · 8 miếng',
    'Inside-Out gekochter Thunfisch, geröstete Zwiebeln, Sesam · 8 Stk.': 'Inside-out cá ngừ chín, hành phi, mè · 8 miếng',
    'Inside-Out Avocado, Sesam · 8 Stk.': 'Inside-out bơ, mè · 8 miếng', 'Inside-Out Gurke, Sesam · 8 Stk.': 'Inside-out dưa leo, mè · 8 miếng',
    'Inside-Out Gurke, Avocado, Rucola, Karotte · 8 Stk.': 'Inside-out dưa leo, bơ, rau rocket, cà rốt · 8 miếng',
    'Futo Lachs, Avocado, Gurke · 5 Stk.': 'Futo cá hồi, bơ, dưa leo · 5 miếng', 'Futo Lachs, Avocado · 5 Stk.': 'Futo cá hồi, bơ · 5 miếng',
    'Omelette': 'Trứng cuộn (Omelette)', 'Sake': 'Sake (cá hồi)', 'Ebi': 'Ebi (tôm)',
    'Mango Bingsu': 'Bingsu Xoài', 'Erdbeer Bingsu': 'Bingsu Dâu', 'Brown Sugar with Tapioka Bingsu': 'Bingsu Đường đen trân châu', 'Schoko Oreo Bingsu': 'Bingsu Socola Oreo', 'Honigmelone Bingsu': 'Bingsu Dưa lưới', 'Matcha Bingsu': 'Bingsu Matcha',
    'Erdbeer Joghurt': 'Sữa chua Dâu', 'Mango Joghurt': 'Sữa chua Xoài', 'Litchi Joghurt': 'Sữa chua Vải', 'Blaubeer Joghurt': 'Sữa chua Việt quất',
    'Eiskaffee mit Milch': 'Cà phê đá sữa tươi', 'Caramel Kaffee Latte': 'Latte Cà phê Caramel', 'Vietnamesischer Kaffee': 'Cà phê Việt Nam', 'Rose Tea': 'Trà hoa hồng', 'Jasmin Tea': 'Trà nhài', 'Oolong Tea': 'Trà Ô long', 'Ingwer Orangen Tea': 'Trà Gừng Cam',
    'Chicken Banh Mi': 'Bánh mì Gà', 'Pork Banh Mi': 'Bánh mì Thịt heo', 'Veggie Banh Mi': 'Bánh mì Chay', 'Mix Banh Mi': 'Bánh mì Thập cẩm',
    'Wasser': 'Nước suối', 'Saft Drink': 'Nước ép', 'Jelly Drink': 'Nước thạch', 'Soja-Milch': 'Sữa đậu nành', 'Mandel-Milch': 'Sữa hạnh nhân', 'Cream Cheese': 'Kem phô mai', 'Creme Brulee': 'Kem Crème brûlée', 'Matcha Creme': 'Kem Matcha', 'Brown Sugar Tapioka': 'Trân châu đường đen',
    'Litchi Boba': 'Boba vải', 'Erdbeer Boba': 'Boba dâu', 'Blaubeer Boba': 'Boba việt quất', 'Maracuja Boba': 'Boba chanh dây', 'Wassermelone Boba': 'Boba dưa hấu', 'Honigmelone Boba': 'Boba dưa lưới', 'Litchi Jelly': 'Thạch vải',
  },
  descriptions: {
    '2× Nigiri Lachs, 1× Futo Lachs-Avocado': '2× nigiri cá hồi, 1× futo cá hồi – bơ',
    '1× Nigiri Inagi, 1× Nigiri Avocado, 4× IO Avocado-Gurke, 4× IO Mango-Paprika': '1× nigiri inari, 1× nigiri bơ, 4× inside-out bơ – dưa leo, 4× inside-out xoài – ớt chuông',
    'Mit Kondensmilch': 'Với sữa đặc',
    'Gegrilltes Hähnchenfleisch, hausgemachte Pate, Karotte, Koriander, Kohlrabi, Gurke, Mayonnaise, hausgemachte Sauce': 'Gà nướng, pa-tê nhà làm, cà rốt, ngò, su hào, dưa leo, sốt mayonnaise, nước sốt nhà làm',
    'Mariniertes Schweinefleisch, hausgemachte Pate, Karotte, Koriander, Kohlrabi, Gurke, Xa Xiu Sauce, hausgemachte Sauce': 'Thịt heo ướp, pa-tê nhà làm, cà rốt, ngò, su hào, dưa leo, sốt xá xíu, nước sốt nhà làm',
    'Geräucherter Tofu, Karotte, Koriander, Kohlrabi, Gurke, Mayonnaise, hausgemachte Sauce': 'Đậu hũ xông khói, cà rốt, ngò, su hào, dưa leo, sốt mayonnaise, nước sốt nhà làm',
    'Mariniertes Schweinefleisch, gegrilltes Hähnchenfleisch, hausgemachte Pate, Karotte, Koriander, Kohlrabi, Gurke, Mayonnaise, hausgemachte Sauce': 'Thịt heo ướp, gà nướng, pa-tê nhà làm, cà rốt, ngò, su hào, dưa leo, sốt mayonnaise, nước sốt nhà làm',
  },
  photoAlts: {
    milchtee: 'Trà sữa đường nâu với trân châu trong ly MONOCHA',
    eistee: 'Trà trái cây màu cam trong ly MONOCHA',
    matcha: 'Hai ly matcha xanh đặt cạnh nhau',
    winter: 'Biscoff Latte với bánh quy và caramel',
    latte: 'Taro Matcha Cream màu tím và xanh lá',
    sushi: 'Maki cá hồi trên thớt gỗ, phía sau là ly MONOCHA',
    bowls: 'Poke bowl với xà lách và rau củ',
    kaffee: 'Cà phê được rót vào ly sữa đá',
    'banh-mi': 'Hai ổ bánh mì trên thớt gỗ',
    extras: 'Trà sữa với nhiều trân châu',
  },
};

const text: Partial<Record<Lang, MenuText>> = { en, vi };
/** The name of a menu item in a language (German menu name in, label out). */
export const itemName = (lang: Lang, name: string) => text[lang]?.names[name] ?? name;
export const itemDescription = (lang: Lang, description?: string) => description && (text[lang]?.descriptions[description] ?? description);
export const groupText = (lang: Lang, group: { id: string; title: string; size?: string; intro?: string }) => {
  const own = text[lang]?.groups[group.id];
  return { title: own?.title ?? group.title, size: own?.size ?? group.size, intro: own?.intro ?? group.intro };
};
/** Alt text of a menu section photo (German alt from menuPhotos in, label out). */
export const photoAlt = (lang: Lang, id: string, alt: string) => text[lang]?.photoAlts[id] ?? alt;
