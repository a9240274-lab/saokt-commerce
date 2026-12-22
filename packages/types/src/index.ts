/** Monetary amounts use the smallest currency unit, such as cents. */
export interface Money {
  amount: number;
  currency: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: Money;
}
