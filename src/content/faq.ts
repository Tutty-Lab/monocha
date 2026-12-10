import type { Lang } from '../i18n';

/* Local FAQ above the footer on every page, written as the questions people in Heidenheim
   search for before a visit. The homepage carries it as FAQPage structured data.
   Only facts the site already states: no delivery, parking or payment claims. */
type Faq = { title: string; intro: string; items: { question: string; answer: string }[] };

export const localFaq: Record<Lang, Faq> = {
  de: {
    title: 'Häufige Fragen zu MONOCHA in Heidenheim',
    intro: 'Adresse, Öffnungszeiten, Preise und Zutaten: Das wollen die meisten vor ihrem ersten Besuch in den Schloss Arkaden wissen.',
    items: [
      { question: 'Wo gibt es Bubble Tea in Heidenheim?', answer: 'Bei MONOCHA in den Schloss Arkaden, Karlstraße 12, 89518 Heidenheim an der Brenz, mitten in der Innenstadt. Neben Bubble Tea gibt es bei uns Matcha, vietnamesischen Kaffee, Sushi, Poke-Bowls und Bánh mì.' },
      { question: 'Wann hat MONOCHA geöffnet?', answer: 'Montag bis Samstag von 09:30 bis 19:00 Uhr. Sonntags haben wir geschlossen.' },
      { question: 'Was kostet ein Bubble Tea bei MONOCHA?', answer: 'Milk Tea kostet ab 4,00 € (M) und 5,00 € (L), Fruit Tea 4,00 € (M) oder 4,50 € (L), Matcha 5,00 € oder 5,50 €. Jedes Topping wie Tapioka-Perlen, Jelly oder Popping Boba kostet 0,50 € extra.' },
      { question: 'Gibt es veganen Bubble Tea oder Bubble Tea ohne Milch?', answer: 'Ja. Unsere Fruit Teas sind ohne Milch, und Milk Tea, Matcha und Kaffee bekommst du für 0,50 € Aufpreis mit Soja- oder Mandelmilch. Bei den Toppings frag bitte kurz nach den Zutaten.' },
      { question: 'Kann ich Bubble Tea und Sushi mitnehmen?', answer: 'Ja, alles auf unserer Speisekarte gibt es auch zum Mitnehmen: Bubble Tea, Matcha, Kaffee, Sushi, Poke-Bowls und Bánh mì.' },
      { question: 'Kocht ihr die Tapioka-Perlen selbst?', answer: 'Ja, wir kochen unsere Tapioka-Perlen selbst bei MONOCHA, und jeder Bubble Tea wird frisch hinter der Theke gemischt.' },
      { question: 'Gibt es bei MONOCHA auch etwas zu essen?', answer: 'Ja: Sushi mit Maki, Inside-Out und Sushi-Boxen, dazu Poke-Bowls, Bánh mì und Bingsu. Viele Rollen sind vegetarisch.' },
      { question: 'Wo bekomme ich Informationen zu Allergenen?', answer: 'Frag vor der Bestellung bitte unser Team an der Theke. Wir sagen dir, welche Zutaten in deinem Drink oder Gericht stecken.' },
    ],
  },
  en: {
    title: 'Frequently asked questions about MONOCHA in Heidenheim',
    intro: 'Address, opening hours, prices and ingredients: what most people want to know before their first visit to the Schloss Arkaden.',
    items: [
      { question: 'Where can I get bubble tea in Heidenheim?', answer: 'At MONOCHA in the Schloss Arkaden, Karlstraße 12, 89518 Heidenheim an der Brenz, right in the town centre. Besides bubble tea we serve matcha, Vietnamese coffee, sushi, poke bowls and bánh mì.' },
      { question: 'When is MONOCHA open?', answer: 'Monday to Saturday from 9:30 am to 7 pm. We are closed on Sundays.' },
      { question: 'How much is a bubble tea at MONOCHA?', answer: 'Milk tea starts at €4.00 (M) and €5.00 (L), fruit tea €4.00 (M) or €4.50 (L), matcha €5.00 or €5.50. Every topping, such as tapioca pearls, jelly or popping boba, is €0.50 extra.' },
      { question: 'Is there vegan bubble tea, or bubble tea without milk?', answer: 'Yes. Our fruit teas contain no milk, and you can have milk tea, matcha and coffee with soy or almond milk for €0.50 extra. For toppings, please ask about the ingredients.' },
      { question: 'Can I take bubble tea and sushi away?', answer: 'Yes, everything on our menu is available to take away: bubble tea, matcha, coffee, sushi, poke bowls and bánh mì.' },
      { question: 'Do you cook the tapioca pearls yourselves?', answer: 'Yes, we cook our tapioca pearls ourselves at MONOCHA, and every bubble tea is mixed fresh behind the counter.' },
      { question: 'Can I eat at MONOCHA too?', answer: 'Yes: sushi with maki, inside-out rolls and sushi boxes, plus poke bowls, bánh mì and bingsu. Many rolls are vegetarian.' },
      { question: 'Where can I find information about allergens?', answer: 'Please ask our team at the counter before you order. We will tell you which ingredients are in your drink or dish.' },
    ],
  },
  vi: {
    title: 'Câu hỏi thường gặp về MONOCHA tại Heidenheim',
    intro: 'Địa chỉ, giờ mở cửa, giá và thành phần: những điều khách thường muốn biết trước lần đầu ghé Schloss Arkaden.',
    items: [
      { question: 'Uống bubble tea ở đâu tại Heidenheim?', answer: 'Tại MONOCHA trong Schloss Arkaden, Karlstraße 12, 89518 Heidenheim an der Brenz, ngay trung tâm thành phố. Ngoài bubble tea, quán còn có matcha, cà phê Việt Nam, sushi, poke bowl và bánh mì.' },
      { question: 'MONOCHA mở cửa lúc nào?', answer: 'Từ thứ Hai đến thứ Bảy, 09:30 – 19:00. Chủ nhật quán nghỉ.' },
      { question: 'Một ly bubble tea ở MONOCHA giá bao nhiêu?', answer: 'Trà sữa từ 4,00 € (M) và 5,00 € (L), trà trái cây 4,00 € (M) hoặc 4,50 € (L), matcha 5,00 € hoặc 5,50 €. Mỗi topping như trân châu, thạch hay boba nổ thêm 0,50 €.' },
      { question: 'Có bubble tea thuần chay hoặc không sữa không?', answer: 'Có. Trà trái cây của quán không có sữa, còn trà sữa, matcha và cà phê có thể đổi sang sữa đậu nành hoặc sữa hạnh nhân với giá thêm 0,50 €. Với topping, bạn vui lòng hỏi thêm về thành phần.' },
      { question: 'Có thể mua bubble tea và sushi mang đi không?', answer: 'Có, mọi món trong thực đơn đều có thể mang đi: bubble tea, matcha, cà phê, sushi, poke bowl và bánh mì.' },
      { question: 'Quán có tự nấu trân châu không?', answer: 'Có, MONOCHA tự nấu trân châu, và mỗi ly bubble tea đều được pha tươi ngay tại quầy.' },
      { question: 'MONOCHA có đồ ăn không?', answer: 'Có: sushi với maki, inside-out và hộp sushi, cùng poke bowl, bánh mì và bingsu. Nhiều cuộn sushi là món chay.' },
      { question: 'Tìm thông tin về chất gây dị ứng ở đâu?', answer: 'Vui lòng hỏi nhân viên tại quầy trước khi gọi món. Chúng tôi sẽ cho bạn biết thành phần trong đồ uống hoặc món ăn.' },
    ],
  },
};
