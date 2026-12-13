import type { Lang } from '../i18n';

/* English and Vietnamese text for CategoryEditorial.tsx and the About page. Photos keep the
   German file names; each array lines up with its German counterpart by position. */
type PhotoText = { alt: string; caption: string };
export type StoryText = {
  heading: string;
  paragraphs: string[];
  galleryHeading: string;
  galleryCopy: string;
  photos: PhotoText[];
  feature: { heading: string; paragraphs: string[]; photo: PhotoText };
  questions: { question: string; answer: string }[];
};
export type AboutText = {
  heroAlt: string; h1: string; heroText: string;
  teamFilm: string; teamTitle: string; teamText: string[]; teamCta: string;
  categoriesTitle: string;
  introTitle: string; introText: string[];
  pairPhotos: [PhotoText, PhotoText]; pairTitle: string; pairText: string;
  carePhoto: PhotoText; careTitle: string; careText: string[]; careCta: string;
  visitTitle: string; address: string; hoursTitle: string; days: string; sunday: string; closed: string; visitAlt: string;
};
type EditorialText = { stories: StoryText[]; products: { title: string; intro: string }[]; related: (string | null)[]; about: AboutText };

/** The About page and its editorial sections in German, the source for `en` and `vi`. */
const deAbout: AboutText = {
  heroAlt: 'Zwei Gäste mit Bubble Tea an einem Tisch bei MONOCHA',
  h1: 'Bubble Tea, Matcha & Sushi',
  heroText: 'Bubble Tea, Matcha und Sushi in den Schloss Arkaden Heidenheim. Für deine Pause zwischendurch. Zum Entdecken, zum Wiederkommen: Unsere Welt, in Bildern erzählt. Schön, dass du da bist.',
  teamFilm: 'Der Chef von MONOCHA hinter der Theke',
  teamTitle: 'Die Menschen hinter MONOCHA',
  teamText: ['Hinter MONOCHA steht ein junges Team rund um den Chef, der selbst jeden Tag an der Theke steht: Er kocht die Tapioka-Perlen, rührt Matcha an und mischt Bubble Tea, so wie im Film.', 'Wer bei MONOCHA anfängt, lernt jeden Drink von Grund auf, von der ersten Perle bis zum fertigen Becher. Du hast eine Frage zu Zutaten oder möchtest wissen, was wir heute empfehlen? Sprich uns einfach an.'],
  teamCta: 'Mehr vom Team auf Instagram',
  categoriesTitle: 'Das ist MONOCHA',
  introTitle: 'Nicht auf eine Sache festgelegt',
  introText: ['Manche Besuche beginnen mit einem Getränk. Andere mit Hunger. Bei MONOCHA kannst du beides entdecken: Bubble Tea und Matcha auf der einen, Sushi und Poke-Bowls auf der anderen Seite.', 'Die Kategorien geben dir Orientierung; am Tisch gehören sie zusammen. Ein kurzer Halt zwischen zwei Erledigungen, etwas zu essen am Mittag oder ein Treffen mit jemandem, den du länger nicht gesehen hast: Komm so, wie dein Tag gerade ist.'],
  pairPhotos: [{ alt: 'Gäste an der MONOCHA Theke', caption: 'Im Gespräch an der Theke' }, { alt: 'Gäste mit Getränken an einem Tisch bei MONOCHA', caption: 'Zu Gast in Heidenheim' }],
  pairTitle: 'Komm vorbei, ganz ohne Anlass',
  pairText: 'Manchmal reicht die Frage, worauf du gerade Lust hast. Ein vertrauter Favorit oder etwas, das du noch nicht probiert hast. Gemeinsam essen heißt dabei nicht, dass alle dasselbe wählen müssen.',
  carePhoto: { alt: 'Ein Mitarbeiter hinter der MONOCHA Theke', caption: 'Der Alltag hinter der Theke' },
  careTitle: 'Mit Sorgfalt zubereitet',
  careText: ['Bevor ein Getränk oder ein Gericht vor dir steht, kommen viele kleine Handgriffe zusammen. Ein Glas wird gefüllt, ein Baguette geöffnet und belegt.', 'Bei MONOCHA gehören diese Momente ebenso zur Welt des Essens wie der erste Schluck und der erste Bissen. Auf unseren Themenseiten kannst du die einzelnen Richtungen näher kennenlernen.'],
  careCta: 'Zur Speisekarte',
  visitTitle: 'Komm vorbei',
  address: 'Adresse',
  hoursTitle: 'Öffnungszeiten',
  days: 'Montag – Samstag',
  sunday: 'Sonntag',
  closed: 'Geschlossen',
  visitAlt: 'MONOCHA in den Schloss Arkaden Heidenheim',
};

const en: EditorialText = {
  stories: [
    {
      heading: 'Bubble tea, made fresh',
      paragraphs: [
        'Bubble tea is tea with milk or fruit, ice and toppings that you drink through a wide straw. At MONOCHA we cook the tapioca pearls ourselves and mix every cup fresh behind the counter, right in the Schloss Arkaden in Heidenheim.',
        'The menu has ten milk teas, from Brown Sugar and Taro Dream to Roasted Oolong Cookie, plus ten fruity iced teas such as mango passion fruit or lychee raspberry. Sizes M and L, from €4.00.',
      ],
      galleryHeading: 'Your bubble tea, your toppings',
      galleryCopy: 'Brown sugar tapioca, cream cheese, lychee jelly or popping boba in strawberry, mango, passion fruit and watermelon: every topping is €0.50 extra. Instead of cow’s milk you can have soy or almond milk.',
      photos: [
        { alt: 'Fruit tea being poured into a MONOCHA cup', caption: 'Freshly mixed' },
        { alt: 'Mango matcha in a MONOCHA cup with layers of mango, milk and matcha', caption: 'Mixed layer by layer' },
        { alt: 'Brown sugar milk tea with tapioca pearls in a MONOCHA cup', caption: 'Brown Sugar Milk Tea' },
      ],
      feature: {
        heading: 'Milk tea or fruit tea?',
        paragraphs: ['Creamy with milk and black, jasmine or oolong tea, or light and fruity as an iced tea: at MONOCHA you get both with pearls, jelly or popping boba.', 'Not sure? Our team is happy to recommend a favourite, such as brown sugar milk tea for your first cup.'],
        photo: { alt: 'Three hands raising fruit teas in MONOCHA cups', caption: 'Fruit tea with berries and mango' },
      },
      questions: [
        { question: 'What is bubble tea?', answer: 'A tea drink from Taiwan: tea with milk or fruit, ice and toppings such as tapioca pearls, jelly or popping boba. You drink it through a wide straw.' },
        { question: 'Is there bubble tea without milk, or vegan bubble tea?', answer: 'Yes. Our iced teas contain no milk, and you can have any milk tea with soy or almond milk for €0.50. If you have allergies, please ask about the ingredients before you order.' },
      ],
    },
    {
      heading: 'Matcha at MONOCHA',
      paragraphs: [
        'Matcha is finely ground green tea. Unlike a brewed tea, the powder is whisked and drunk whole, so the full, slightly bitter flavour stays in the glass.',
        'At MONOCHA there is matcha latte as well as matcha with mango, strawberry, blueberry, caramel and brown sugar, plus matcha milk tea, Taro Matcha Cream and, in winter, tiramisu and Biscoff matcha. Sizes M and L from €5.00.',
      ],
      galleryHeading: 'Whisked, layered, served',
      galleryCopy: 'First the ice, then milk and fruit, and the freshly whisked matcha last: that is how the green layers you know from our cups come about.',
      photos: [
        { alt: 'Matcha being whisked with an electric frother', caption: 'Freshly whisked' },
        { alt: 'Two matcha drinks with cream and a biscuit', caption: 'Matcha with topping' },
        { alt: 'A glass being prepared for a matcha drink, ladyfingers beside it', caption: 'Layer by layer' },
      ],
      feature: {
        heading: 'Matcha and bubble tea together',
        paragraphs: ['Matcha works as bubble tea too: matcha milk tea or brown sugar matcha with tapioca pearls brings both together in one cup.', 'Add a sushi box or a poke bowl and your drink becomes a lunch break.'],
        photo: { alt: 'Two green matcha drinks side by side', caption: 'Two glasses, two favourites' },
      },
      questions: [
        { question: 'How is matcha different from ordinary green tea?', answer: 'For matcha the tea leaves are ground to a powder and whisked with liquid. So you drink the whole leaf, whereas with brewed tea you only drink the infusion.' },
        { question: 'Which kinds of matcha do you have?', answer: 'Matcha latte, mango, strawberry, blueberry, caramel and brown sugar matcha, plus matcha milk tea and seasonal specials. You will find every price on the menu.' },
      ],
    },
    {
      heading: 'Sushi and poke bowls in Heidenheim',
      paragraphs: [
        'Alongside bubble tea and matcha, MONOCHA serves fresh sushi: maki, inside-out rolls, futo and sushi boxes with salmon, tuna, avocado or vegetables. Raw fish is not a must; many rolls are vegetarian.',
        'If you prefer a bowl, take a poke bowl: omelette, sake (salmon) or ebi (prawn) with sushi rice, avocado, corn, cucumber, bell pepper, ginger and teriyaki or cocktail sauce.',
      ],
      galleryHeading: 'Maki, inside-out and sushi boxes',
      galleryCopy: 'Maki start at €3.50 for 8 pieces, inside-out rolls at €6.50. Box 17 and Box 18 combine nigiri, futo and inside-out for anyone who cannot decide.',
      photos: [
        { alt: 'Sushi on a wooden board next to bubble tea and a bowl', caption: 'Sushi with bubble tea' },
        { alt: 'Sushi rolls close up', caption: 'Piece by piece' },
        { alt: 'Sushi in front of two MONOCHA cups', caption: 'One table, everything on it' },
      ],
      feature: {
        heading: 'Eat together, choose differently',
        paragraphs: ['One has sushi, the other a bowl, with two bubble teas on the side: that is a typical table at MONOCHA.', 'We will pack everything to take away, for a break at the office or an evening at home.'],
        photo: { alt: 'Poke bowls and sushi on a table', caption: 'Bowls, sushi and bubble tea' },
      },
      questions: [
        { question: 'Is sushi always made with raw fish?', answer: 'No. Maki with avocado or cucumber, inside-out rolls with vegetables and rolls with cooked salmon or tuna are on the menu too.' },
        { question: 'Can I take sushi and bowls away?', answer: 'Yes, everything on our menu is available to take away. If you have allergies, please check the ingredients with the team before you order.' },
      ],
    },
    {
      heading: 'Bánh mì at MONOCHA',
      paragraphs: [],
      galleryHeading: 'One name, one story',
      galleryCopy: 'In Vietnamese, “bánh mì” simply means bread. It usually refers to the filled baguette that came to Vietnam during the French colonial period and was developed there with local ingredients.',
      photos: [
        { alt: 'Two filled baguettes on a light table', caption: 'It starts with the baguette' },
        { alt: 'Bánh mì next to a fruit tea in a MONOCHA cup on a wooden board', caption: 'Filling and herbs' },
        { alt: 'A filled baguette held above a second one', caption: 'Bread and filling together' },
      ],
      feature: {
        heading: 'Bánh mì and bubble tea',
        paragraphs: ['A bánh mì in one hand and a bubble tea in the other: the quick lunch break in the Schloss Arkaden.', 'All four options are available to take away.'],
        photo: { alt: 'A guest eating a baguette at a table', caption: 'The first bite' },
      },
      questions: [
        { question: 'Which bánh mì do you have?', answer: 'Chicken with grilled chicken, pork with marinated pork, veggie with smoked tofu and mixed with pork and chicken, each with carrot, coriander, kohlrabi and cucumber.' },
        { question: 'Is there a vegetarian bánh mì?', answer: 'Yes, the veggie bánh mì with smoked tofu. If you have allergies, please check the ingredients with the team before you order.' },
      ],
    },
    {
      heading: 'Coffee at MONOCHA',
      paragraphs: [],
      galleryHeading: 'Vietnamese coffee',
      galleryCopy: 'Cà phê sữa đá: strong, dark-roasted coffee meets sweetened condensed milk and ice. Sweet, intense and creamy, a classic from Vietnam, and €4.00 with us. There is also iced coffee with milk, caramel coffee latte and, in winter, Biscoff and tiramisu coffee with biscuit and mascarpone cream.',
      photos: [
        { alt: 'Coffee being poured into a glass of milk', caption: 'Coffee over milk' },
        { alt: 'Cream being added to an iced coffee', caption: 'Crowned with cream' },
        { alt: 'Biscoff coffee with a biscuit', caption: 'Biscoff coffee' },
      ],
      feature: {
        heading: 'Coffee break in the Schloss Arkaden',
        paragraphs: ['An iced coffee to take with you while shopping or a caramel coffee latte at the table: coffee is served all day at MONOCHA, Monday to Saturday from 9:30 am to 7 pm.', 'Rather skip the caffeine? Then try a bubble tea or a matcha.'],
        photo: { alt: 'Guests with drinks at a table at MONOCHA', caption: 'A break in the middle of the bustle' },
      },
      questions: [
        { question: 'What is Vietnamese coffee?', answer: 'Strong coffee with sweetened condensed milk, usually served over ice. In Vietnam it is called cà phê sữa đá.' },
        { question: 'Can I have coffee with plant-based milk?', answer: 'Yes, with soy or almond milk for €0.50 extra. If you have allergies, please ask about the ingredients before you order.' },
        { question: 'How strong is Vietnamese coffee?', answer: 'Stronger than a latte: the dark-roasted coffee is intense, and the condensed milk makes it sweet and rounded. If you prefer it milder, have an iced coffee with milk or a caramel coffee latte.' },
        { question: 'How much is a coffee at MONOCHA?', answer: 'Vietnamese coffee is €4.00, iced coffee with milk and caramel coffee latte are €4.50. The winter drinks Biscoff and tiramisu coffee are €5.00 / €6.00 (M / L).' },
        { question: 'Can I take my coffee away?', answer: 'Yes, every coffee is also available to go, handy for a stroll through the Schloss Arkaden.' },
      ],
    },
  ],
  products: [
    { title: 'Our bubble teas', intro: 'Milk tea and fruit tea in M and L. Toppings such as tapioca, jelly or popping boba are €0.50 extra.' },
    { title: 'Our matcha drinks', intro: 'Every matcha in M and L, freshly whisked. Plus matcha as milk tea, cream and bingsu.' },
    { title: 'Sushi & poke bowls', intro: 'Maki, inside-out rolls, futo and sushi boxes, plus three poke bowls, made fresh and also to take away.' },
    { title: 'Our bánh mì', intro: 'Four options in a crispy baguette, with homemade pâté and fresh vegetables.' },
    { title: 'Our coffees', intro: 'Vietnamese coffee, iced coffee and caramel coffee latte, plus Biscoff and tiramisu coffee in winter.' },
  ],
  related: ['Bubble tea in Heidenheim: flavours, toppings and prices', 'Matcha in Heidenheim: which one suits you?', 'Sushi in Heidenheim: maki, inside-out and poke bowls', null, 'Vietnamese coffee: what is cà phê sữa đá?'],
  about: {
    heroAlt: 'Two guests with bubble tea at a table at MONOCHA',
    h1: 'Bubble Tea, Matcha & Sushi',
    heroText: 'Bubble tea, matcha and sushi in the Schloss Arkaden, Heidenheim. For your break in between. To discover and to come back to: our world, told in pictures. Lovely to have you here.',
    teamFilm: 'The owner of MONOCHA behind the counter',
    teamTitle: 'The people behind MONOCHA',
    teamText: ['MONOCHA is run by a young team around the owner, who stands behind the counter himself every day: he cooks the tapioca pearls, whisks the matcha and mixes bubble tea, just like in the video.', 'Everyone who starts at MONOCHA learns every drink from scratch, from the first pearl to the finished cup. Got a question about ingredients, or want to know what we recommend today? Just ask us.'],
    teamCta: 'More of the team on Instagram',
    categoriesTitle: 'This is MONOCHA',
    introTitle: 'Not tied to one thing',
    introText: ['Some visits start with a drink. Others with hunger. At MONOCHA you can discover both: bubble tea and matcha on one side, sushi and poke bowls on the other.', 'The categories help you find your way; at the table they belong together. A quick stop between two errands, something to eat at lunchtime or meeting someone you have not seen for a while: come as your day happens to be.'],
    pairPhotos: [{ alt: 'Guests at the MONOCHA counter', caption: 'Chatting at the counter' }, { alt: 'Guests with drinks at a table at MONOCHA', caption: 'Out in Heidenheim' }],
    pairTitle: 'Drop by, no reason needed',
    pairText: 'Sometimes the only question is what you feel like right now. A familiar favourite or something you have not tried yet. Eating together does not mean everyone has to choose the same thing.',
    carePhoto: { alt: 'A team member behind the MONOCHA counter', caption: 'Everyday life behind the counter' },
    careTitle: 'Prepared with care',
    careText: ['Before a drink or a dish is in front of you, many small steps come together. A glass is filled, a baguette is opened and filled.', 'At MONOCHA these moments are as much a part of the food as the first sip and the first bite. Our topic pages let you get to know each direction more closely.'],
    careCta: 'See the menu',
    visitTitle: 'Come and see us',
    address: 'Address',
    hoursTitle: 'Opening hours',
    days: 'Monday – Saturday',
    sunday: 'Sunday',
    closed: 'Closed',
    visitAlt: 'MONOCHA in the Schloss Arkaden, Heidenheim',
  },
};

const vi: EditorialText = {
  stories: [
    {
      heading: 'Bubble tea pha tươi',
      paragraphs: [
        'Bubble tea là trà pha với sữa hoặc trái cây, thêm đá và topping, uống bằng ống hút to. Tại MONOCHA, chúng tôi tự nấu trân châu và pha từng ly tươi ngay tại quầy, giữa trung tâm Schloss Arkaden ở Heidenheim.',
        'Thực đơn có mười loại trà sữa, từ Brown Sugar, Taro Dream đến Roasted Oolong Cookie, cùng mười loại trà trái cây như xoài – chanh dây hay vải – mâm xôi. Có size M và L, giá từ 4,00 €.',
      ],
      galleryHeading: 'Bubble tea của bạn, topping của bạn',
      galleryCopy: 'Trân châu đường đen, kem phô mai, thạch vải hay boba nổ vị dâu, xoài, chanh dây và dưa hấu: mỗi topping thêm 0,50 €. Thay sữa bò, bạn có thể chọn sữa đậu nành hoặc sữa hạnh nhân.',
      photos: [
        { alt: 'Trà trái cây được rót vào ly MONOCHA', caption: 'Pha tươi tại chỗ' },
        { alt: 'Matcha xoài trong ly MONOCHA với các lớp xoài, sữa và matcha', caption: 'Từng lớp một' },
        { alt: 'Trà sữa đường đen với trân châu trong ly MONOCHA', caption: 'Trà sữa Brown Sugar' },
      ],
      feature: {
        heading: 'Trà sữa hay trà trái cây?',
        paragraphs: ['Béo ngậy với sữa và trà đen, trà nhài hay ô long, hoặc nhẹ nhàng, thanh mát như trà trái cây: ở MONOCHA, loại nào cũng có thể thêm trân châu, thạch hay boba nổ.', 'Chưa biết chọn gì? Đội ngũ của chúng tôi sẵn lòng gợi ý, ví dụ trà sữa Brown Sugar cho lần đầu.'],
        photo: { alt: 'Ba bàn tay nâng ly trà trái cây MONOCHA', caption: 'Trà trái cây vị dâu rừng và xoài' },
      },
      questions: [
        { question: 'Bubble tea là gì?', answer: 'Một thức uống từ Đài Loan: trà pha với sữa hoặc trái cây, thêm đá và topping như trân châu, thạch hay boba nổ, uống bằng ống hút to.' },
        { question: 'Có bubble tea không sữa hoặc thuần chay không?', answer: 'Có. Trà trái cây của chúng tôi không có sữa, còn trà sữa có thể đổi sang sữa đậu nành hoặc sữa hạnh nhân với giá 0,50 €. Nếu bạn bị dị ứng, vui lòng hỏi về thành phần trước khi gọi món.' },
      ],
    },
    {
      heading: 'Matcha tại MONOCHA',
      paragraphs: [
        'Matcha là trà xanh được nghiền thật mịn. Khác với trà ủ, bột matcha được đánh tan và uống trọn, nên vị đậm, hơi chát của trà vẫn còn nguyên trong ly.',
        'MONOCHA có matcha latte cùng matcha xoài, dâu, việt quất, caramel và đường đen, thêm trà sữa matcha, Taro Matcha Cream và vào mùa đông có matcha tiramisu và Biscoff. Size M và L, giá từ 5,00 €.',
      ],
      galleryHeading: 'Đánh tươi, xếp lớp, phục vụ',
      galleryCopy: 'Đầu tiên là đá, sau đó đến sữa và trái cây, cuối cùng là matcha vừa đánh: đó là cách tạo nên những lớp xanh quen thuộc trên ly của chúng tôi.',
      photos: [
        { alt: 'Matcha được đánh bằng máy đánh cầm tay', caption: 'Đánh tươi' },
        { alt: 'Hai ly matcha với kem và bánh quy', caption: 'Matcha kèm topping' },
        { alt: 'Chuẩn bị ly cho món matcha, bên cạnh là bánh sâm panh', caption: 'Từng lớp một' },
      ],
      feature: {
        heading: 'Matcha kết hợp bubble tea',
        paragraphs: ['Matcha cũng có thể là bubble tea: trà sữa matcha hoặc matcha đường đen với trân châu gộp cả hai trong một ly.', 'Gọi thêm một hộp sushi hay poke bowl là ly nước trở thành bữa trưa.'],
        photo: { alt: 'Hai ly matcha xanh đặt cạnh nhau', caption: 'Hai ly, hai món yêu thích' },
      },
      questions: [
        { question: 'Matcha khác trà xanh thường thế nào?', answer: 'Với matcha, lá trà được nghiền thành bột rồi đánh tan với nước hoặc sữa. Bạn uống trọn cả lá trà, còn với trà ủ thì chỉ uống phần nước trà.' },
        { question: 'Có những loại matcha nào?', answer: 'Matcha latte, matcha xoài, dâu, việt quất, caramel và đường đen, cùng trà sữa matcha và các món theo mùa. Bạn xem đầy đủ giá trong thực đơn.' },
      ],
    },
    {
      heading: 'Sushi và poke bowl tại Heidenheim',
      paragraphs: [
        'Bên cạnh bubble tea và matcha, MONOCHA còn có sushi tươi: maki, inside-out, futo và hộp sushi với cá hồi, cá ngừ, bơ hoặc rau củ. Không nhất thiết phải ăn cá sống, nhiều cuộn là món chay.',
        'Nếu thích ăn trong tô, hãy chọn poke bowl: trứng cuộn, sake (cá hồi) hoặc ebi (tôm) với cơm sushi, bơ, bắp, dưa leo, ớt chuông, gừng và sốt teriyaki hoặc sốt cocktail.',
      ],
      galleryHeading: 'Maki, inside-out và hộp sushi',
      galleryCopy: 'Maki giá từ 3,50 € cho 8 miếng, cuộn inside-out từ 6,50 €. Box 17 và Box 18 kết hợp nigiri, futo và inside-out cho ai không muốn phải chọn.',
      photos: [
        { alt: 'Sushi trên thớt gỗ cạnh bubble tea và một tô bowl', caption: 'Sushi cùng bubble tea' },
        { alt: 'Cận cảnh các cuộn sushi', caption: 'Từng miếng một' },
        { alt: 'Sushi trước hai ly MONOCHA', caption: 'Một bàn, đủ cả' },
      ],
      feature: {
        heading: 'Ăn cùng nhau, chọn món khác nhau',
        paragraphs: ['Người gọi sushi, người gọi bowl, thêm hai ly bubble tea: đó là một bàn quen thuộc ở MONOCHA.', 'Chúng tôi gói mang đi mọi món, cho giờ nghỉ ở văn phòng hay buổi tối ở nhà.'],
        photo: { alt: 'Poke bowl và sushi trên bàn', caption: 'Bowl, sushi và bubble tea' },
      },
      questions: [
        { question: 'Sushi có phải lúc nào cũng có cá sống không?', answer: 'Không. Thực đơn còn có maki bơ hoặc dưa leo, inside-out với rau củ và các cuộn với cá hồi hoặc cá ngừ chín.' },
        { question: 'Có thể mua sushi và bowl mang đi không?', answer: 'Có, mọi món trong thực đơn đều có thể mang đi. Nếu bạn bị dị ứng, vui lòng hỏi lại thành phần với nhân viên trước khi gọi món.' },
      ],
    },
    {
      heading: 'Bánh mì tại MONOCHA',
      paragraphs: [],
      galleryHeading: 'Một cái tên, một câu chuyện',
      galleryCopy: 'Trong tiếng Việt, “bánh mì” trước hết chỉ là bánh làm từ bột mì. Nhưng thường người ta muốn nói đến ổ bánh mì kẹp, xuất hiện ở Việt Nam thời Pháp thuộc và được người Việt phát triển với nguyên liệu của riêng mình.',
      photos: [
        { alt: 'Hai ổ bánh mì kẹp trên bàn sáng màu', caption: 'Bắt đầu từ ổ bánh' },
        { alt: 'Bánh mì bên cạnh ly trà trái cây MONOCHA trên thớt gỗ', caption: 'Nhân và rau thơm' },
        { alt: 'Một ổ bánh mì được cầm phía trên một ổ khác', caption: 'Vỏ bánh và nhân cùng nhau' },
      ],
      feature: {
        heading: 'Bánh mì và bubble tea',
        paragraphs: ['Một ổ bánh mì trên tay và một ly bubble tea: bữa trưa nhanh gọn trong Schloss Arkaden.', 'Cả bốn loại đều có thể mua mang đi.'],
        photo: { alt: 'Một vị khách đang ăn bánh mì tại bàn', caption: 'Miếng cắn đầu tiên' },
      },
      questions: [
        { question: 'Có những loại bánh mì nào?', answer: 'Gà với gà nướng, thịt heo với thịt heo ướp, chay với đậu hũ xông khói và thập cẩm với thịt heo và gà, loại nào cũng có cà rốt, ngò, su hào và dưa leo.' },
        { question: 'Có bánh mì chay không?', answer: 'Có, bánh mì chay với đậu hũ xông khói. Nếu bạn bị dị ứng, vui lòng hỏi lại thành phần với nhân viên trước khi gọi món.' },
      ],
    },
    {
      heading: 'Cà phê tại MONOCHA',
      paragraphs: [],
      galleryHeading: 'Cà phê Việt Nam',
      galleryCopy: 'Cà phê sữa đá: cà phê rang đậm, đặc sánh gặp sữa đặc và đá. Ngọt, đậm và béo, một thức uống kinh điển của Việt Nam, ở quán giá 4,00 €. Ngoài ra còn có cà phê đá sữa tươi, latte cà phê caramel và mùa đông có cà phê Biscoff và tiramisu với bánh quy và kem mascarpone.',
      photos: [
        { alt: 'Cà phê được rót vào ly sữa', caption: 'Cà phê trên lớp sữa' },
        { alt: 'Kem được phủ lên ly cà phê đá', caption: 'Phủ một lớp kem' },
        { alt: 'Cà phê Biscoff với bánh quy', caption: 'Cà phê Biscoff' },
      ],
      feature: {
        heading: 'Nghỉ chân uống cà phê trong Schloss Arkaden',
        paragraphs: ['Một ly cà phê đá mang theo khi đi mua sắm hay một ly latte caramel tại bàn: MONOCHA phục vụ cà phê cả ngày, từ thứ Hai đến thứ Bảy, 09:30 – 19:00.', 'Không muốn uống cà phê? Hãy thử một ly bubble tea hoặc matcha.'],
        photo: { alt: 'Khách cầm đồ uống ngồi tại bàn ở MONOCHA', caption: 'Một khoảng nghỉ giữa phố đông' },
      },
      questions: [
        { question: 'Cà phê Việt Nam là gì?', answer: 'Cà phê đậm pha với sữa đặc, thường uống với đá. Ở Việt Nam gọi là cà phê sữa đá.' },
        { question: 'Có cà phê với sữa thực vật không?', answer: 'Có, đổi sang sữa đậu nành hoặc sữa hạnh nhân với giá thêm 0,50 €. Nếu bạn bị dị ứng, vui lòng hỏi về thành phần trước khi gọi món.' },
        { question: 'Cà phê Việt Nam có mạnh không?', answer: 'Đậm hơn latte: cà phê rang đậm có vị mạnh, sữa đặc làm nó ngọt và tròn vị. Nếu thích nhẹ hơn, hãy chọn cà phê đá sữa tươi hoặc latte cà phê caramel.' },
        { question: 'Một ly cà phê ở MONOCHA giá bao nhiêu?', answer: 'Cà phê Việt Nam 4,00 €, cà phê đá sữa tươi và latte cà phê caramel 4,50 €. Đồ uống mùa đông cà phê Biscoff và tiramisu giá 5,00 / 6,00 € (M / L).' },
        { question: 'Có thể mua cà phê mang đi không?', answer: 'Có, mọi loại cà phê đều có thể mang đi, rất tiện khi dạo quanh Schloss Arkaden.' },
      ],
    },
  ],
  products: [
    { title: 'Bubble tea của chúng tôi', intro: 'Trà sữa và trà trái cây size M và L. Topping như trân châu, thạch hay boba nổ thêm 0,50 €.' },
    { title: 'Đồ uống matcha', intro: 'Tất cả các loại matcha size M và L, đánh tươi. Thêm matcha dạng trà sữa, kem và bingsu.' },
    { title: 'Sushi & poke bowl', intro: 'Maki, inside-out, futo và hộp sushi, cùng ba loại poke bowl, làm tươi và có thể mang đi.' },
    { title: 'Bánh mì của chúng tôi', intro: 'Bốn loại nhân trong ổ bánh giòn, với pa-tê nhà làm và rau củ tươi.' },
    { title: 'Cà phê của chúng tôi', intro: 'Cà phê Việt Nam, cà phê đá sữa tươi và latte cà phê caramel, mùa đông thêm cà phê Biscoff và tiramisu.' },
  ],
  related: ['Bubble tea tại Heidenheim: các vị, topping và giá', 'Matcha tại Heidenheim: loại nào hợp với bạn?', 'Sushi tại Heidenheim: maki, inside-out và poke bowl', null, 'Cà phê Việt Nam: cà phê sữa đá là gì?'],
  about: {
    heroAlt: 'Hai vị khách với bubble tea ngồi tại bàn ở MONOCHA',
    h1: 'Bubble Tea, Matcha & Sushi',
    heroText: 'Bubble tea, matcha và sushi trong Schloss Arkaden, Heidenheim. Cho khoảng nghỉ giữa ngày. Để khám phá và quay lại: thế giới của chúng tôi, kể bằng hình ảnh. Rất vui vì bạn ghé thăm.',
    teamFilm: 'Chủ quán MONOCHA đứng sau quầy',
    teamTitle: 'Những người đứng sau MONOCHA',
    teamText: ['MONOCHA được vận hành bởi một đội ngũ trẻ cùng anh chủ quán, người ngày nào cũng tự mình đứng quầy: anh nấu trân châu, đánh matcha và pha bubble tea, đúng như trong video.', 'Ai mới vào làm ở MONOCHA cũng học từng món từ đầu, từ viên trân châu đầu tiên đến ly nước hoàn chỉnh. Bạn muốn hỏi về thành phần hay muốn biết hôm nay nên thử món gì? Cứ hỏi chúng tôi nhé.'],
    teamCta: 'Xem thêm về đội ngũ trên Instagram',
    categoriesTitle: 'Đây là MONOCHA',
    introTitle: 'Không gói gọn trong một món',
    introText: ['Có lần ghé quán bắt đầu bằng một ly nước. Có lần lại vì đói bụng. Ở MONOCHA bạn có cả hai: một bên là bubble tea và matcha, bên kia là sushi và poke bowl.', 'Các danh mục giúp bạn dễ chọn; còn trên bàn, chúng thuộc về nhau. Một chặng dừng ngắn giữa hai việc cần làm, bữa trưa hay một buổi gặp lại người lâu rồi chưa thấy: cứ đến như ngày hôm nay của bạn.'],
    pairPhotos: [{ alt: 'Khách tại quầy MONOCHA', caption: 'Trò chuyện bên quầy' }, { alt: 'Khách cầm đồ uống ngồi tại bàn ở MONOCHA', caption: 'Ghé chơi ở Heidenheim' }],
    pairTitle: 'Cứ ghé qua, chẳng cần lý do',
    pairText: 'Đôi khi chỉ cần hỏi lúc này bạn thèm gì. Một món quen hay một món chưa thử bao giờ. Ăn cùng nhau đâu có nghĩa là ai cũng phải gọi giống nhau.',
    carePhoto: { alt: 'Một nhân viên đứng sau quầy MONOCHA', caption: 'Một ngày sau quầy' },
    careTitle: 'Chuẩn bị chu đáo',
    careText: ['Trước khi một ly nước hay một món ăn được đặt trước mặt bạn, có rất nhiều thao tác nhỏ. Một chiếc ly được rót đầy, một ổ bánh mì được xẻ và kẹp nhân.', 'Ở MONOCHA, những khoảnh khắc ấy cũng là một phần của món ăn, như ngụm đầu tiên và miếng cắn đầu tiên. Các trang chủ đề sẽ giúp bạn tìm hiểu kỹ hơn từng món.'],
    careCta: 'Xem thực đơn',
    visitTitle: 'Ghé thăm chúng tôi',
    address: 'Địa chỉ',
    hoursTitle: 'Giờ mở cửa',
    days: 'Thứ Hai – Thứ Bảy',
    sunday: 'Chủ nhật',
    closed: 'Nghỉ',
    visitAlt: 'MONOCHA trong Schloss Arkaden, Heidenheim',
  },
};

export const editorial: Partial<Record<Lang, EditorialText>> = { en, vi };
export const aboutText: Record<Lang, AboutText> = { de: deAbout, en: en.about, vi: vi.about };
