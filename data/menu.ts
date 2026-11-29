/**
 * MENU — edit this file to change what appears on the website.
 *
 * ⚠️ PLACEHOLDER MENU: every item, description and price below is a sample.
 * Replace them with the café's real menu before launch, then set
 * MENU_IS_PLACEHOLDER to false to hide the "sample menu" notice on the site.
 *
 * How to edit:
 * - price:    in rupees, numbers only (349, not "₹349").
 * - veg:      true = green veg mark, false = red/brown non-veg mark.
 * - tags:     any of "Spicy", "Bestseller", "New" (or leave out).
 * - image:    optional photo in /public/food/ (needed for items with `featured`).
 * - featured: true shows the item in the "Signature picks" row (keep 3–4).
 */

export const MENU_IS_PLACEHOLDER = true;

export type MenuTag = "Spicy" | "Bestseller" | "New";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  veg: boolean;
  tags?: MenuTag[];
  image?: string;
  featured?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "burgers",
    label: "Burgers",
    items: [
      {
        id: "delight-stack",
        name: "The Delight Stack",
        description: "Double-smashed patty, aged cheddar, crisp bacon, pickles and house sauce on a toasted brioche bun.",
        price: 449,
        veg: false,
        tags: ["Bestseller"],
        image: "/food/signature-burger.jpg",
        featured: true,
      },
      {
        id: "classic-cheese",
        name: "Classic Cheeseburger",
        description: "Single patty, melted cheese, lettuce, tomato, onion and our house sauce.",
        price: 299,
        veg: false,
        image: "/food/classic-cheeseburger.jpg",
      },
      {
        id: "firecracker-chicken",
        name: "Firecracker Chicken",
        description: "Buttermilk-fried chicken thigh, chilli glaze, slaw and jalapeños.",
        price: 349,
        veg: false,
        tags: ["Spicy"],
        image: "/food/firecracker-chicken-v2.jpg",
        featured: true,
      },
      {
        id: "garden-crunch",
        name: "Garden Crunch",
        description: "Crumbed veg-and-paneer patty, cheese, lettuce, tomato and mint mayo.",
        price: 279,
        veg: true,
        tags: ["New"],
        image: "/food/garden-crunch.jpg",
        featured: true,
      },
      {
        id: "mushroom-melt",
        name: "Mushroom Swiss Melt",
        description: "Grilled mushrooms, Swiss-style cheese and caramelised onions on a veg patty.",
        price: 319,
        veg: true,
      },
    ],
  },
  {
    id: "sides",
    label: "Sides",
    items: [
      {
        id: "loaded-fries",
        name: "Loaded Cheese Fries",
        description: "Skin-on fries, cheese sauce, crispy onions and spring onion.",
        price: 199,
        veg: true,
        tags: ["Bestseller"],
        image: "/food/loaded-cheese-fries.jpg",
        featured: true,
      },
      { id: "peri-fries", name: "Peri-Peri Fries", description: "Crisp fries tossed in our peri-peri spice.", price: 149, veg: true, tags: ["Spicy"] },
      { id: "onion-rings", name: "Onion Rings", description: "Beer-batter-style rings (no alcohol) with smoky dip.", price: 169, veg: true },
      { id: "chicken-wings", name: "Hot Wings (6 pc)", description: "Crispy wings in house hot sauce with garlic dip.", price: 279, veg: false, tags: ["Spicy"] },
    ],
  },
  {
    id: "shakes",
    label: "Shakes & Drinks",
    items: [
      { id: "salted-caramel", name: "Salted Caramel Shake", description: "Thick vanilla shake with house caramel and a pinch of sea salt.", price: 229, veg: true, image: "/food/shake.jpg" },
      { id: "oreo-shake", name: "Cookies & Cream Shake", description: "Chocolate cookies blended into vanilla ice cream.", price: 219, veg: true, tags: ["Bestseller"] },
      { id: "cold-coffee", name: "Classic Cold Coffee", description: "Strong, creamy and just sweet enough.", price: 169, veg: true },
      { id: "lemon-mint", name: "Lemon Mint Cooler", description: "Fresh lime, mint and soda.", price: 119, veg: true, tags: ["New"] },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      { id: "brownie", name: "Warm Fudge Brownie", description: "With vanilla ice cream and chocolate sauce.", price: 189, veg: true, image: "/food/dessert.jpg" },
      { id: "churros", name: "Cinnamon Churros", description: "Cinnamon sugar, with chocolate dip.", price: 169, veg: true, tags: ["New"] },
    ],
  },
  {
    id: "combos",
    label: "Combos",
    items: [
      { id: "stack-combo", name: "Delight Stack Combo", description: "The Delight Stack, regular fries and a cold drink.", price: 579, veg: false, tags: ["Bestseller"] },
      { id: "veg-combo", name: "Garden Crunch Combo", description: "Garden Crunch burger, regular fries and a cold drink.", price: 399, veg: true },
      { id: "duo-combo", name: "Date Night Duo", description: "Any two burgers, loaded fries and two shakes.", price: 1099, veg: false },
    ],
  },
];

export const allItems = () => menu.flatMap((c) => c.items);
export const findItem = (id: string) => allItems().find((i) => i.id === id);
export const featuredItems = () => allItems().filter((i) => i.featured && i.image).slice(0, 4);
export const formatPrice = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;
