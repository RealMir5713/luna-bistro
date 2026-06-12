export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
};

export const menuSections: { id: string; title: string; note: string; items: MenuItem[] }[] = [
  {
    id: "starters",
    title: "To begin",
    note: "Small plates for the table",
    items: [
      { name: "Charred sourdough", description: "Cultured butter, smoked sea salt, rosemary", price: "$9", tag: "V" },
      { name: "Burrata & summer peach", description: "Basil oil, toasted hazelnut, aged balsamic", price: "$17", tag: "V" },
      { name: "Citrus-cured salmon", description: "Fennel, dill crÃ¨me fraÃ®che, rye crisp", price: "$18", tag: "GF" },
      { name: "Wild mushroom arancini", description: "Truffle pecorino, tomato fondue", price: "$15", tag: "V" },
      { name: "Seared scallops", description: "Sweet corn, brown butter, crispy capers", price: "$21", tag: "GF" },
    ],
  },
  {
    id: "mains",
    title: "Main plates",
    note: "From the hearth and garden",
    items: [
      { name: "Truffle tagliatelle", description: "Wild mushrooms, parmesan, thyme, black truffle", price: "$29", tag: "V" },
      { name: "Pan-roasted halibut", description: "White bean cassoulet, confit tomato, basil", price: "$36", tag: "GF" },
      { name: "Heritage chicken", description: "Pommes purÃ©e, baby leek, tarragon jus", price: "$32", tag: "GF" },
      { name: "Cedar-plank salmon", description: "Spring pea risotto, lemon beurre blanc", price: "$34", tag: "GF" },
      { name: "Braised short rib", description: "Celery root, heirloom carrot, red wine glaze", price: "$39", tag: "GF" },
      { name: "Roasted cauliflower", description: "Beluga lentils, romesco, golden raisin", price: "$26", tag: "VG" },
    ],
  },
  {
    id: "desserts",
    title: "Something sweet",
    note: "Save room for a final flourish",
    items: [
      { name: "Dark chocolate torte", description: "Espresso caramel, cocoa nib, crÃ¨me fraÃ®che", price: "$13", tag: "GF" },
      { name: "Lemon olive oil cake", description: "Seasonal berries, mascarpone, pistachio", price: "$12", tag: "V" },
      { name: "Vanilla bean panna cotta", description: "Roasted strawberry, basil sugar", price: "$12", tag: "GF" },
      { name: "Artisan cheese selection", description: "Three cheeses, quince, walnut lavash", price: "$18" },
    ],
  },
  {
    id: "drinks",
    title: "From the bar",
    note: "Cocktails, wine, and zero-proof pours",
    items: [
      { name: "Moonlit garden", description: "Gin, elderflower, cucumber, lemon, prosecco", price: "$15" },
      { name: "Smoked fig old fashioned", description: "Bourbon, fig leaf, bitters, orange", price: "$16" },
      { name: "Golden hour", description: "Reposado tequila, apricot, lime, sea salt", price: "$15" },
      { name: "Rosemary pear spritz", description: "Pear, rosemary, verjus, sparkling water", price: "$10", tag: "0%" },
      { name: "Sommelier wine pairing", description: "Four thoughtful pours selected for your table", price: "$48" },
    ],
  },
];

export const featuredDishes = [
  { name: "Truffle tagliatelle", description: "Wild mushrooms, parmesan, thyme", price: "$29", variant: "pasta" as const },
  { name: "Cedar-plank salmon", description: "Spring pea risotto, lemon beurre blanc", price: "$34", variant: "fish" as const },
  { name: "Dark chocolate torte", description: "Espresso caramel, cocoa nib", price: "$13", variant: "dessert" as const },
];
