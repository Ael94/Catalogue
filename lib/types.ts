export const categories = [
  "Vis",
  "Tournevis",
  "Chevilles",
  "Forets",
  "Accessoires",
] as const;

export type Category = (typeof categories)[number];

export type Product = {
  id: string;
  name: string;
  category: Category;
  description: string;
  size: string;
  unit: string;
  price?: number;
  image: string;
};
