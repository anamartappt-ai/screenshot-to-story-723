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
