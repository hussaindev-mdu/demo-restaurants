/**
 * FAQ — shown on /visit.
 *
 * ⚠️ PLACEHOLDER ANSWERS: these describe how a café like Delight typically
 * works. Confirm every answer with the owner (or change it) before launch,
 * then set FAQ_IS_PLACEHOLDER to false.
 */

export const FAQ_IS_PLACEHOLDER = true;

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Do you take table reservations?",
    a: "Yes, for groups. For tables of six or more, send us a table reservation request through the contact form or call us. Smaller groups can just walk in.",
  },
  {
    q: "Do you have vegetarian options?",
    a: "Plenty. Every veg item is marked with the green veg symbol on our menu, including veg burgers, sides, shakes and desserts.",
  },
  {
    q: "Can you make a burger without onion or garlic?",
    a: "Tell us when you order and we'll do our best to adjust. Some sauces are made in advance, so ask our team what's possible on the day.",
  },
  {
    q: "Do you deliver?",
    a: "Yes, through Swiggy and Zomato, or order directly on WhatsApp. Delivery areas and charges depend on the app and your location.",
  },
  {
    q: "Do you cater parties and office events?",
    a: "We do: birthdays, office lunches, college events and more. Send a party or bulk order request with the date and headcount and we'll put together a menu and quote.",
  },
  {
    q: "Is there parking?",
    a: "Parking is available at the mall. Check the mall's own signage and charges on arrival.",
  },
];
