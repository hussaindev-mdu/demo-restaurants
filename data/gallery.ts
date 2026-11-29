/**
 * GALLERY — photos from /public/food/ (food shots are Unsplash stock; interior shots are PLACEHOLDERS). Swap the files (same names)
 * or edit this list. `layout` controls the tile shape in the asymmetric grid.
 */

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  layout?: "tall" | "wide" | "big";
};

export const gallery: GalleryImage[] = [
  { src: "/food/signature-burger.jpg", alt: "The Delight Stack burger, fully built", width: 794, height: 720, layout: "big" },
  { src: "/food/interior-1.jpg", alt: "Café interior (placeholder photo)", width: 1600, height: 1100, layout: "wide" },
  { src: "/food/loaded-cheese-fries.jpg", alt: "Loaded cheese fries with spring onion", width: 853, height: 1067 },
  { src: "/food/interior-2.jpg", alt: "Counter and kitchen (placeholder photo)", width: 1100, height: 1500, layout: "tall" },
  { src: "/food/ingredients-flatlay.jpg", alt: "Fresh burger ingredients mid-air", width: 768, height: 475 },
  { src: "/food/fries-basket.jpg", alt: "A basket of golden fries", width: 1600, height: 1280 },
  { src: "/food/classic-cheeseburger.jpg", alt: "Classic cheeseburger", width: 1240, height: 1550 },
];
