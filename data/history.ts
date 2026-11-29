/**
 * BURGER HISTORY — content for /history.
 *
 * Burger history is full of competing claims. Where accounts disagree, the
 * text says so ("claimed", "often credited") rather than picking a winner.
 * Edit freely; each entry is one point on the timeline.
 */

export type HistoryEntry = {
  era: string;
  title: string;
  body: string;
  /** Optional short aside shown in amber. */
  note?: string;
};

export const HISTORY_INTRO =
  "Two slices of bread and a patty of minced beef: few dishes are this simple, and few have this many people claiming to have invented them. Here's how the burger got from a German port city to a café counter in India.";

export const history: HistoryEntry[] = [
  {
    era: "1800s",
    title: "The Hamburg steak",
    body:
      "Long before it met a bun, the burger was a plate of chopped, seasoned beef named after Hamburg, the German port city. Emigrants sailing from Hamburg to America took the dish with them, and by the second half of the 1800s \"Hamburg steak\" was appearing on menus in New York.",
  },
  {
    era: "1880s – 1900",
    title: "Who put it in bread?",
    body:
      "Nobody agrees. Charlie Nagreen is said to have flattened a meatball between bread at a Wisconsin fair in 1885 so visitors could eat while walking. The Menches brothers claim the same year at a fair in Hamburg, New York. Fletcher Davis of Athens, Texas, Oscar Bilby of Tulsa and Louis Lassen of Louis' Lunch in New Haven all have their own champions.",
    note: "Several towns still hold festivals celebrating their claim.",
  },
  {
    era: "1904",
    title: "A world stage",
    body:
      "The St. Louis World's Fair is often credited with introducing the hamburger sandwich to a mass audience. Whether or not it was the first, millions of visitors went home knowing what one was.",
  },
  {
    era: "1921",
    title: "The first burger chain",
    body:
      "White Castle opened in Wichita, Kansas, selling small square burgers for five cents each. It is widely regarded as the first fast-food hamburger chain, and it worked hard to convince a nervous public that ground beef could be clean and safe.",
  },
  {
    era: "1920s",
    title: "Add cheese",
    body:
      "A slice of cheese melted on top became the cheeseburger. The idea is most often credited to Lionel Sternberger, a teenager working at his father's sandwich shop in Pasadena, California, though other diners claim it too.",
  },
  {
    era: "1948 – 1955",
    title: "Speed becomes the recipe",
    body:
      "The McDonald brothers rebuilt their San Bernardino restaurant around a short menu and an assembly-line kitchen they called the Speedee Service System. Ray Kroc began franchising it in 1955, and the fast-food burger spread across America and then the world.",
  },
  {
    era: "1996",
    title: "The burger comes to India",
    body:
      "McDonald's opened its first Indian restaurant in New Delhi with a menu that served no beef or pork. The Maharaja Mac, originally made with mutton and later with chicken, and the potato-patty McAloo Tikki showed that a burger could be rebuilt around local tastes.",
    note: "Paneer, aloo tikki and spicy chicken burgers are now Indian classics in their own right.",
  },
  {
    era: "Today",
    title: "Back to the craft",
    body:
      "The last decade has seen a return to burgers made with care: fresh-baked buns, patties pressed by hand and smashed on a hot griddle, sauces made in-house. That's the tradition we cook in at Delight, layer by layer.",
  },
];

/** Short "anatomy" section: what each layer contributes. */
export const anatomy = [
  { layer: "Bun", text: "Soft inside, toasted on the cut side so it holds up to the sauce instead of going soggy." },
  { layer: "Sauce", text: "Fat, acid and salt in one spoonful: it ties every layer together." },
  { layer: "Greens", text: "Crisp lettuce for crunch and freshness against the richness." },
  { layer: "Tomato & onion", text: "Sweetness, sharpness and juice." },
  { layer: "Pickles", text: "A hit of acidity that keeps every bite tasting like the first." },
  { layer: "Cheese", text: "Melted over the hot patty so it drapes rather than sits." },
  { layer: "Patty", text: "Pressed thin and seared hard for a dark, crisp crust." },
];
