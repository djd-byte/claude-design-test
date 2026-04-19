import type { Product, Category } from '@/types';

export const categories: { id: Category; en: string; uk: string }[] = [
  { id: 'all', en: 'All Coffee', uk: 'Вся кава' },
  { id: 'cappuccino', en: 'Cappuccino', uk: 'Капучино' },
  { id: 'machiato', en: 'Machiato', uk: 'Мак’ято' },
  { id: 'latte', en: 'Latte', uk: 'Лате' },
  { id: 'americano', en: 'Americano', uk: 'Американо' },
  { id: 'mocha', en: 'Mocha', uk: 'Мокко' },
  { id: 'espresso', en: 'Espresso', uk: 'Еспресо' }
];

export const products: Product[] = [
  {
    id: 'caffe-mocha',
    name: 'Caffe Mocha',
    nameUk: 'Кафе Мокка',
    category: 'mocha',
    shortDesc: 'Deep Foam',
    shortDescUk: 'Щільна піна',
    description:
      'A Caffe Mocha is a chocolate-flavoured variant of a latte — rich espresso, hot milk, chocolate syrup and a crown of deep foam.',
    descriptionUk:
      'Кафе Мокка — шоколадний різновид лате: насичене еспресо, гаряче молоко, шоколадний сироп та шапка щільної піни.',
    price: 4.53,
    rating: 4.8,
    ratingCount: 230,
    img: '/images/coffee-mocha.png',
    ingredients: ['bean', 'milk'],
    sizes: ['S', 'M', 'L'],
    popular: true
  },
  {
    id: 'caffe-panna',
    name: 'Caffe Panna',
    nameUk: 'Кафе Панна',
    category: 'espresso',
    shortDesc: 'Ice / Hot',
    shortDescUk: 'З льодом / гаряче',
    description:
      'Espresso topped with a generous dollop of whipped cream. Straightforward, short, sweet.',
    descriptionUk:
      'Еспресо з щедрою шапкою збитих вершків. Просто, коротко, солодко.',
    price: 3.25,
    rating: 4.6,
    ratingCount: 189,
    img: '/images/coffee-caffe-panna.png',
    ingredients: ['bean'],
    sizes: ['S', 'M'],
    popular: true
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    nameUk: 'Флет Вайт',
    category: 'latte',
    shortDesc: 'Espresso',
    shortDescUk: 'Еспресо',
    description:
      'A small, strong milky coffee — double ristretto with silky steamed milk and a thin microfoam layer.',
    descriptionUk:
      'Мала міцна молочна кава — подвійне рістретто з шовковистим молоком та тонким шаром мікропіни.',
    price: 3.9,
    rating: 4.7,
    ratingCount: 312,
    img: '/images/coffee-flat-white.png',
    ingredients: ['bean', 'milk'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 'mocha-fusi',
    name: 'Mocha Fusi',
    nameUk: 'Мокка Фузі',
    category: 'mocha',
    shortDesc: 'Ice / Hot',
    shortDescUk: 'З льодом / гаряче',
    description:
      'Signature house mocha with dark chocolate notes, served on ice in summer, steaming in winter.',
    descriptionUk:
      'Фірмовий домашній мокка з нотами темного шоколаду. Влітку з льодом, взимку — димить.',
    price: 4.1,
    rating: 4.5,
    ratingCount: 145,
    img: '/images/coffee-mocha-fusi.png',
    ingredients: ['bean', 'milk'],
    sizes: ['M', 'L'],
    new: true
  },
  {
    id: 'cappuccino-classic',
    name: 'Cappuccino',
    nameUk: 'Капучино',
    category: 'cappuccino',
    shortDesc: 'Foam Art',
    shortDescUk: 'Латте-арт',
    description:
      'An approximately 150 ml beverage with 25 ml of espresso, 85 ml of fresh milk, and a proud foam crown.',
    descriptionUk:
      'Близько 150 мл напою: 25 мл еспресо, 85 мл свіжого молока та велична шапка піни.',
    price: 4.2,
    rating: 4.9,
    ratingCount: 421,
    img: '/images/coffee-alt.png',
    ingredients: ['bean', 'milk'],
    sizes: ['S', 'M', 'L'],
    popular: true
  },
  {
    id: 'machiato-caramel',
    name: 'Caramel Machiato',
    nameUk: 'Карамельний мак’ято',
    category: 'machiato',
    shortDesc: 'Sweet',
    shortDescUk: 'Солодке',
    description:
      'Steamed milk, vanilla syrup, espresso poured on top and a lattice of caramel drizzle.',
    descriptionUk:
      'Парене молоко, ванільний сироп, еспресо зверху та сітка з карамельного соусу.',
    price: 4.35,
    rating: 4.6,
    ratingCount: 267,
    img: '/images/coffee-mocha.png',
    ingredients: ['bean', 'milk'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 'americano-classic',
    name: 'Americano',
    nameUk: 'Американо',
    category: 'americano',
    shortDesc: 'Long Black',
    shortDescUk: 'Лонг блек',
    description:
      'Hot water poured over a double shot of espresso. Rounded, clean, carries the day.',
    descriptionUk:
      'Гаряча вода на подвійне еспресо. Округлий смак, чисто, допоможе протриматися день.',
    price: 2.95,
    rating: 4.4,
    ratingCount: 178,
    img: '/images/coffee-caffe-panna.png',
    ingredients: ['bean'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: 'latte-vanilla',
    name: 'Vanilla Latte',
    nameUk: 'Ванільний лате',
    category: 'latte',
    shortDesc: 'Ice / Hot',
    shortDescUk: 'З льодом / гаряче',
    description:
      'A double shot of espresso stretched with lots of steamed milk, a warm kiss of vanilla on top.',
    descriptionUk:
      'Подвійне еспресо з великою кількістю молока та теплим акцентом ванілі.',
    price: 4.15,
    rating: 4.7,
    ratingCount: 198,
    img: '/images/coffee-flat-white.png',
    ingredients: ['bean', 'milk'],
    sizes: ['M', 'L'],
    new: true
  },
  {
    id: 'espresso-double',
    name: 'Double Espresso',
    nameUk: 'Подвійне еспресо',
    category: 'espresso',
    shortDesc: 'Short & Strong',
    shortDescUk: 'Коротке та міцне',
    description:
      'Two shots, one glass, zero compromise. Full body, caramel finish, crema to spare.',
    descriptionUk:
      'Дві порції, одна чашка, жодного компромісу. Насичене тіло, карамельний післясмак.',
    price: 3.1,
    rating: 4.8,
    ratingCount: 256,
    img: '/images/coffee-mocha-fusi.png',
    ingredients: ['bean'],
    sizes: ['S']
  },
  {
    id: 'iced-mocha',
    name: 'Iced Mocha',
    nameUk: 'Айс мокка',
    category: 'mocha',
    shortDesc: 'On Ice',
    shortDescUk: 'З льодом',
    description:
      'Mocha, chilled. Espresso, chocolate, cold milk and a glacier of ice. Summer in a cup.',
    descriptionUk:
      'Холодний мокка: еспресо, шоколад, холодне молоко та гірка льоду. Літо в чашці.',
    price: 4.6,
    rating: 4.5,
    ratingCount: 134,
    img: '/images/coffee-mocha.png',
    ingredients: ['bean', 'milk'],
    sizes: ['M', 'L']
  }
];

export const sizeMultiplier: Record<'S' | 'M' | 'L', number> = {
  S: 0.85,
  M: 1,
  L: 1.2
};
