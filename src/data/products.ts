const photos = import.meta.glob('../assets/*.webp', { eager: true, import: 'default' }) as Record<
  string,
  string
>
export const photo = (key: string) => photos['../assets/' + key + '.webp']
export const money = (value: number) => '₹' + value.toLocaleString('en-IN')
export const ingredients = [
  [
    'Rose',
    'Steam passes through fragrant petals. The condensed water carries a delicate floral scent.',
    '#f5dcd7',
  ],
  [
    'Aloe vera',
    'Under the green rind, the leaf holds a clear, water-rich gel. Its cool slip inspired our cleanser.',
    '#dde7cf',
  ],
  [
    'Green tea',
    'Young tea leaves are heated soon after picking to limit oxidation. Their soft green notes inspire our morning edit.',
    '#ccd6b9',
  ],
  [
    'Jojoba oil',
    'The seeds yield a golden liquid wax with a smooth, spreading texture. We chose it for the evening ritual.',
    '#f4dbad',
  ],
  [
    'Hyaluronic acid',
    'A water-binding polymer used as a humectant in skincare. Here it accompanies light, fluid textures.',
    '#e7e5dd',
  ],
]
export const products = [
  {
    id: 'serum',
    name: 'Botanical Glow Serum',
    category: 'Serums',
    size: '30 ml',
    price: 2450,
    notes: [0, 4],
    macro: 4,
    step: 'Apply serum',
    description: 'A sheer, silky serum with a delicate rose note and a dewy finish.',
    usage: 'Press a few drops into clean skin before cream.',
  },
  {
    id: 'cream',
    name: 'Cloud Silk Moisturizer',
    category: 'Moisturizers',
    size: '50 ml',
    price: 2150,
    notes: [1, 3],
    macro: 5,
    step: 'Moisturize',
    description: 'A cushion of whipped cream that melts into a satin veil.',
    usage: 'Sweep a small scoop over face and neck.',
  },
  {
    id: 'cleanser',
    name: 'Pure Bloom Cleanser',
    category: 'Cleansers',
    size: '100 ml',
    price: 1450,
    notes: [1, 2],
    macro: 6,
    step: 'Cleanse',
    description: 'A milky wash that turns into a fine, airy foam with water.',
    usage: 'Massage onto damp skin and rinse with lukewarm water.',
  },
  {
    id: 'oil',
    name: 'Midnight Renewal Oil',
    category: 'Oils',
    size: '30 ml',
    price: 2850,
    notes: [3, 0],
    macro: 7,
    step: 'Finish',
    description: 'Golden drops of botanical oil for a slow evening massage.',
    usage: 'Warm two drops between palms and pat over cream.',
  },
  {
    id: 'essence',
    name: 'Rose Water Essence',
    category: 'Essentials',
    size: '100 ml',
    price: 1650,
    notes: [0, 1],
    macro: 8,
    step: 'Prepare',
    description: 'A water-light essence with the aroma of fresh rose petals.',
    usage: 'Pour into palms and gently pat onto clean skin.',
  },
  {
    id: 'eye',
    name: 'Velvet Eye Cream',
    category: 'Essentials',
    size: '15 ml',
    price: 1850,
    notes: [2, 4],
    macro: 5,
    step: 'Eye care',
    description: 'A soft, dense cream with a fine velvet finish for the eye contour.',
    usage: 'Tap a tiny amount along the orbital bone, avoiding eyes.',
  },
].map((p, i) => ({
  ...p,
  i,
  image: photo('p' + i),
  texture: photo('m' + p.macro),
  highlights: p.notes.map((n) => ingredients[n][0]).join(' · '),
}))
export type Product = (typeof products)[number]
