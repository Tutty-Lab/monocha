import type { Lang } from '../i18n';
import type { BlogPost } from '../blogData';

/* English and Vietnamese versions of the blog posts in blogData.ts, keyed by slug.
   Slug, image, related page and sources stay the German post's. */
export type PostText = Pick<BlogPost, 'title' | 'metaTitle' | 'description' | 'alt' | 'category' | 'sections' | 'relatedLabel'>;

const en: Record<string, PostText> = {
  'bubble-tea-heidenheim': {
    title: 'Bubble Tea in Heidenheim: Flavours, Toppings and Prices',
    metaTitle: 'Bubble Tea in Heidenheim: Flavours & Prices | MONOCHA',
    description: 'Where to get bubble tea in Heidenheim? Every milk tea and fruit tea at MONOCHA in the Schloss Arkaden, with toppings, sizes, prices and ordering tips.',
    alt: 'Bubble tea and matcha in MONOCHA cups against a lavender background',
    category: 'Bubble Tea',
    sections: [
      {
        heading: 'Bubble tea in Heidenheim: where to find us',
        paragraphs: [
          'You will find bubble tea in Heidenheim at MONOCHA in the Schloss Arkaden, Karlstraße 12, right in the town centre. We are open Monday to Saturday from 9:30 am to 7 pm. You can drink your bubble tea with us or order it to take away, for example while you shop in the centre.',
          'Our menu has twenty bubble teas: ten creamy milk teas and ten fruity fruit teas. On top of that there are matcha drinks, lattes and seasonal specials such as our Golden Winter range.',
        ],
      },
      {
        heading: 'Milk tea: creamy and classic',
        paragraphs: [
          'Milk tea is the best-known kind of bubble tea. Black, jasmine or oolong tea is mixed with milk and served over ice. Our milk teas are Brown Sugar, Jasmine, Royal, Oolong, Taro Dream, Golden Caramel, Lovely Strawberry, Mango Paradise and Matcha Milk Tea for €4.00 (M) or €5.00 (L), plus Roasted Oolong Cookie for €4.50 / €5.50.',
          'For your first cup we recommend Brown Sugar Milk Tea: dark sugar syrup streaked down the cup, tapioca pearls and milk. If you like it floral, take Jasmine Milk Tea; if you like it sweet and nutty, Taro Dream.',
        ],
      },
      {
        heading: 'Fruit tea: fresh and dairy-free',
        paragraphs: [
          'Fruit teas are iced teas with fruit and no milk, light and refreshing. At MONOCHA there is strawberry, strawberry orange, Tropical Blue, blueberry, lychee raspberry, guava peach, peach, mango passion fruit, lemon honey and kiwi apple for €4.00 (M) or €4.50 (L).',
          'Fruit teas go especially well with popping boba, little balls filled with fruit juice that burst when you bite them. Our tip: mango passion fruit with passion fruit boba.',
        ],
      },
      {
        heading: 'Toppings: pearls, jelly and popping boba',
        paragraphs: [
          'Every topping is €0.50 extra. You can choose brown sugar tapioca, cream cheese, crème brûlée, matcha cream, lychee jelly and popping boba in lychee, strawberry, blueberry, passion fruit, watermelon and honeydew melon.',
          'Instead of cow’s milk you can have your milk tea with soy or almond milk for €0.50 extra. If you have allergies, please ask our team about the exact ingredients before you order.',
        ],
      },
      {
        heading: 'How to order your first bubble tea',
        paragraphs: [
          'First choose the base, milk tea or fruit tea, then the size, M or L, and finally one or more toppings. Our team is happy to help if you are unsure. Hungry as well? MONOCHA also serves sushi, poke bowls and bánh mì.',
        ],
      },
    ],
    relatedLabel: 'All bubble teas with photos and prices',
  },
  'matcha-heidenheim': {
    title: 'Matcha in Heidenheim: Matcha Latte, Mango, Strawberry and More',
    metaTitle: 'Matcha in Heidenheim: Latte, Mango & More | MONOCHA',
    description: 'Matcha latte in Heidenheim: what makes matcha special, which matcha drinks MONOCHA serves in the Schloss Arkaden and which one suits you.',
    alt: 'Two matcha drinks with cream at MONOCHA',
    category: 'Matcha',
    sections: [
      {
        heading: 'What is matcha?',
        paragraphs: [
          'Matcha is finely ground green tea from Japan. Unlike a brewed tea, the powder is whisked and drunk whole. That makes matcha taste more intense, slightly bitter and grassy, with a gentle sweetness once milk is added.',
          'Matcha naturally contains caffeine. How much is in your drink depends on the amount of powder and how it is prepared.',
        ],
      },
      {
        heading: 'Matcha drinks at MONOCHA in Heidenheim',
        paragraphs: [
          'At MONOCHA in the Schloss Arkaden there are six matcha drinks for €5.00 (M) or €5.50 (L): matcha latte, mango matcha, strawberry matcha, caramel matcha latte, blueberry matcha and brown sugar matcha. There is also matcha milk tea, Taro Matcha Cream and matcha bingsu.',
          'Our matcha drinks are served in layers: fruit or syrup at the bottom, milk above it and the whisked matcha on top. Give it a stir before you drink and the layers come together.',
        ],
      },
      {
        heading: 'Which matcha suits you?',
        paragraphs: [
          'To get to know matcha, a matcha latte is the best choice: just matcha and milk, nothing to distract. If you like it fruity, take mango or strawberry matcha; the fruit softens the bitter note. For something sweet and caramelly, try the caramel matcha latte or brown sugar matcha with tapioca pearls.',
          'In winter there is also tiramisu matcha with mascarpone cream and Biscoff matcha with caramel biscuit.',
        ],
      },
      {
        heading: 'Matcha with plant-based milk',
        paragraphs: [
          'You can have any matcha drink with soy or almond milk for €0.50 extra. If you have allergies or intolerances, please ask about the ingredients before you order.',
        ],
      },
    ],
    relatedLabel: 'All matcha drinks with photos and prices',
  },
  'sushi-heidenheim': {
    title: 'Sushi in Heidenheim: Maki, Inside-Out Rolls, Sushi Boxes and Poke Bowls',
    metaTitle: 'Sushi in Heidenheim: Maki, Boxes & Bowls | MONOCHA',
    description: 'Sushi in Heidenheim at MONOCHA in the Schloss Arkaden: maki from €3.50, inside-out rolls, futo, sushi boxes and poke bowls, vegetarian or with salmon.',
    alt: 'Sushi, poke bowls and drinks on a MONOCHA table',
    category: 'Sushi',
    sections: [
      {
        heading: 'Sushi in Heidenheim: fresh in the Schloss Arkaden',
        paragraphs: [
          'Besides bubble tea and matcha, MONOCHA in the Schloss Arkaden also serves sushi and poke bowls. Everything is made fresh and is also available to take away, ideal for a lunch break or an evening at home.',
        ],
      },
      {
        heading: 'Maki: the easy way in',
        paragraphs: [
          'Maki are thin rolls with nori on the outside. We have avocado maki (€3.90), cucumber maki (€3.50) and salmon maki (€4.50) with 8 pieces each, plus mixed plates of 16 pieces: avocado and cucumber (€6.90), avocado and salmon (€7.90) or cucumber and salmon (€7.50).',
        ],
      },
      {
        heading: 'Inside-out and futo',
        paragraphs: [
          'In inside-out rolls the rice is on the outside, usually with sesame. The menu has rolls with salmon, avocado and cheese, with cooked salmon or tuna and crispy onions, and vegetarian rolls with avocado, cucumber, rocket and carrot, 8 pieces each from €6.50.',
          'Futo are thick rolls with several fillings, for example salmon, avocado and cucumber for €7.90 (5 pieces).',
        ],
      },
      {
        heading: 'Sushi boxes and poke bowls',
        paragraphs: [
          'If you cannot decide, take a box: Box 17 with two salmon nigiri and futo for €10.90, or the vegetarian Box 18 with inari, avocado nigiri and inside-out rolls for €8.90.',
          'Our poke bowls, omelette (€8.90), sake with salmon and ebi with prawns (€10.90 each), come with sushi rice, avocado, corn, cucumber, bell pepper, ginger and salad, plus teriyaki or cocktail sauce.',
        ],
      },
      {
        heading: 'Sushi without raw fish',
        paragraphs: [
          'Sushi does not have to be raw. Avocado and cucumber maki, the vegetarian inside-out rolls, the omelette bowl and Box 18 contain no fish at all, and the rolls with salmon or tuna are cooked. If you have allergies, please ask our team about the ingredients.',
        ],
      },
    ],
    relatedLabel: 'All sushi and poke bowls with photos and prices',
  },
  'vietnamesischer-kaffee': {
    title: 'Vietnamese Coffee: What Is Cà Phê Sữa Đá?',
    description: 'Vietnamese coffee with condensed milk explained: its origin, flavour and preparation, and where you can drink cà phê sữa đá in Heidenheim.',
    alt: 'Coffee with a phin filter and tiramisu coffee against a lavender background',
    category: 'Coffee',
    sections: [
      {
        heading: 'Coffee with condensed milk: a classic from Vietnam',
        paragraphs: [
          'Vietnam is one of the largest coffee producers in the world. The country’s best-known coffee is cà phê sữa đá: strong, dark-roasted coffee with sweetened condensed milk, served over ice. Condensed milk was used in the past because fresh milk was hard to come by, and it is still an essential part of the drink today.',
        ],
      },
      {
        heading: 'What does Vietnamese coffee taste like?',
        paragraphs: [
          'Intense, sweet and creamy. The coffee is stronger than a latte; the condensed milk rounds off the bitterness and adds a caramel-like sweetness. Over ice it becomes a refreshing iced coffee that has its fans even in winter.',
          'Traditionally the coffee drips slowly through a small metal filter, the phin, straight onto the condensed milk in the glass.',
        ],
      },
      {
        heading: 'Vietnamese coffee in Heidenheim',
        paragraphs: [
          'At MONOCHA in the Schloss Arkaden you get Vietnamese coffee with condensed milk for €4.00. If you prefer it milder, choose iced coffee with milk or caramel coffee latte for €4.50 each. In winter there is also Biscoff coffee and tiramisu coffee.',
          'Every coffee is also available to take away, Monday to Saturday from 9:30 am to 7 pm.',
        ],
      },
      {
        heading: 'Coffee, or bubble tea instead?',
        paragraphs: [
          'If you like caffeine but fancy something different, try a matcha latte or a milk tea made with black tea. Our fruit teas contain no coffee at all.',
        ],
      },
    ],
    relatedLabel: 'All coffees with photos and prices',
  },
  'matcha-oder-kaffee': {
    title: 'Matcha or Coffee: Which Suits Your Taste?',
    description: 'Matcha and coffee differ in how they are made and how they taste. An easy introduction for your next drink at MONOCHA.',
    alt: 'Two green matcha drinks in glasses on a tray',
    category: 'Drinks explained',
    sections: [
      {
        heading: 'Two drinks, each with its own character',
        paragraphs: [
          'You are choosing a drink and fancy both: a familiar coffee or something green in the glass. Matcha and coffee cannot simply be sorted into better or worse. They differ mainly in what they are made from, how they are prepared and which flavours they bring. So a different question helps you decide: what would you like to taste right now?',
          'At MONOCHA, matcha and coffee are both part of the drinks menu. This article explains the general differences. Which preparations, sizes and flavours are currently available, the team will tell you directly. And your choice at the counter does not have to be forever: coffee today and matcha next time is just as good an order as the other way round.',
        ],
      },
      {
        heading: 'How matcha differs from brewed tea',
        paragraphs: [
          'Matcha is finely ground green tea. In a classic infusion, tea leaves steep in water and are then removed. With matcha, the powder is dispersed in the liquid; the ground tea stays part of the drink. That gives a different feel in the mouth from a clear infusion.',
          'Matcha can show plant-like, bitter and umami notes. How strongly they come through depends, among other things, on the tea, its ratio to the liquid and the preparation. Milk or other added ingredients change the impression too. A bright green colour alone does not tell you how a finished drink will taste.',
        ],
      },
      {
        heading: 'Why coffee tastes different',
        paragraphs: [
          'Coffee is made from roasted coffee beans. During brewing, soluble compounds are extracted with water. The roast, the grind and the brewing method all affect the result. Coffee can taste nutty, chocolatey, fruity or bitter, for example; not every coffee has the same pronounced bitterness.',
          'Here too, preparation makes a difference. A drink with milk feels different from a black coffee. Temperature, strength and other ingredients play a part as well. If you always choose the same drink, you can ask for a different direction on your next visit without giving up your whole routine.',
        ],
      },
      {
        heading: 'Choose by taste, not by promises',
        paragraphs: [
          'Both matcha and coffee naturally contain caffeine. How much is in your drink depends on the amount and the preparation. Sweeping claims such as gentler, healthier or better for everyone do little to help with an actual choice. If you need to avoid caffeine or are sensitive to it, work out the right drink for you separately.',
          'For a first taste, on the other hand, you can think about it quite practically: would you like roasted flavours, or rather the character of green tea? A familiar drink or a new direction? Also ask about ingredients if you need to consider allergies or intolerances. They cannot be reliably read from a drink’s colour or look.',
        ],
      },
      {
        heading: 'Your next sip at MONOCHA',
        paragraphs: [
          'A drink can be the whole visit or the start of a meal together. Matcha and coffee fit different moments of the day, without that having to become a fixed rule. Let your taste decide and ask the team about the current selection. You can get your bearings in our drinks menu beforehand.',
        ],
      },
    ],
    relatedLabel: 'Discover matcha at MONOCHA',
  },
  'was-ist-bubble-tea': {
    title: 'What Is Bubble Tea? Pearls, Milk Tea and Fruit Tea Explained',
    metaTitle: 'What Is Bubble Tea? Pearls & Flavours | MONOCHA',
    description: 'Where does bubble tea come from, what are tapioca pearls and popping boba, and how do milk tea and fruit tea differ? A guide by MONOCHA in Heidenheim.',
    alt: 'Mango matcha in a MONOCHA cup against a lavender background',
    category: 'Bubble Tea',
    sections: [
      {
        heading: 'Tea with pearls: the classic from Taiwan',
        paragraphs: [
          'Bubble tea, also called boba tea, was created in Taiwan in the 1980s. The basic idea is simple: tea is mixed with milk or fruit syrup, ice and toppings and drunk through a wide straw that the pearls fit through too.',
          'Today bubble tea is found all over the world, and in Heidenheim at MONOCHA in the Schloss Arkaden, for example. Our menu has ten milk teas and ten fruit teas, plus matcha drinks.',
        ],
      },
      {
        heading: 'Tapioca pearls, jelly and popping boba',
        paragraphs: [
          'Tapioca pearls are made from cassava starch and cooked until they are soft and slightly chewy. In brown sugar syrup they get their dark colour and caramel sweetness. At MONOCHA we cook our pearls ourselves.',
          'Popping boba are little balls of liquid fruit juice that burst when you bite them, for example strawberry, mango, passion fruit or watermelon. Jelly, such as lychee jelly, is firmer and fruity. Every topping is €0.50 extra with us.',
        ],
      },
      {
        heading: 'Milk tea or fruit tea?',
        paragraphs: [
          'Milk tea is based on black, jasmine or oolong tea with milk. It tastes creamy; classics are Brown Sugar, Taro Dream and Royal Milk Tea. Soy or almond milk is available on request.',
          'Fruit tea is an iced tea with fruit and no milk, light and refreshing. Popular choices are mango passion fruit, lychee raspberry and Tropical Blue. If you like both, try matcha bubble tea with pearls.',
        ],
      },
      {
        heading: 'Try bubble tea in Heidenheim',
        paragraphs: [
          'At MONOCHA you get bubble tea in M and L from €4.00, Monday to Saturday from 9:30 am to 7 pm in the Schloss Arkaden, Karlstraße 12. Sushi and poke bowls go well with it.',
          'If you have allergies or intolerances, please ask our team about the ingredients before you order.',
        ],
      },
    ],
    relatedLabel: 'Discover bubble tea at MONOCHA',
  },
};

const vi: Record<string, PostText> = {
  'bubble-tea-heidenheim': {
    title: 'Bubble Tea tại Heidenheim: Các vị, topping và giá',
    description: 'Uống bubble tea ở đâu tại Heidenheim? Toàn bộ trà sữa và trà trái cây của MONOCHA trong Schloss Arkaden, kèm topping, size, giá và mẹo gọi món.',
    alt: 'Bubble tea và matcha trong ly MONOCHA trên nền tím oải hương',
    category: 'Bubble Tea',
    sections: [
      {
        heading: 'Bubble tea tại Heidenheim: tìm chúng tôi ở đâu',
        paragraphs: [
          'Bubble tea tại Heidenheim có ở MONOCHA trong Schloss Arkaden, Karlstraße 12, ngay trung tâm thành phố. Quán mở cửa từ thứ Hai đến thứ Bảy, 09:30 – 19:00. Bạn có thể uống tại quán hoặc mua mang đi, chẳng hạn khi đi dạo mua sắm trong trung tâm.',
          'Thực đơn có hai mươi loại bubble tea: mười loại trà sữa béo ngậy và mười loại trà trái cây. Ngoài ra còn có các món matcha, latte và đồ uống theo mùa như dòng Golden Winter.',
        ],
      },
      {
        heading: 'Trà sữa: béo ngậy và kinh điển',
        paragraphs: [
          'Trà sữa là dạng bubble tea quen thuộc nhất. Trà đen, trà nhài hoặc trà ô long được pha với sữa và thêm đá. Trà sữa của chúng tôi gồm Brown Sugar, Nhài, Royal, Ô long, Taro Dream, Golden Caramel, Lovely Strawberry, Mango Paradise và trà sữa Matcha giá 4,00 € (M) hoặc 5,00 € (L), thêm Roasted Oolong Cookie giá 4,50 / 5,50 €.',
          'Lần đầu thử, chúng tôi gợi ý trà sữa Brown Sugar: siro đường đen loang trên thành ly, trân châu và sữa. Thích hương hoa thì chọn trà sữa Nhài, thích vị ngọt bùi thì chọn Taro Dream.',
        ],
      },
      {
        heading: 'Trà trái cây: tươi mát, không sữa',
        paragraphs: [
          'Trà trái cây là trà đá với trái cây, không có sữa, nhẹ nhàng và giải khát. MONOCHA có dâu, dâu – cam, Tropical Blue, việt quất, vải – mâm xôi, ổi – đào, đào, xoài – chanh dây, chanh – mật ong và kiwi – táo, giá 4,00 € (M) hoặc 4,50 € (L).',
          'Trà trái cây đặc biệt hợp với boba nổ, những viên nhỏ chứa nước trái cây vỡ ra khi cắn. Gợi ý của chúng tôi: xoài – chanh dây với boba chanh dây.',
        ],
      },
      {
        heading: 'Topping: trân châu, thạch và boba nổ',
        paragraphs: [
          'Mỗi topping thêm 0,50 €. Bạn có thể chọn trân châu đường đen, kem phô mai, kem crème brûlée, kem matcha, thạch vải và boba nổ vị vải, dâu, việt quất, chanh dây, dưa hấu và dưa lưới.',
          'Thay sữa bò, bạn có thể đổi sang sữa đậu nành hoặc sữa hạnh nhân với giá thêm 0,50 €. Nếu bạn bị dị ứng, vui lòng hỏi nhân viên về thành phần chính xác trước khi gọi món.',
        ],
      },
      {
        heading: 'Cách gọi ly bubble tea đầu tiên',
        paragraphs: [
          'Đầu tiên chọn loại nền, trà sữa hay trà trái cây, sau đó chọn size M hoặc L, cuối cùng là một hay nhiều topping. Nếu còn phân vân, đội ngũ của chúng tôi luôn sẵn lòng giúp. Đói bụng? MONOCHA còn có sushi, poke bowl và bánh mì.',
        ],
      },
    ],
    relatedLabel: 'Tất cả bubble tea kèm hình và giá',
  },
  'matcha-heidenheim': {
    title: 'Matcha tại Heidenheim: Matcha Latte, Xoài, Dâu và nhiều hơn nữa',
    metaTitle: 'Matcha tại Heidenheim: Latte, Xoài, Dâu | MONOCHA',
    description: 'Matcha latte tại Heidenheim: matcha có gì đặc biệt, MONOCHA trong Schloss Arkaden có những đồ uống matcha nào và loại nào hợp với bạn.',
    alt: 'Hai ly matcha phủ kem tại MONOCHA',
    category: 'Matcha',
    sections: [
      {
        heading: 'Matcha là gì?',
        paragraphs: [
          'Matcha là trà xanh Nhật Bản được nghiền thật mịn. Khác với trà ủ, bột matcha được đánh tan và uống trọn. Vì thế matcha có vị đậm hơn, hơi chát và thơm mùi cỏ non, ngọt dịu khi thêm sữa.',
          'Matcha tự nhiên có chứa caffeine. Lượng caffeine trong ly của bạn tùy vào lượng bột và cách pha.',
        ],
      },
      {
        heading: 'Đồ uống matcha tại MONOCHA ở Heidenheim',
        paragraphs: [
          'Tại MONOCHA trong Schloss Arkaden có sáu loại matcha giá 5,00 € (M) hoặc 5,50 € (L): matcha latte, matcha xoài, matcha dâu, matcha latte caramel, matcha việt quất và matcha đường đen. Ngoài ra còn có trà sữa matcha, Taro Matcha Cream và bingsu matcha.',
          'Đồ uống matcha của chúng tôi được rót thành lớp: dưới cùng là trái cây hoặc siro, giữa là sữa và trên cùng là matcha vừa đánh. Khuấy đều trước khi uống để các lớp hòa vào nhau.',
        ],
      },
      {
        heading: 'Loại matcha nào hợp với bạn?',
        paragraphs: [
          'Để làm quen, matcha latte là lựa chọn tốt nhất: chỉ có matcha và sữa, không gì lấn át. Thích vị trái cây thì chọn matcha xoài hoặc matcha dâu, trái cây làm dịu vị chát. Muốn ngọt vị caramel thì thử matcha latte caramel hoặc matcha đường đen với trân châu.',
          'Vào mùa đông còn có matcha tiramisu với kem mascarpone và matcha Biscoff với bánh quy caramel.',
        ],
      },
      {
        heading: 'Matcha với sữa thực vật',
        paragraphs: [
          'Mọi đồ uống matcha đều có thể đổi sang sữa đậu nành hoặc sữa hạnh nhân với giá thêm 0,50 €. Nếu bạn bị dị ứng hoặc không dung nạp thực phẩm, vui lòng hỏi về thành phần trước khi gọi món.',
        ],
      },
    ],
    relatedLabel: 'Tất cả đồ uống matcha kèm hình và giá',
  },
  'sushi-heidenheim': {
    title: 'Sushi tại Heidenheim: Maki, Inside-Out, Hộp sushi và Poke Bowl',
    metaTitle: 'Sushi tại Heidenheim: Maki, Hộp sushi, Bowl | MONOCHA',
    description: 'Sushi tại Heidenheim ở MONOCHA trong Schloss Arkaden: maki từ 3,50 €, inside-out, futo, hộp sushi và poke bowl, món chay hoặc với cá hồi, có bán mang đi.',
    alt: 'Sushi, poke bowl và đồ uống trên bàn MONOCHA',
    category: 'Sushi',
    sections: [
      {
        heading: 'Sushi tại Heidenheim: làm tươi trong Schloss Arkaden',
        paragraphs: [
          'Bên cạnh bubble tea và matcha, MONOCHA trong Schloss Arkaden còn có sushi và poke bowl. Món nào cũng được làm tươi và có thể mang đi, rất tiện cho giờ nghỉ trưa hay bữa tối ở nhà.',
        ],
      },
      {
        heading: 'Maki: dễ ăn cho lần đầu',
        paragraphs: [
          'Maki là cuộn nhỏ với rong biển bên ngoài. Quán có maki bơ (3,90 €), maki dưa leo (3,50 €) và maki cá hồi (4,50 €), mỗi phần 8 miếng, cùng đĩa thập cẩm 16 miếng: bơ và dưa leo (6,90 €), bơ và cá hồi (7,90 €) hoặc dưa leo và cá hồi (7,50 €).',
        ],
      },
      {
        heading: 'Inside-out và futo',
        paragraphs: [
          'Với cuộn inside-out, cơm nằm bên ngoài, thường rắc mè. Thực đơn có cuộn cá hồi, bơ và phô mai, cuộn cá hồi hoặc cá ngừ chín với hành phi, và cuộn chay với bơ, dưa leo, rau rocket và cà rốt, mỗi phần 8 miếng, giá từ 6,50 €.',
          'Futo là cuộn to với nhiều nhân, ví dụ cá hồi, bơ và dưa leo giá 7,90 € (5 miếng).',
        ],
      },
      {
        heading: 'Hộp sushi và poke bowl',
        paragraphs: [
          'Nếu không muốn phải chọn, hãy lấy một hộp: Box 17 với hai nigiri cá hồi và futo giá 10,90 €, hoặc Box 18 chay với inari, nigiri bơ và inside-out giá 8,90 €.',
          'Poke bowl của chúng tôi, trứng cuộn (8,90 €), sake với cá hồi và ebi với tôm (mỗi loại 10,90 €), gồm cơm sushi, bơ, bắp, dưa leo, ớt chuông, gừng và xà lách, kèm sốt teriyaki hoặc sốt cocktail.',
        ],
      },
      {
        heading: 'Sushi không có cá sống',
        paragraphs: [
          'Sushi không nhất thiết phải sống. Maki bơ và dưa leo, các cuộn inside-out chay, bowl trứng cuộn và Box 18 hoàn toàn không có cá, còn các cuộn cá hồi hoặc cá ngừ chín đều đã được nấu chín. Nếu bạn bị dị ứng, vui lòng hỏi nhân viên về thành phần.',
        ],
      },
    ],
    relatedLabel: 'Tất cả sushi và poke bowl kèm hình và giá',
  },
  'vietnamesischer-kaffee': {
    title: 'Cà phê Việt Nam: Cà phê sữa đá là gì?',
    description: 'Giải thích về cà phê Việt Nam với sữa đặc: nguồn gốc, hương vị, cách pha và nơi bạn có thể uống cà phê sữa đá tại Heidenheim.',
    alt: 'Cà phê với phin và cà phê tiramisu trên nền tím oải hương',
    category: 'Cà phê',
    sections: [
      {
        heading: 'Cà phê sữa đặc: một thức uống kinh điển của Việt Nam',
        paragraphs: [
          'Việt Nam là một trong những nước sản xuất cà phê lớn nhất thế giới. Loại cà phê nổi tiếng nhất của Việt Nam là cà phê sữa đá: cà phê rang đậm, pha đặc với sữa đặc có đường, uống với đá. Ngày trước người ta dùng sữa đặc vì sữa tươi khó kiếm, và đến nay sữa đặc vẫn là thành phần không thể thiếu.',
        ],
      },
      {
        heading: 'Cà phê Việt Nam có vị thế nào?',
        paragraphs: [
          'Đậm, ngọt và béo. Cà phê mạnh hơn latte, sữa đặc làm dịu vị đắng và thêm vị ngọt như caramel. Thêm đá vào là thành ly cà phê đá mát lạnh, mùa đông cũng có người mê.',
          'Theo truyền thống, cà phê nhỏ giọt chậm qua một chiếc phin kim loại nhỏ, xuống thẳng lớp sữa đặc trong ly.',
        ],
      },
      {
        heading: 'Cà phê Việt Nam tại Heidenheim',
        paragraphs: [
          'Tại MONOCHA trong Schloss Arkaden, bạn có cà phê Việt Nam với sữa đặc giá 4,00 €. Thích nhẹ hơn thì chọn cà phê đá sữa tươi hoặc latte cà phê caramel, mỗi ly 4,50 €. Mùa đông còn có cà phê Biscoff và cà phê tiramisu.',
          'Mọi loại cà phê đều có thể mang đi, từ thứ Hai đến thứ Bảy, 09:30 – 19:00.',
        ],
      },
      {
        heading: 'Cà phê hay bubble tea?',
        paragraphs: [
          'Nếu bạn thích caffeine nhưng muốn đổi vị, hãy thử matcha latte hoặc trà sữa pha từ trà đen. Còn trà trái cây của chúng tôi thì hoàn toàn không có cà phê.',
        ],
      },
    ],
    relatedLabel: 'Tất cả cà phê kèm hình và giá',
  },
  'matcha-oder-kaffee': {
    title: 'Matcha hay cà phê: Loại nào hợp khẩu vị của bạn?',
    description: 'Matcha và cà phê khác nhau ở cách pha và hương vị. Phần giới thiệu dễ hiểu cho lần chọn đồ uống tiếp theo của bạn tại MONOCHA.',
    alt: 'Hai ly matcha xanh trên khay',
    category: 'Kiến thức đồ uống',
    sections: [
      {
        heading: 'Hai thức uống, mỗi loại một cá tính',
        paragraphs: [
          'Bạn đang chọn đồ uống và thèm cả hai: một ly cà phê quen thuộc hay một ly xanh mát. Matcha và cà phê không thể chia đơn giản thành tốt hơn hay kém hơn. Chúng khác nhau chủ yếu ở nguyên liệu, cách pha và hương vị mang lại. Vì vậy, một câu hỏi khác sẽ giúp bạn quyết định: lúc này bạn muốn nếm vị gì?',
          'Ở MONOCHA, cả matcha và cà phê đều có trong thực đơn đồ uống. Bài viết này giải thích những khác biệt chung. Hiện có những cách pha, size và hương vị nào, bạn hỏi trực tiếp nhân viên nhé. Và lựa chọn ở quầy đâu phải là mãi mãi: hôm nay cà phê, lần sau matcha cũng hay như ngược lại.',
        ],
      },
      {
        heading: 'Matcha khác trà ủ ở điểm nào',
        paragraphs: [
          'Matcha là trà xanh được nghiền thật mịn. Với cách ủ truyền thống, lá trà ngâm trong nước rồi được lọc bỏ. Với matcha, bột trà được hòa vào chất lỏng; trà nghiền vẫn nằm lại trong ly. Vì thế cảm giác trong miệng khác hẳn một ly trà ủ trong.',
          'Về hương vị, matcha có thể mang nốt thực vật, chát và umami. Các nốt này rõ đến đâu còn tùy vào loại trà, tỉ lệ với chất lỏng và cách pha. Sữa hay các thành phần khác cũng làm thay đổi cảm nhận. Nên chỉ nhìn màu xanh tươi thì chưa thể biết ly nước sẽ có vị thế nào.',
        ],
      },
      {
        heading: 'Vì sao cà phê có vị khác',
        paragraphs: [
          'Cà phê được làm từ hạt cà phê rang. Khi pha, nước chiết xuất các chất hòa tan từ bột cà phê. Mức rang, độ xay và cách pha đều ảnh hưởng đến kết quả. Cà phê có thể có vị hạt, socola, trái cây hay đắng; không phải loại cà phê nào cũng đắng gắt như nhau.',
          'Ở đây cách pha cũng tạo nên khác biệt. Một ly có sữa sẽ khác một ly cà phê đen. Nhiệt độ, độ đậm và các thành phần khác cũng góp phần. Nếu lúc nào bạn cũng gọi một món, lần tới hãy thử hỏi một hướng khác mà không cần bỏ hẳn thói quen của mình.',
        ],
      },
      {
        heading: 'Chọn theo khẩu vị, đừng theo lời hứa',
        paragraphs: [
          'Cả matcha và cà phê đều tự nhiên có caffeine. Lượng caffeine trong ly tùy vào lượng dùng và cách pha. Những lời khẳng định chung chung như nhẹ hơn, tốt cho sức khỏe hơn hay tốt hơn cho mọi người không giúp ích nhiều khi bạn thực sự chọn món. Nếu bạn cần tránh caffeine hoặc nhạy cảm với nó, hãy tìm hiểu riêng loại đồ uống phù hợp với mình.',
          'Còn để thử vị, bạn có thể nghĩ thật đơn giản: bạn muốn hương rang hay hương trà xanh? Một món quen thuộc hay một hướng mới? Hãy hỏi thêm về thành phần nếu bạn có dị ứng hoặc không dung nạp thực phẩm. Màu sắc và vẻ ngoài của ly nước không cho biết chắc chắn điều đó.',
        ],
      },
      {
        heading: 'Ngụm tiếp theo của bạn tại MONOCHA',
        paragraphs: [
          'Một ly nước có thể là cả buổi ghé quán, hoặc là khởi đầu của một bữa ăn cùng nhau. Matcha và cà phê hợp với những khoảnh khắc khác nhau trong ngày, mà không cần thành quy tắc cố định. Hãy để khẩu vị quyết định và hỏi nhân viên về các món hiện có. Bạn có thể xem trước thực đơn đồ uống của chúng tôi.',
        ],
      },
    ],
    relatedLabel: 'Khám phá matcha tại MONOCHA',
  },
  'was-ist-bubble-tea': {
    title: 'Bubble Tea là gì? Giải thích về trân châu, trà sữa và trà trái cây',
    metaTitle: 'Bubble Tea là gì? Trân châu & các loại trà | MONOCHA',
    description: 'Bubble tea có nguồn gốc từ đâu, trân châu và boba nổ là gì, trà sữa khác trà trái cây thế nào? Hướng dẫn từ MONOCHA ở Heidenheim.',
    alt: 'Matcha xoài trong ly MONOCHA trên nền tím oải hương',
    category: 'Bubble Tea',
    sections: [
      {
        heading: 'Trà với trân châu: thức uống kinh điển từ Đài Loan',
        paragraphs: [
          'Bubble tea, còn gọi là trà sữa trân châu hay boba tea, ra đời ở Đài Loan vào những năm 1980. Ý tưởng rất đơn giản: trà được pha với sữa hoặc siro trái cây, đá và topping, uống bằng ống hút to để hút được cả trân châu.',
          'Ngày nay bubble tea có mặt khắp thế giới, ở Heidenheim thì có MONOCHA trong Schloss Arkaden. Thực đơn của chúng tôi có mười loại trà sữa và mười loại trà trái cây, cùng các món matcha.',
        ],
      },
      {
        heading: 'Trân châu, thạch và boba nổ',
        paragraphs: [
          'Trân châu được làm từ bột sắn và nấu đến khi mềm, hơi dai. Ngâm trong siro đường đen, trân châu có màu sẫm và vị ngọt như caramel. Ở MONOCHA, chúng tôi tự nấu trân châu.',
          'Boba nổ là những viên nhỏ chứa nước trái cây, vỡ ra khi cắn, ví dụ vị dâu, xoài, chanh dây hay dưa hấu. Thạch, như thạch vải, thì chắc hơn và có vị trái cây. Mỗi topping ở quán thêm 0,50 €.',
        ],
      },
      {
        heading: 'Trà sữa hay trà trái cây?',
        paragraphs: [
          'Trà sữa được pha từ trà đen, trà nhài hoặc trà ô long với sữa, vị béo ngậy; các món kinh điển là Brown Sugar, Taro Dream hay trà sữa Royal. Bạn có thể đổi sang sữa đậu nành hoặc sữa hạnh nhân.',
          'Trà trái cây là trà đá với trái cây, không sữa, nhẹ nhàng và giải khát. Được ưa chuộng là xoài – chanh dây, vải – mâm xôi hay Tropical Blue. Thích cả hai thì thử matcha bubble tea với trân châu.',
        ],
      },
      {
        heading: 'Thử bubble tea tại Heidenheim',
        paragraphs: [
          'Tại MONOCHA, bubble tea có size M và L, giá từ 4,00 €, mở cửa từ thứ Hai đến thứ Bảy, 09:30 – 19:00 trong Schloss Arkaden, Karlstraße 12. Ăn kèm sushi và poke bowl cũng rất hợp.',
          'Nếu bạn bị dị ứng hoặc không dung nạp thực phẩm, vui lòng hỏi nhân viên về thành phần trước khi gọi món.',
        ],
      },
    ],
    relatedLabel: 'Khám phá bubble tea tại MONOCHA',
  },
};

export const postText: Partial<Record<Lang, Record<string, PostText>>> = { en, vi };
