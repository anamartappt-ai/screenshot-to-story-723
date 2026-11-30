import { createFileRoute } from "@tanstack/react-router";
import { Check, ShieldCheck, Lock, Mail, ChevronDown, Zap, Wind, PenLine, HeartHandshake, MoonStar, FileDown, CircleCheck, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import mockup from "@/assets/roteiro-mockup.jpg";
import { formatBRL, offer } from "@/lib/offer";

const HOTMART_URL = offer.checkoutUrl;
const SITE_URL = "https://roteiro.anamartasaudemental.com.br/";
const SHARE_IMAGE_URL = `${SITE_URL}og-image.jpg`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:image", content: SHARE_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
      { title: "O Roteiro do Desarme Mental — Protocolo Diário de 21 Dias" },
      { name: "description", content: "Práticas de 3 a 5 minutos por dia para organizar pensamentos e cultivar bem-estar. Protocolo prático de 21 dias em PDF + Masterclass Ao Vivo dia 14/12 às 19h30." },
      { property: "og:title", content: "O Roteiro do Desarme Mental — 21 Dias" },
      { property: "og:description", content: "Plano prático de 21 dias para organizar pensamentos e preparar-se para o descanso." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Index,
});

const beneficios = [
  "Organizar o excesso de pensamentos.",
  "Desenvolver uma rotina de preparação para o descanso.",
  "Lidar com as tensões do cotidiano.",
  "Reconhecer padrões de pensamentos repetitivos.",
  "Fazer pequenas pausas antes de reagir impulsivamente.",
  "Cultivar presença, clareza e equilíbrio.",
];
const dores = [
  "Muitas responsabilidades e pouco espaço para si.",
  "Dificuldade de descansar, mesmo quando o dia termina.",
  "Preocupações que voltam à mente repetidas vezes.",
  "Falta de tempo para o próprio autocuidado.",
];
const pilares = [
  { icon: Wind, titulo: "Respiração e Consciência Corporal", texto: "Práticas de respiração consciente e percepção das tensões corporais." },
  { icon: PenLine, titulo: "Escrita Reflexiva", texto: "Registrar preocupações e organizar pensamentos no papel." },
  { icon: HeartHandshake, titulo: "Prática Diária da Gratidão", texto: "Direcionar a atenção para aspectos positivos do cotidiano." },
  { icon: MoonStar, titulo: "Higiene e Descompressão Noturna", texto: "Rotina de fim de dia para organizar pensamentos e preparar-se para o descanso." },
];
const entregaveis = [
  ["01", "O Roteiro do Desarme Mental", "Plano prático de 21 dias, organizado em três ciclos de desenvolvimento."],
  ["02", "Protocolo Noturno de Descompressão", "Práticas para organizar os pensamentos e preparar-se para o descanso."],
  ["03", "Guia Prático de Intervenção Rápida", "Intervenções breves para momentos de sobrecarga cotidiana."],
  ["04", "Fichas Diárias de Aplicação e Autoavaliação", "Material para acompanhar as práticas e registrar percepções pessoais."],
  ["05", "Masterclass Ao Vivo “O Equilíbrio é Possível”", "Encontro ao vivo no dia 14/12, às 19h30, pelo Google Meet, com uma prática terapêutica conduzida por Ana Marta. Ao confirmar sua compra, você entra no grupo Viver Sem Ansiedade para receber todas as informações e orientações do encontro."],
  ["06", "Presente Surpresa de Acolhimento", "Um presente especial preparado para acolher quem participar da Masterclass Ao Vivo e aprofundar a sua jornada de equilíbrio e autorregulação."],
];
const faq = [
  ["Quanto tempo vou precisar por dia?", "Apenas de 3 a 5 minutos. O protocolo foi pensado para caber em rotinas corridas, sem exigir horas de meditação."],
  ["Como vou receber o material?", "Logo após a confirmação do pagamento, você recebe o acesso completo no seu e-mail. Na página de confirmação, você também encontra o botão para entrar no grupo Viver Sem Ansiedade, onde receberá todas as informações da Masterclass Ao Vivo."],
  ["Quando acontece a Masterclass Ao Vivo?", "O encontro ao vivo “O Equilíbrio é Possível” acontece no dia 14/12, às 19h30, pelo Google Meet, com uma prática terapêutica guiada. Todas as informações, orientações e o link da sala são enviados dentro do grupo Viver Sem Ansiedade."],
  ["Preciso ter experiência com meditação ou terapia?", "Não. Os exercícios são simples, guiados passo a passo e apresentados passo a passo. Respeite seus limites e interrompa se sentir desconforto."],
  ["Posso ler no celular?", "Sim! O material funciona no celular, tablet ou computador, e você também pode imprimir as fichas se preferir."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia incondicional a partir da compra. Solicite o reembolso pela Hotmart, sem precisar comprovar resultados."],
];

function Cta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={HOTMART_URL} target="_blank" rel="noopener noreferrer" className={`btn-cta ${className}`}>
      {children}
    </a>
  );
}

export function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-forest px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground">
        <Zap className="mr-1 inline h-4 w-4" /> Oferta especial + Masterclass Ao Vivo dia 14/12 às 19h30 (Google Meet).
      </div>

      {/* HERO */}
      <section id="hero" className="bg-gradient-to-b from-sage to-background px-4 pb-16 pt-10">
        <div className="mx-auto max-w-6xl text-center">
          <span className="inline-block rounded-full bg-forest px-4 py-1.5 text-xs font-extrabold tracking-wider text-primary-foreground">
            PROTOCOLO DIÁRIO DE 21 DIAS • 3 A 5 MINUTOS POR DIA
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold leading-tight text-forest md:text-5xl">
            Quando o corpo pede descanso, mas a mente continua trabalhando.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg text-muted-foreground">
            Um roteiro prático de 21 dias, com intervenções de apenas 3 a 5 minutos por dia, para organizar os pensamentos, lidar com as tensões do cotidiano e cultivar momentos de tranquilidade. Fundamentado em Psicologia Positiva e Neurociência Aplicada.
          </p>

          <div className="mx-auto mt-10 grid max-w-5xl items-center gap-8 md:grid-cols-2">
            <img src={mockup} alt="Capa e materiais do Roteiro do Desarme Mental" width={1024} height={1024} className="mx-auto w-full max-w-md rounded-3xl shadow-2xl" />
            <div className="rounded-3xl bg-card p-6 text-center shadow-lg md:p-8">
              <p className="text-base text-muted-foreground">Por apenas</p>
              <p className="mt-1 font-display text-5xl font-extrabold text-forest">{formatBRL(offer.price)}</p>
              <p className="mt-1 text-sm text-muted-foreground">ou {offer.installmentsText} no cartão</p>
              <Cta className="pulse-soft mt-6 w-full text-lg">QUERO COMEÇAR HOJE</Cta>
              <ul className="mt-5 grid gap-2 text-left text-sm font-semibold text-forest">
                <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-cta" /> Acesso imediato no e-mail</li>
                <li className="flex items-center gap-2"><Lock className="h-4 w-4 text-cta" /> Acesso vitalício</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cta" /> Garantia incondicional de 7 dias</li>
              </ul>
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            {pilares.map((p) => <PilarCard key={p.titulo} {...p} />)}
          </div>
        </div>
      </section>

      <BreathingAudio />

      {/* BENEFÍCIOS */}
      <section className="bg-forest px-4 py-16">
        <h2 className="text-center text-3xl font-extrabold text-primary-foreground md:text-4xl">O que você aprenderá ao longo dos 21 dias</h2>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {beneficios.map((t) => (
            <div key={t} className="flex items-center gap-3 rounded-2xl bg-card p-5 shadow-md">
              <Check className="h-7 w-7 shrink-0 rounded-full bg-cta p-1 text-cta-foreground" />
              <h3 className="font-sans font-extrabold text-forest">{t}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* DORES */}
      <section className="px-4 py-16">
        <h2 className="text-center text-3xl font-extrabold text-forest md:text-4xl">Talvez você se reconheça em algum destes momentos</h2>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dores.map((d) => <div key={d} className="rounded-2xl bg-blush p-5 text-sm font-semibold">{d}</div>)}
        </div>
        <div className="mx-auto mt-8 flex max-w-4xl gap-4 rounded-2xl border-2 border-warning-foreground/30 bg-warning p-6 text-warning-foreground">
          <HeartHandshake className="h-8 w-8 shrink-0" />
          <p className="font-semibold">Se algo disso faz parte da sua rotina, o Roteiro oferece pequenas pausas diárias para cuidar de si com mais leveza, no seu ritmo.</p>
        </div>
      </section>

      {/* ENTREGÁVEIS */}
      <section className="bg-sage px-4 py-16">
        <h2 className="text-center text-3xl font-extrabold text-forest md:text-4xl">Conheça tudo o que você recebe</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">Conheça os quatro materiais e os dois benefícios especiais incluídos na oferta:</p>
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
          {entregaveis.map(([n, t, d]) => (
            <div key={n} className="rounded-2xl bg-card p-6 shadow-md">
              <div className="mb-5 flex min-h-40 items-center justify-center rounded-xl bg-sage p-5" aria-hidden="true">
                <div className={`flex min-h-32 w-44 flex-col justify-between rounded-r-lg border-l-8 border-cta p-4 shadow-lg ${n === "02" ? "bg-forest text-primary-foreground" : "bg-card text-forest"}`}>
                  <span className="text-xs font-semibold uppercase tracking-wider">{Number(n) <= 4 ? "Material digital" : "Bônus especial"} · {n}</span>
                  <span className="font-display text-base font-bold leading-tight">{t}</span>
                  <span className="text-xs">Roteiro do Desarme Mental</span>
                </div>
              </div>
              <span className="font-display text-2xl font-extrabold text-cta">{n}</span>
              <h3 className="mt-2 text-xl font-extrabold text-forest">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Representações ilustrativas dos materiais e bônus digitais.</p>
      </section>

      {/* OFERTA */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-3xl bg-forest p-8 text-center text-primary-foreground shadow-2xl md:p-12">
          <p className="text-lg">Uma jornada de cuidado pessoal por um preço acessível.</p>
          <p className="mt-5 text-base opacity-85">
            Por apenas
          </p>
          <p className="mt-1 font-display text-5xl font-extrabold md:text-6xl">{formatBRL(offer.price)}</p>
          <p className="mt-2 text-lg">à vista (PIX ou cartão)</p>
          <p className="mt-1 text-base opacity-90">ou em até <strong>{offer.installmentsText}</strong> no cartão de crédito</p>
          <Cta className="pulse-soft mt-8 w-full">ACESSAR O ROTEIRO DO DESARME MENTAL</Cta>
          <p className="mt-5 text-sm leading-relaxed text-primary-foreground/90">Aviso: O Roteiro do Desarme Mental é um recurso psicoeducativo e terapêutico integrativo voltado para autorregulação e alívio do estresse diário. Não substitui consulta, diagnóstico ou acompanhamento psiquiátrico/psicológico clínico.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1"><Lock className="h-4 w-4" /> Compra Segura</span>
            <span className="flex items-center gap-1"><Mail className="h-4 w-4" /> Envio Imediato no E-mail</span>
            <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4" /> Garantia de 7 Dias</span>
          </div>
        </div>
      </section>

      {/* FACILITADORA */}
      <section className="bg-gradient-to-b from-background via-authority-background to-sage px-4 py-16 text-authority-copy">
        <div className="mx-auto max-w-6xl">
          <p className="mb-8 text-center text-sm font-semibold uppercase text-authority-heading">Quem está por trás do método</p>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
            <div className="mx-auto w-full max-w-md rounded-xl border border-authority-border bg-authority-frame p-2">
              <img src="/ana-marta.jpg" alt="Ana Marta, autora do Roteiro do Desarme Mental" width={768} height={1024} loading="lazy" className="aspect-[3/4] w-full rounded-lg object-cover" />
            </div>
            <div className="min-w-0">
              <h2 className="text-4xl font-extrabold text-authority-heading md:text-5xl">Ana Marta | Terapeuta Integrativa</h2>
              <p className="mt-4 text-sm leading-relaxed">Terapeuta Integrativa | Pós-graduada em Neurociência Aplicada ao Aprendizado | Especialista em Psicoterapia Positiva, Sabotadores Mentais e Desenvolvimento Pessoal pelo Instituto Lider Flow</p>
              <ul className="mt-7 space-y-5">
                {[
                  ["Formação com Referências Nacionais", "Dupla certificação em Psicoterapia Positiva com o Dr. Paulo de Tarso e com o Dr. Helder Kamei pelo Instituto Lider Flow."],
                  ["Domínio de Sabotadores Mentais", "Intervenções práticas para reconhecer e desacelerar padrões mentais automáticos que alimentam a ruminação e o desgaste emocional."],
                  ["Base na Neurociência Aplicada", "Práticas educativas inspiradas em conhecimentos sobre estresse e autorregulação."],
                  ["Experiência Prática no Acompanhamento de Grupos", 'Exercícios e intervenções aprimorados a partir do acompanhamento e da escuta de pessoas reais no grupo "Viver Sem Ansiedade".'],
                ].map(([title, description]) => (
                  <li key={title} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-authority-check" />
                    <p className="text-sm leading-relaxed"><strong className="block font-extrabold text-authority-heading">{title}</strong><span>{description}</span></p>
                  </li>
                ))}
              </ul>
              <blockquote className="mt-8 rounded-lg border border-authority-border bg-authority-surface p-5 font-display text-lg leading-relaxed text-authority-heading">
                “Minha missão é oferecer a você intervenções práticas para compreender o seu ritmo interno, organizar o excesso de pensamentos e construir dias com mais presença, clareza e respiro.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* FECHAMENTO FRANCO */}
      <section className="bg-sage px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-forest md:text-4xl">Cuidar da sua mente é o primeiro passo para viver com equilíbrio e clareza.</h2>
          <p className="mt-6 text-base leading-relaxed md:text-lg">Reserve alguns minutos do seu dia para praticar a escrita reflexiva, a gratidão e a respiração consciente. O roteiro oferece uma sequência organizada de pequenas intervenções para cultivar bem-estar, respeitando seu ritmo.</p>
          <Cta className="mt-8">ACESSAR O ROTEIRO DO DESARME MENTAL</Cta>
          <p className="mt-4 text-sm text-muted-foreground">
            Por apenas {formatBRL(offer.price)} à vista ou em até {offer.installmentsText} no cartão
          </p>
        </div>
      </section>

      {/* ENTREGA */}
      <section className="bg-card px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-extrabold text-forest md:text-4xl">Compre agora e receba seu acesso no e-mail imediatamente!</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { icon: Mail, title: "ACESSE SEU E-MAIL", description: "Assim que o seu pagamento for confirmado, você receberá um e-mail oficial da Hotmart com as instruções imediatas de acesso ao seu protocolo." },
              { icon: FileDown, title: "ENTRE NO GRUPO DA MASTERCLASS", description: "Na página de confirmação, toque no botão para entrar no grupo Viver Sem Ansiedade e receber todas as informações da Masterclass Ao Vivo (14/12 às 19h30)." },
              { icon: CircleCheck, title: "TUDO PRONTO!", description: "Siga as práticas diárias de poucos minutos, respeitando seu ritmo e seus limites." },
            ].map(({ icon: Icon, title, description }, index) => (
              <div key={title} className="rounded-lg border bg-background p-6">
                <div className="flex items-center justify-between"><Icon className="h-8 w-8 text-cta" /><span className="font-display text-3xl text-muted-foreground/50">0{index + 1}</span></div>
                <h3 className="mt-5 font-sans text-base font-extrabold text-forest">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GARANTIA */}
      <section className="bg-sage px-4 py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 md:flex-row">
          <div className="flex h-40 w-40 shrink-0 flex-col items-center justify-center rounded-full border-8 border-cta bg-card text-forest shadow-xl">
            <span className="font-display text-5xl font-extrabold">7</span><span className="text-xs font-extrabold">DIAS DE GARANTIA</span>
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-extrabold text-forest">Garantia incondicional de 7 dias</h2>
            <p className="mt-3 text-muted-foreground">Se não desejar continuar, solicite o reembolso integral pela Hotmart dentro de 7 dias da compra, sem necessidade de justificar ou comprovar resultados.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16">
        <h2 className="text-center text-3xl font-extrabold text-forest md:text-4xl">Perguntas frequentes</h2>
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faq.map(([q, a]) => (
            <details key={q} className="group rounded-2xl bg-blush p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold">
                {q}<ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center"><Cta>ACESSAR O ROTEIRO DO DESARME MENTAL</Cta></div>
      </section>

      <footer className="bg-forest px-4 py-8 text-center text-xs text-primary-foreground/80">
        © {new Date().getFullYear()} O Roteiro do Desarme Mental. Este produto não substitui acompanhamento médico ou psicológico.
      </footer>
      <div className="flex justify-center bg-background px-4 py-5">
        <Button variant="outline" className="gap-2 border-authority-border text-forest" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>
          <ArrowUp aria-hidden="true" /> Voltar ao início
        </Button>
      </div>
    </div>
  );
}

function PilarCard({ icon: Icon, titulo, texto }: { icon: typeof Wind; titulo: string; texto: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-card p-4 text-left shadow-md">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage text-forest">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="font-sans text-sm font-extrabold text-forest">{titulo}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{texto}</p>
      </div>
    </div>
  );
}

// Publicar somente após confirmar a licença comercial do áudio.
const BREATHING_AUDIO_SRC = "/atencao-respiracao-consciente.mp3";

function BreathingAudio() {
  if (!BREATHING_AUDIO_SRC) return null;
  return (
    <section className="bg-gradient-to-b from-background to-sage px-4 py-16">
      <div className="mx-auto max-w-xl rounded-3xl bg-card p-8 text-center shadow-lg">
        <Wind className="mx-auto h-10 w-10 text-cta" />
        <h2 className="mt-4 text-3xl font-extrabold text-forest">Experimente uma pausa para você</h2>
        <p className="mt-3 text-muted-foreground">Reserve alguns minutos para vivenciar uma prática de respiração consciente.</p>
        <div className="mt-6 rounded-2xl bg-sage p-5">
          <h3 className="text-lg font-extrabold text-forest">Atenção e Respiração Consciente</h3>
          <p className="mt-1 text-sm text-forest">Ouça gratuitamente • 3 min 30 s</p>
          <audio controls controlsList="nodownload" preload="none" src={BREATHING_AUDIO_SRC} className="mt-4 w-full" aria-label="Atenção e Respiração Consciente">Seu navegador não reproduz áudio.</audio>
          <p className="mt-3 text-sm text-forest">Ana Marta | Terapeuta Integrativa</p>
        </div>
      </div>
    </section>
  );
}
