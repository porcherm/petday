export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "banho",
    name: "Banho",
    category: "Estética",
    description: "Consulte banho adequado ao porte e à pelagem do seu pet.",
    icon: "Bath",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "tosa",
    name: "Tosa",
    category: "Estética",
    description: "Confirme os tipos de tosa e a disponibilidade para seu pet.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
