export type Snack = {
  id: string;
  name: string;
  price: number;
  icon: string;
};

export const SNACKS: Snack[] = [
  { id: "s1", name: "Large Popcorn", price: 8, icon: "ðŸ¿" },
  { id: "s2", name: "Soda", price: 5, icon: "ðŸ¥¤" },
  { id: "s3", name: "Nachos", price: 7, icon: "ðŸ§€" },
  { id: "s4", name: "Candy", price: 4, icon: "ðŸ¬" },
];
