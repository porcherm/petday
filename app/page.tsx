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
