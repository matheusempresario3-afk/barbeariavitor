import Image from "next/image";
import {
  ArrowRight,
  Baby,
  Briefcase,
  CalendarDays,
  Camera,
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Scissors,
  Sparkles
} from "lucide-react";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import {
  aboutImage,
  benefits,
  bookingSteps,
  heroImage,
  instagramPreviewImages,
  proofImage,
  quickFacts,
  services,
  siteConfig
} from "@/lib/siteConfig";

const serviceIcons = [Scissors, Sparkles, Briefcase, Baby, CheckCircle2];
const factIcons = [MapPin, CalendarDays, Clock, CheckCircle2];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <section className="hero" id="inicio">
          <Image
            alt={heroImage.alt}
            className="hero__image"
            fill
            priority
            sizes="100vw"
            src={heroImage.src}
            style={{ objectPosition: heroImage.objectPosition }}
          />
          <div className="hero__content">
            <p className="eyebrow">Barbearia em Araçatuba</p>
            <h1>Cortes que deixam sua presença mais forte.</h1>
            <p className="hero__lead">
              Degradê, cortes modernos e acabamento de qualidade em Araçatuba.
            </p>
            <div className="hero__actions">
              <WhatsAppLink className="button button--primary">
                <MessageCircle aria-hidden="true" size={20} />
                Agendar horário
              </WhatsAppLink>
              <a className="button button--secondary" href="#cortes">
                Ver cortes realizados
                <ArrowRight aria-hidden="true" size={20} />
              </a>
            </div>
            <ul aria-label="Informações rápidas" className="quick-facts">
              {quickFacts.map((fact, index) => {
                const Icon = factIcons[index] ?? CheckCircle2;

                return (
                  <li key={fact}>
                    <Icon aria-hidden="true" size={18} />
                    <span>{fact}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="section section--services" id="servicos">
          <div className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">Serviços confirmados</p>
              <h2>Seu estilo merece atenção aos detalhes.</h2>
            </div>
            <p>
              Cortes pensados para rotina, trabalho, presença e acabamento limpo,
              sempre com agendamento pelo WhatsApp.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Scissors;

              return (
                <article className="service-card" key={service.title}>
                  <span className="service-card__icon">
                    <Icon aria-hidden="true" size={24} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section section--gallery" id="cortes">
          <div className="section-heading">
            <p className="section-kicker">Portfólio real</p>
            <h2>Trabalhos que falam por si.</h2>
            <p>
              Confira alguns cortes realizados pelo Vitor Gomes Barbeiro.
            </p>
          </div>
          <PortfolioGallery />
        </section>

        <section className="section section--proof">
          <div className="proof-layout">
            <div className="proof-media">
              <Image
                alt={proofImage.alt}
                className="proof-media__image"
                fill
                sizes="(max-width: 900px) 92vw, 44vw"
                src={proofImage.src}
                style={{ objectPosition: proofImage.objectPosition }}
              />
            </div>
            <div className="proof-copy">
              <p className="section-kicker">Por que escolher</p>
              <h2>Mais do que um corte: um visual alinhado com você.</h2>
              <ul className="benefit-list">
                {benefits.map((benefit) => (
                  <li key={benefit}>
                    <CheckCircle2 aria-hidden="true" size={20} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <WhatsAppLink className="button button--primary">
                Garanta seu horário
                <ArrowRight aria-hidden="true" size={20} />
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section className="section section--booking" id="agendar">
          <div className="booking-panel">
            <div className="section-heading">
              <p className="section-kicker">Agenda rápida</p>
              <h2>Agende seu horário em poucos segundos.</h2>
            </div>

            <div className="steps-grid">
              {bookingSteps.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>

            <WhatsAppLink className="button button--primary button--large">
              <MessageCircle aria-hidden="true" size={22} />
              Agendar pelo WhatsApp
            </WhatsAppLink>
          </div>
        </section>

        <section className="section section--about" id="sobre">
          <div className="about-layout">
            <div className="about-copy">
              <p className="section-kicker">Sobre o barbeiro</p>
              <h2>Vitor Gomes Barbeiro</h2>
              <p>
                Atendimento masculino em Araçatuba, com foco em cortes modernos,
                degradês e acabamento detalhado. Cada corte é pensado para combinar
                com seu estilo, seu rosto e sua rotina.
              </p>
              <div className="about-tags" aria-label="Especialidades confirmadas">
                <span>Corte moderno</span>
                <span>Degradê</span>
                <span>Social</span>
                <span>Infantil</span>
              </div>
            </div>
            <div className="about-media">
              <Image
                alt={aboutImage.alt}
                className="about-media__image"
                fill
                sizes="(max-width: 900px) 92vw, 44vw"
                src={aboutImage.src}
                style={{ objectPosition: aboutImage.objectPosition }}
              />
            </div>
          </div>
        </section>

        <section className="section section--instagram" id="instagram">
          <div className="section-heading section-heading--split">
            <div>
              <p className="section-kicker">Instagram</p>
              <h2>Acompanhe os cortes e novidades.</h2>
            </div>
            <div className="instagram-copy">
              <p>Veja mais trabalhos, estilos e transformações no Instagram.</p>
              <a
                className="button button--secondary"
                href={siteConfig.instagram.url}
                rel="noreferrer"
                target="_blank"
              >
                <Instagram aria-hidden="true" size={20} />
                Seguir no Instagram
              </a>
            </div>
          </div>

          <div className="instagram-grid">
            {instagramPreviewImages.map((image) => (
              <a
                aria-label={`Abrir Instagram: ${image.caption}`}
                className="instagram-card"
                href={siteConfig.instagram.url}
                key={image.id}
                rel="noreferrer"
                target="_blank"
              >
                <Image
                  alt={image.alt}
                  fill
                  sizes="(max-width: 760px) 46vw, 260px"
                  src={image.src}
                  style={{ objectPosition: image.objectPosition }}
                />
                <span>
                  <Camera aria-hidden="true" size={16} />
                  {image.caption}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="section section--location">
          <div className="location-panel">
            <div>
              <p className="section-kicker">Localização e horários</p>
              <h2>{siteConfig.city}</h2>
              <p>{siteConfig.schedule}</p>
              <p>
                Entre em contato pelo WhatsApp para confirmar o local de atendimento
                e consultar os horários disponíveis.
              </p>
            </div>
            <WhatsAppLink className="button button--primary">
              Clique no WhatsApp e agende
              <ArrowRight aria-hidden="true" size={20} />
            </WhatsAppLink>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <strong>{siteConfig.name}</strong>
          <span>{siteConfig.city}</span>
        </div>
        <nav aria-label="Links do rodapé">
          <a href={siteConfig.instagram.url} rel="noreferrer" target="_blank">
            Instagram
          </a>
          <WhatsAppLink>WhatsApp</WhatsAppLink>
        </nav>
        <p>
          {siteConfig.schedule}. © {siteConfig.year} {siteConfig.name}. Todos os
          direitos reservados.
        </p>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
