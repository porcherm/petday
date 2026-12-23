import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import { ContactButton } from "../components/Contact";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero petday-hero">
        <div className="wrap hero-inner">
          <Photo />
          <HeroCopy eyebrow="Banho e tosa · Vila Mauá" />
        </div>
      </section>
      <OfferGrid title="Hoje é dia de cuidar" />
      <section className="section petday-experience">
        <div className="wrap">
          <p className="eyebrow">O dia do seu pet</p>
          <h2>Transforme o banho em um momento especial.</h2>
          <p>Consulte o serviço, confirme o horário e prepare seu pet para um dia de cuidado.</p>
          <div className="info-stack">
            <div><h3>Planejar</h3><p>Escolha o cuidado que você deseja consultar.</p></div>
            <div><h3>Combinar</h3><p>Confirme valores e disponibilidade com a equipe.</p></div>
            <div><h3>Viver</h3><p>Organize o dia para o seu pet voltar bem cuidado.</p></div>
          </div>
        </div>
      </section>
      <Steps title="Planeje o dia do seu pet" />
      <section className="special-band petday-band">
        <div className="wrap">
          <div>
            <h2>Pronto para o próximo banho?</h2>
            <p>Consulte os horários e cuidados disponíveis.</p>
          </div>
          <ContactButton>Consultar horário</ContactButton>
        </div>
      </section>
      <FAQ />
      <ContactPanel />
    </>
  );
}
