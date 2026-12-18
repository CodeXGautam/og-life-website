export type Flavour = {
  id: string;
  productName: string;
  flavour: string;
  colour: string;
  accent: string;
  description: string;
  tastingNotes: string;
  badge: string;
};

export const flavours: Flavour[] = [
  {
    id: "citrus",
    productName: "UPSHIFT",
    flavour: "Citrus Burst",
    colour: "#e8ff37",
    accent: "#bfe600",
    description: "A bright, zippy citrus hit that makes your daily 5g feel like the best part of the workout.",
    tastingNotes: "Lemon · Lime · a little sunshine",
    badge: "THE ORIGINAL",
  },
  {
    id: "berry",
    productName: "UPSHIFT",
    flavour: "Berry Rush",
    colour: "#ff5b83",
    accent: "#e82158",
    description: "Juicy berries, zero gym-bag energy. Just a crisp, easy way to get your daily creatine in.",
    tastingNotes: "Raspberry · Blueberry · big energy",
    badge: "BERRY GOOD",
  },
  {
    id: "mango",
    productName: "UPSHIFT",
    flavour: "Mango Motion",
    colour: "#ffad43",
    accent: "#fa7930",
    description: "A tropical, golden-hour mango with a refreshing finish. Your new post-training ritual.",
    tastingNotes: "Mango · Peach · vacation mode",
    badge: "TROPICAL STATE",
  },
  {
    id: "watermelon",
    productName: "UPSHIFT",
    flavour: "Watermelon Wave",
    colour: "#ff786e",
    accent: "#ef4e59",
    description: "Cool watermelon flavour, made for the walk home, the warm-up, and everything in between.",
    tastingNotes: "Watermelon · Fresh mint · ice cold",
    badge: "COOL DOWN",
  },
  {
    id: "blue-raspberry",
    productName: "UPSHIFT",
    flavour: "Blue Raspberry",
    colour: "#7c83ff",
    accent: "#5657e8",
    description: "A punchy, playful blue raspberry that brings a little main-character energy to your routine.",
    tastingNotes: "Blue raspberry · Citrus · electric",
    badge: "GOOD ENERGY",
  },
];

export const productDetails = {
  formulaStatus: "DEVELOPMENT MOCKUP — NOT FINAL PRODUCT INFORMATION",
  servingSize: "1 bottle (draft)",
  fssaiLicense: "FSSAI LIC. NO. — TO BE ADDED",
  labelIngredientLines: [
    "Creatine monohydrate · flavour system · acidity regulator",
    "Electrolyte blend if used · final formula and quantities TBD",
  ],
  ingredients: [
    {
      name: "Creatine monohydrate",
      description: "Core active · amount to be confirmed in the final formulation.",
      amount: "TBD",
    },
    {
      name: "Flavour system",
      description: "Flavour-dependent blend · final source and composition TBD.",
      amount: "TBD",
    },
    {
      name: "Acidity regulator",
      description: "Placeholder for final product development.",
      amount: "TBD",
    },
    {
      name: "Electrolyte blend",
      description: "Optional formulation component · salts and levels TBD.",
      amount: "TBD",
    },
  ],
  nutrition: [
    { name: "Energy", value: "TBD" },
    { name: "Carbohydrate", value: "TBD" },
    { name: "Sugars", value: "TBD" },
    { name: "Sodium", value: "TBD" },
  ],
};
