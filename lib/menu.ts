export type Dish = {
  slug: string;
  name: string;
  price: string;
  image: string;
  alt: string;
  description: string;
  details: string;
  ingredients: string[];
};

export const menu: Dish[] = [
  {
    slug: "poulet-roti",
    name: "Poulet Rôti",
    price: "12 000 XAF",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&h=600&fit=crop",
    alt: "Poulet rôti grillé succulent",
    description: "Un plat classique croustillant et parfumé.",
    details: "Poulet rôti mijoté aux épices locales, servi avec des légumes de saison.",
    ingredients: ["Poulet", "Épices", "Légumes", "Huile d'olive"],
  },
  {
    slug: "ndole-special",
    name: "Ndolé Spécial",
    price: "9 500 XAF",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop",
    alt: "Ndolé - plat traditionnel camerounais",
    description: "Un plat riche en saveurs et tradition.",
    details: "Ndolé préparé avec du poisson séché, des crevettes et des épinards amers.",
    ingredients: ["Ndolé", "Poisson séché", "Crevettes", "Épinards"],
  },
  {
    slug: "tilapia-grille",
    name: "Tilapia Grillé",
    price: "14 000 XAF",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
    alt: "Tilapia grillé frais",
    description: "Poisson grillé à la perfection.",
    details: "Tilapia grillé, assaisonné aux herbes et servi avec du plantain rôti.",
    ingredients: ["Tilapia", "Herbes", "Citron", "Plantain"],
  },
  {
    slug: "achard-de-legumes",
    name: "Achard de Légumes",
    price: "6 500 XAF",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=800&h=600&fit=crop",
    alt: "Achard de légumes épicé",
    description: "Accompagnement acidulé et croquant.",
    details: "Légumes marinés aux épices, parfaits comme accompagnement frais.",
    ingredients: ["Légumes", "Vinaigre", "Épices", "Huile"],
  },
  {
    slug: "brochettes-maison",
    name: "Brochettes Maison",
    price: "8 500 XAF",
    image: "https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=800&h=600&fit=crop",
    alt: "Brochettes grillées",
    description: "Viande marinée et grillée.",
    details: "Brochettes de viande grillée avec sauce maison et légumes croquants.",
    ingredients: ["Viande", "Sauce", "Poivrons", "Oignons"],
  },
  {
    slug: "poisson-braise",
    name: "Poisson Braisé",
    price: "15 000 XAF",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    alt: "Poisson braisé avec légumes",
    description: "Plats fumés et gourmands.",
    details: "Poisson braisé servi avec une sauce épicée et des légumes sautés.",
    ingredients: ["Poisson", "Épices", "Légumes", "Ail"],
  },
  {
    slug: "pate-chaud",
    name: "Pâté Chaud",
    price: "3 500 XAF",
    image: "https://images.unsplash.com/photo-1608478751439-13ae53d4de33?w=800&h=600&fit=crop",
    alt: "Pâté chaud croustillant",
    description: "Snack chaud et croustillant.",
    details: "Pâté chaud garni de viande épicée et de légumes frais.",
    ingredients: ["Pâte", "Viande", "Oignons", "Épices"],
  },
  {
    slug: "salade-cesar",
    name: "Salade César",
    price: "7 000 XAF",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
    alt: "Salade César gourmande",
    description: "Fraîcheur légère et gourmande.",
    details: "Salade César servie avec poulet grillé, croûtons et parmesan.",
    ingredients: ["Salade", "Poulet", "Parmesan", "Croûtons"],
  },
  {
    slug: "pizza-margherita",
    name: "Pizza Margherita",
    price: "11 000 XAF",
    image: "https://images.unsplash.com/photo-1548365328-2f06636f59c3?w=800&h=600&fit=crop",
    alt: "Pizza Margherita classique",
    description: "Classique italien simple et savoureux.",
    details: "Pizza Margherita avec sauce tomate, mozzarella et basilic frais.",
    ingredients: ["Pâte", "Tomate", "Mozzarella", "Basilic"],
  },
  {
    slug: "burger-gourmet",
    name: "Burger Gourmet",
    price: "10 500 XAF",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&h=600&fit=crop",
    alt: "Burger gourmet avec frites",
    description: "Burger premium avec garnitures gourmandes.",
    details: "Burger gourmet avec viande, fromage, sauce maison et frites.",
    ingredients: ["Pain", "Viande", "Fromage", "Sauce"],
  },
];

export function findDishBySlug(slug: string) {
  return menu.find((dish) => dish.slug === slug);
}
