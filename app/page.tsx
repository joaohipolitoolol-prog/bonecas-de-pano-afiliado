import Image from "next/image";
import {
  checkoutUrl,
  isCheckoutConfigured,
} from "../afiliado.config";
import BackRedirect from "./components/BackRedirect";
import CheckoutLink from "./components/CheckoutLink";
import SmoothScrollLink from "./components/SmoothScrollLink";

const previewDolls = [
  { src: "/images/source-04.webp", name: "Nico" },
  { src: "/images/source-05.webp", name: "Luna" },
  { src: "/images/source-06.webp", name: "Mia" },
  { src: "/images/source-07.webp", name: "Tomás" },
  { src: "/images/source-08.webp", name: "Sofia" },
];

const galleryDolls = [
  { src: "/images/source-09.webp", name: "Valentina" },
  { src: "/images/source-10.webp", name: "Emma" },
  { src: "/images/source-11.webp", name: "Camila" },
  { src: "/images/source-12.webp", name: "Martina" },
  { src: "/images/source-13.webp", name: "Olivia" },
  { src: "/images/source-14.webp", name: "Isabella" },
  { src: "/images/source-15.webp", name: "Clara" },
];

const faqs = [
  {
    question: "Como eu recebo o material?",
    answer:
      "Assim que o pagamento for confirmado, a página de obrigado libera o ZIP em português para baixar. No Pix, a liberação costuma ser imediata.",
  },
  {
    question: "Serve para quem está começando?",
    answer:
      "Sim. O conteúdo mostra o processo passo a passo em guias ilustradas em PDF, e os moldes já vêm com as peças prontas. Ter uma noção básica de costura ajuda, mas você não precisa de experiência avançada. Não há videoaulas.",
  },
  {
    question: "Preciso de máquina de costura?",
    answer:
      "Vários detalhes dá para fazer à mão. Uma máquina doméstica facilita e acelera o trabalho, principalmente se você quiser produzir para vender.",
  },
  {
    question: "Os moldes já estão prontos para imprimir?",
    answer:
      "Sim. Você recebe os moldes em formato digital para imprimir em casa e usar nos seus projetos.",
  },
  {
    question: "O acesso vence?",
    answer:
      "Não. O acesso é vitalício e você pode voltar ao material sempre que quiser.",
  },
  {
    question: "Tem garantia?",
    answer:
      "Sim. Você tem 7 dias a partir da compra para conhecer o material e pedir reembolso se decidir que não é para você.",
  },
];

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li>
      <span aria-hidden="true">✓</span>
      <p>{children}</p>
    </li>
  );
}

function BuyButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <CheckoutLink className={className ?? "cta-button"} href={checkoutUrl}>
      {children}
    </CheckoutLink>
  );
}

function HeroVisual({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={`hero-visual ${mobile ? "mobile-hero-visual" : "desktop-hero-visual"}`}
      aria-label="Exemplos de bonecas de pano"
    >
      <div className="photo-card photo-main">
        <Image src="/images/source-01.webp" alt="Boneca de pano com vestido rosa" width={800} height={1000} sizes="(max-width: 900px) 58vw, 28vw" quality={60} loading="eager" fetchPriority="high" decoding="sync" />
      </div>
      <div className="photo-card photo-top">
        <Image src="/images/source-02.webp" alt="Boneca de pano com vestido lilás" width={800} height={1000} sizes="(max-width: 900px) 40vw, 18vw" quality={60} />
      </div>
      <div className="photo-card photo-bottom">
        <Image src="/images/source-03.webp" alt="Boneca de pano com vestido rosa brilhante" width={800} height={1000} sizes="(max-width: 900px) 40vw, 18vw" quality={60} />
      </div>
      <div className="model-badge">
        <strong>+29</strong>
        <span>projetos inclusos</span>
      </div>
      <div className="heart-stitch" aria-hidden="true">♥</div>
    </div>
  );
}

export default function Home() {
  return (
    <main lang="pt-BR">
      {isCheckoutConfigured ? <BackRedirect url={checkoutUrl} /> : null}
      <div className="announcement">
        <span>Acesso imediato</span>
        <i aria-hidden="true" />
        <span>Pagamento único</span>
        <i aria-hidden="true" />
        <span>7 dias de garantia</span>
      </div>

      <section className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow">MÉTODO PASSO A PASSO PARA INICIANTES</p>
          <h1>
            Crie bonecas de pano que todo mundo vai querer <em>abraçar</em>
          </h1>
          <HeroVisual mobile />
          <p className="hero-subtitle">
            Receba <strong>29 projetos com moldes prontos</strong>, guias
            ilustradas em PDF e tudo o que você precisa para criar peças lindas em
            casa, mesmo se ainda souber pouco de costura.
          </p>

          <ul className="hero-checks">
            <Check>Moldes prontos para imprimir</Check>
            <Check>Roupa, sapatos e acabamento inclusos</Check>
            <Check>Ideias para presentear ou começar a vender</Check>
          </ul>

          <SmoothScrollLink className="cta-button" href="#oferta-final">
            QUERO FAZER MINHAS BONECAS
            <small>Acesso completo por só R$ 37,90</small>
          </SmoothScrollLink>
          <p className="secure-note">🔒 Compra segura · Pix ou cartão · Material 100% digital</p>
        </div>

        <HeroVisual />
      </section>

      <section className="included section-shell" id="conteudo">
        <div className="section-heading compact-heading">
          <p className="eyebrow">TUDO EM UM SÓ LUGAR</p>
          <h2>De um pedaço de tecido a uma boneca pronta</h2>
          <p>
            Você não recebe só moldes. As guias ilustradas em PDF mostram o
            processo para cada peça ficar bonita, bem feita e pronta para encantar.
          </p>
        </div>

        <div className="included-grid">
          <div className="lesson-card">
            <span className="lesson-number">01</span>
            <div>
              <h3>Escolha o modelo</h3>
              <p>Escolha entre 29 projetos para meninas, meninos e datas especiais.</p>
            </div>
          </div>
          <div className="lesson-card featured-lesson">
            <span className="lesson-number">02</span>
            <div>
              <h3>Imprima e costure</h3>
              <p>Siga os moldes e as instruções, sem ficar adivinhando medidas nem peças.</p>
            </div>
          </div>
          <div className="lesson-card">
            <span className="lesson-number">03</span>
            <div>
              <h3>Decore e finalize</h3>
              <p>Faça o cabelo, a roupa, os sapatos e os detalhes que dão vida.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="models-section">
        <div className="section-shell">
          <div className="section-heading models-heading">
            <div>
              <p className="eyebrow">OLHA O QUE VOCÊ PODE CRIAR</p>
              <h2>Um modelo para cada estilo</h2>
            </div>
            <p className="swipe-note">Deslize para ver mais →</p>
          </div>

          <div className="model-scroll">
            {previewDolls.map((doll) => (
              <article className="model-card" key={doll.src}>
                <Image src={doll.src} alt={`Boneca de pano modelo ${doll.name}`} width={520} height={700} sizes="(max-width: 600px) 73vw, 230px" quality={60} />
                <div>
                  <span>MODELO INCLUSO</span>
                  <strong>{doll.name}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="early-offer section-shell" id="oferta">
        <div className="offer-copy">
          <p className="eyebrow">OFERTA DE LANÇAMENTO</p>
          <h2>Comece hoje, no seu ritmo e de casa</h2>
          <p>
            Acesso vitalício a todos os projetos, moldes e guias em PDF. Você pode ver o
            material quantas vezes quiser e começar pela boneca que mais gostar.
          </p>
        </div>
        <div className="offer-box">
          <span className="price-before">Valor normal: <s>R$ 97,90</s></span>
          <p className="today">HOJE POR APENAS</p>
          <p className="price"><sup>R$</sup> 37<span>,90</span></p>
          <p className="single-payment">Pagamento único · Sem mensalidade</p>
          <BuyButton>
            SIM, QUERO ACESSO AGORA
            <small>Pague no Pix e receba na hora</small>
          </BuyButton>
          <div className="offer-guarantees">
            <span>✓ Acesso imediato</span>
            <span>✓ 7 dias de garantia</span>
          </div>
        </div>
      </section>

      <section className="possibility-section">
        <div className="section-shell possibility-grid">
          <div className="possibility-collage" aria-label="Mais modelos inclusos">
            <Image className="possibility-one" src="/images/source-10.webp" alt="Boneca artesanal com vestido floral" width={800} height={1000} sizes="(max-width: 900px) 57vw, 27vw" quality={60} />
            <Image className="possibility-two" src="/images/source-12.webp" alt="Boneca artesanal com vestido claro" width={800} height={1000} sizes="(max-width: 900px) 45vw, 22vw" quality={60} />
            <span>Feitas por você ♡</span>
          </div>
          <div className="possibility-copy">
            <p className="eyebrow">SUA CRIATIVIDADE PODE IR MAIS LONGE</p>
            <h2>Crie para presentear, decorar ou começar a vender</h2>
            <p>
              Uma boneca de pano não é um produto qualquer. É uma peça feita à
              mão, com detalhes únicos e um valor especial para quem recebe.
            </p>
            <div className="possibility-list">
              <div><b>01</b><span><strong>Trabalhe de casa</strong><small>Organize a produção no seu ritmo.</small></span></div>
              <div><b>02</b><span><strong>Crie peças personalizadas</strong><small>Mude cores, roupa, cabelo e acessórios.</small></span></div>
              <div><b>03</b><span><strong>Comece com o que você tem</strong><small>Use tecidos, retalhos e materiais fáceis de achar.</small></span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="full-gallery section-shell">
        <div className="section-heading compact-heading">
          <p className="eyebrow">MAIS MODELOS, MAIS POSSIBILIDADES</p>
          <h2>Sua próxima boneca pode ser uma dessas</h2>
          <p>Esses são só alguns exemplos. Dentro do material você encontra 29 projetos para imprimir e costurar.</p>
        </div>
        <div className="gallery-grid">
          {galleryDolls.map((doll, index) => (
            <figure className={`gallery-item gallery-item-${index + 1}`} key={doll.src}>
              <Image src={doll.src} alt={`Boneca de pano modelo ${doll.name}`} fill sizes="(max-width: 600px) 50vw, 30vw" quality={60} />
              <figcaption>{doll.name}</figcaption>
            </figure>
          ))}
        </div>
        <BuyButton className="text-cta">Quero receber todos os modelos →</BuyButton>
      </section>

      <section className="bonus-section">
        <div className="section-shell">
          <div className="section-heading bonus-heading">
            <p className="eyebrow">COMPRANDO HOJE VOCÊ TAMBÉM RECEBE</p>
            <h2>3 bônus para aproveitar ainda mais as suas criações</h2>
          </div>
          <div className="bonus-grid">
            <article className="bonus-card bonus-sell">
              <span>BÔNUS 01</span>
              <div>
                <p>Guia prático</p>
                <h3>Como vender bonecas de pano</h3>
                <small>Ideias para publicar, colocar preço e mostrar suas peças na internet.</small>
              </div>
              <strong>GRÁTIS</strong>
            </article>
            <article className="bonus-card bonus-animals">
              <span>BÔNUS 02</span>
              <div>
                <p>Moldes extras</p>
                <h3>Animais feitos de pano</h3>
                <small>Peças novas para ampliar o catálogo e criar presentes diferentes.</small>
              </div>
              <strong>GRÁTIS</strong>
            </article>
            <article className="bonus-card bonus-christmas">
              <span>BÔNUS 03</span>
              <div>
                <p>Edição especial</p>
                <h3>Ursos de Natal</h3>
                <small>Modelos temáticos para aproveitar a temporada de fim de ano.</small>
              </div>
              <strong>GRÁTIS</strong>
            </article>
          </div>
        </div>
      </section>

      <section className="value-section section-shell">
        <div className="section-heading value-heading">
          <p className="eyebrow">OLHA TUDO O QUE VOCÊ LEVA</p>
          <h2>Um pacote completo por menos do que custa um molde avulso</h2>
        </div>
        <div className="value-box" id="oferta-final">
          <div className="value-list">
            <div><span>29 projetos de bonecas</span><strong>R$ 67,90</strong></div>
            <div><span>Moldes prontos para imprimir</span><strong>R$ 49,90</strong></div>
            <div><span>Guias de roupa, sapatos e acabamento</span><strong>R$ 77,90</strong></div>
            <div><span>Bônus: como vender suas peças</span><strong>R$ 37,90</strong></div>
            <div><span>Bônus: animais de pano</span><strong>R$ 29,90</strong></div>
            <div><span>Bônus: ursos de Natal</span><strong>R$ 29,90</strong></div>
          </div>
          <div className="value-total">
            <p>VALOR TOTAL</p>
            <s>R$ 293,40</s>
            <span>VOCÊ PAGA HOJE</span>
            <strong><sup>R$</sup> 37,90</strong>
            <BuyButton>
              QUERO APROVEITAR A OFERTA
              <small>Acesso vitalício e pagamento único</small>
            </BuyButton>
          </div>
        </div>
      </section>

      <section className="guarantee-section">
        <div className="section-shell guarantee-box">
          <div className="guarantee-seal" aria-hidden="true"><strong>7</strong><span>DIAS</span></div>
          <div>
            <p className="eyebrow">VOCÊ PODE TESTAR SEM RISCO</p>
            <h2>Ou você ama, ou devolvemos o seu dinheiro</h2>
            <p>
              Entra, conhece os modelos e olha o material. Se em até 7 dias
              você sentir que não é para você, pode pedir o reembolso de acordo
              com as condições da plataforma de pagamento.
            </p>
          </div>
        </div>
      </section>

      <section className="faq-section section-shell">
        <div className="section-heading faq-heading">
          <p className="eyebrow">PERGUNTAS FREQUENTES</p>
          <h2>Antes de começar</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-offer">
        <div className="section-shell final-offer-inner">
          <div>
            <p className="eyebrow">SUA PRIMEIRA BONECA PODE COMEÇAR HOJE</p>
            <h2>Escolha o seu modelo favorito e dê o primeiro ponto</h2>
            <p>29 projetos, moldes prontos, guias em PDF e 3 bônus com acesso vitalício.</p>
          </div>
          <div className="final-price">
            <span>HOJE POR</span>
            <strong><sup>R$</sup> 37,90</strong>
            <BuyButton>
              SIM, QUERO COMEÇAR AGORA
              <small>Receber meu acesso por e-mail</small>
            </BuyButton>
            <p>🔒 Pagamento seguro · Pix · 7 dias de garantia</p>
          </div>
        </div>
      </section>

      <footer>
        <div className="section-shell footer-inner">
          <strong>Bonecas de Pano com Moldes</strong>
          <p>Produto digital. Nenhum material físico será enviado.</p>
          <nav aria-label="Informações legais">
            <a href="https://bonecasfofas.online/termo-de-privacidade/">Privacidade</a>
            <a href="https://bonecasfofas.online/termos-de-uso">Termos de uso</a>
          </nav>
          <small>
            Os resultados variam conforme o tempo, a prática e a dedicação de cada pessoa. Este material não garante renda.
          </small>
        </div>
      </footer>
    </main>
  );
}
