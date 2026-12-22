/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Petday",
  brand: "Petday",
  label: "Banho e tosa",
  theme: "petday",
  headline: "Um dia especial para seu pet.",
  subtitle:
    "Banho e estética animal na Vila Mauá. Escolha o cuidado e consulte o seu próximo horário.",
  cta: "Ligar para consultar",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 98421-8245",
  number: "5551984218245",
  whatsapp: false,
  address: "Rua São Francisco, 19",
  district: "Vila Mauá",
  social: "",
  socialLabel: "Instagram",
  intro:
    "Perfil comercial e diretório associam Petday a banho e tosa em Cachoeirinha. Consulte modalidades, disponibilidade e detalhes de atendimento.",
  photo: "Cão bem cuidado em estúdio de grooming conceitual.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Banho", "Consulte o cuidado indicado ao pet."],
    ["Tosa", "Combine a necessidade de pelagem com a equipe."],
    ["Atendimento", "Confirme a disponibilidade do dia."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "PD",
  phoneNumber: "5551984218245",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
