// Edit prices/items here. SHOW_PRICES=false shows "Цена при поръчка".
const SHOW_PRICES = true;

const MENU = [
  { id: 'mini-miks', cat: { bg: 'Мини микс', en: 'Mini mix' }, items: [
    { id: 'olive', name: { bg: 'Паста от маслини Каламата', en: 'Kalamata olive paste' }, desc: { bg: 'с риган и пушени орехи', en: 'with oregano and smoked walnuts' }, g: 120, price: 9.90, color: '#3E3B26' },
    { id: 'prosciutto', name: { bg: 'Прошуто Сан Даниеле', en: 'Prosciutto San Daniele' }, desc: { bg: 'с маслини таджаска и колос каперси', en: 'with Taggiasca olives and colossal capers' }, g: 120, price: 8.90, color: '#A1524B' },
    { id: 'ceviche', name: { bg: 'Севиче от скариди „Аква чили“', en: 'Shrimp ceviche “Aqua Chili”' }, desc: { bg: 'с тобико хайвер и уасаби', en: 'with tobiko caviar and wasabi' }, g: 120, price: 16.90, color: '#C2603F', featured: true },
    { id: 'guac', name: { bg: 'Гуакамоле със сьомга', en: 'Guacamole with salmon' }, desc: { bg: 'лайм, агаве и дехидратиран шам фъстък', en: 'lime, agave and dehydrated pistachio' }, g: 180, price: 15.90, color: '#5F6E2E' }
  ]},
  { id: 'topli', cat: { bg: 'Топли предложения', en: 'Hot dishes' }, items: [
    { id: 'risotto', name: { bg: 'Ризото от диви гъби', en: 'Wild mushroom risotto' }, desc: { bg: 'с пармиджано реджано', en: 'with Parmigiano Reggiano' }, g: 300, price: 16.90 },
    { id: 'rapani', name: { bg: 'Подлучени рапани', en: 'Rapana sea snails with onion' }, desc: { bg: 'със салса верде', en: 'with salsa verde' }, g: 200, price: 18.90 },
    { id: 'octopus', name: { bg: 'Октопод по бретонски', en: 'Breton-style octopus' }, desc: { bg: 'с анасон и маслини таджаска', en: 'with anise and Taggiasca olives' }, g: 250, price: 32.90, featured: true, img: 'img/032.jpg', w: 900, h: 1600 }
  ]},
  { id: 'stekove', cat: { bg: 'Стекове', en: 'Steaks' }, items: [
    { id: 'ribeye-roll', name: { bg: 'Говежди рибай рол стек', en: 'Beef ribeye roll steak' }, desc: { bg: 'с моркови и трюфел', en: 'with carrots and truffle' }, g: 300, price: 56.90 },
    { id: 'medallion', name: { bg: 'Класически медальон от телешко бон филе', en: 'Classic beef tenderloin medallion' }, desc: { bg: 'с чедър сос, филе от домати рома с лек пикантен привкус и грилувани тиквички', en: 'with cheddar sauce, lightly spicy Roma tomato fillet and grilled zucchini' }, g: 350, price: 48.90 },
    { id: 'veal', name: { bg: 'Класически телешки стек', en: 'Classic veal steak' }, desc: { bg: 'с пюре и трюфел паста', en: 'with mashed potatoes and truffle pasta' }, g: 300, price: 48.90 },
    { id: 'bg-ribeye', name: { bg: 'Български рибай стек от Блек Ангъс', en: 'Bulgarian Black Angus ribeye steak' }, desc: { bg: 'зрял минимум 50 дни', en: 'aged for at least 50 days' }, g: 300, price: 89.90, featured: true }
  ]},
  // PLACEHOLDER: waiting for the owner's menu
  { id: 'salati', cat: { bg: 'Салати', en: 'Salads' }, items: [] },
  { id: 'garnituri', cat: { bg: 'Гарнитури', en: 'Sides' }, items: [] },
  { id: 'deserti', cat: { bg: 'Десерти', en: 'Desserts' }, items: [] },
  { id: 'napitki', cat: { bg: 'Напитки', en: 'Drinks' }, items: [] }
];

// Lunch 11:30–17:00 [to be confirmed]
const LUNCH = [
  { cat: { bg: 'Салати', en: 'Salads' }, items: [
    { bg: 'Шопска салата', en: 'Shopska salad', price: 5.90 } ]},
  { cat: { bg: 'Супи', en: 'Soups' }, items: [
    { bg: 'Таратор', en: 'Tarator (cold yogurt soup)', price: 3.90 },
    { bg: 'Тиквена крем супа', en: 'Pumpkin cream soup', price: 4.90 },
    { bg: 'Пилешка супа', en: 'Chicken soup', price: 4.90 },
    { bg: 'Борш', en: 'Borscht', price: 6.90 } ]},
  { cat: { bg: 'Топли предложения', en: 'Hot dishes' }, items: [
    { bg: 'Пилешко бутче с ориз', en: 'Chicken leg with rice', price: 6.90 },
    { bg: 'Омлет с гарнитура', en: 'Omelette with a side', price: 4.90 },
    { bg: 'Сафрид', en: 'Horse mackerel', price: 6.90 },
    { bg: 'Пъстърва с рибно велуте', en: 'Trout with fish velouté', price: 11.90 },
    { bg: 'Бабини кюфтенца', en: 'Grandma’s meatballs', price: 7.90 } ]},
  { cat: { bg: 'Десерти', en: 'Desserts' }, items: [
    { bg: 'Френска селска торта', en: 'French country cake', price: 7.90 } ]}
];

const EVENTS = [
  { date: '2026-06-26', time: '20:30', title: { bg: 'Начко Богданов', en: 'Nachko Bogdanov' }, image: 'img/087.jpg', note: { bg: 'пример – да се замени', en: 'example – to be replaced' } }
];
