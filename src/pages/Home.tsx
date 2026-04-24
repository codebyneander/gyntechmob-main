import { useState } from 'react'
import { Menu, X, ArrowRight, Home, Building2, Store, Phone } from 'lucide-react'
import { InstagramIcon } from '@/components/icons'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import Testimonials from '@/components/AudioTestimonial'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const WHATSAPP_URL = 'https://wa.me/556293343548?text=Ol%C3%A1%20Elias!'
const INSTAGRAM_URL = 'https://www.instagram.com/gyntecheletricamob'

const projects = [
  {
    id: 1,
    title: 'Instalação Residencial Premium',
    category: 'Residencial',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Soluções para Condomínios',
    category: 'Condomínio',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Eletroposto Comercial',
    category: 'Comercial',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=600&auto=format&fit=crop',
  },
]

const filters = ['Todos', 'Residencial', 'Condomínio', 'Comercial', 'Frota']

const steps = [
  { n: '01', label: 'Passo 1', role: 'Atendimento Rápido', detail: 'Via WhatsApp', loc: 'Online' },
  { n: '02', label: 'Passo 2', role: 'Visita Técnica', detail: 'Análise de carga e dimensionamento', loc: 'Goiânia e Região' },
  { n: '03', label: 'Passo 3', role: 'Instalação Padrão ABNT', detail: 'Execução sem gambiarras', loc: 'Na sua garagem' },
  { n: '04', label: 'Passo 4', role: 'Testes e Entrega', detail: 'Comissionamento e treinamento', loc: 'Com você presente' },
]

const services = [
  {
    Icon: Home,
    title: 'Instalação Residencial Premium',
    desc: 'Adequação completa do Padrão de Entrada de Energia, cabeamento de 10mm² e fixação sólida do Wallbox. Você sairá de casa com a bateria a 100% todas as manhãs.',
  },
  {
    Icon: Building2,
    title: 'Soluções para Condomínios',
    desc: 'Levantamento de carga do transformador, sistemas com medidores individualizados, ART e conformidade com o Corpo de Bombeiros (AVCB). Blindagem legal para o síndico.',
  },
  {
    Icon: Store,
    title: 'Eletropostos Comerciais',
    desc: 'Atraia o público das classes A/B ao seu estacionamento, shopping ou restaurante. Projetamos totens rápidos com sistemas de tarifação inteligente.',
  },
]

const faqs = [
  {
    q: 'Por que não posso simplesmente carregar meu carro direto naquela tomada 20A comum da garagem?',
    a: 'Aquela tomada não foi projetada para suportar horas contínuas de passagem de alta corrente (efeito Joule). O cabo da parede invariavelmente vai aquecer e derreter, anulando as proteções e causando sérios riscos de incêndio. A infraestrutura dedicada do Wallbox não é luxo opcional — é uma imposição da física e da norma ABNT NBR 17019.',
  },
  {
    q: 'Como aprovar a instalação da minha vaga perante a administração do condomínio?',
    a: 'Deixe a burocracia com a engenharia da GynTech. Elaboramos o projeto elétrico completo, avaliamos a prumada do prédio e entregamos documentação, ARTs assinadas e manuais no formato exigido pelas sindicaturas profissionais de Goiânia para liberar a execução.',
  },
  {
    q: 'Quanto tempo demora para concluir a obra na minha garagem?',
    a: 'Instalações residenciais com acesso ao quadro local costumam ser finalizadas em menos de 1 dia de trabalho focado e ininterrupto, sempre com estética irretocável e zero sujeira deixada no local.',
  },
  {
    q: 'Que tipo de proteção elétrica é utilizada na instalação?',
    a: 'Utilizamos obrigatoriamente Dispositivos DR Tipo B de alto desempenho ou detectores específicos DC > 6mA, essenciais para detectar fugas silenciosas das baterias de VEs que derreteriam painéis comuns. Todas as emendas usam terminais tubulares metálicos — nunca fios desfibrados ou contatos soltos.',
  },
  {
    q: 'Vocês emitem ART (Anotação de Responsabilidade Técnica)?',
    a: 'Sim. Emitimos ART para todas as instalações, cumprindo rigorosamente as exigências de prevenção a incêndio do Corpo de Bombeiros (AVCB) e as normas ABNT NBR 17019 e NBR 5410. Sua instalação estará 100% regularizada.',
  },
]

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('Todos')

  const filtered = activeFilter === 'Todos' ? projects : projects.filter(p => p.category === activeFilter)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-['Inter',sans-serif] selection:bg-[#4ADE80] selection:text-black">

      {/* ── Nav ──────────────────────────────────────────── */}
      <nav aria-label="Navegação principal" className="sticky top-0 z-50 bg-[#0a0a0a]/85 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          <a href="#" className="text-xl sm:text-2xl font-bold tracking-tighter">
            GYNTEC<span className="text-[#4ADE80]">H</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            {['Sobre', 'Serviços', 'Projetos', 'FAQ', 'Contato'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <button
            className="md:hidden p-2 -mr-2 text-gray-400 hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/5 bg-[#0a0a0a] animate-slide-down">
            <div className="flex flex-col px-5 py-4 gap-0">
              {[
                { label: 'Sobre', href: '#sobre' },
                { label: 'Serviços', href: '#serviços' },
                { label: 'Projetos', href: '#projetos' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contato', href: '#contato' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-base font-medium text-gray-300 hover:text-white border-b border-white/5 last:border-0 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full"
              >
                <Button className="w-full rounded-full h-12 text-sm font-semibold">
                  Falar com Elias no WhatsApp
                </Button>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero ─────────────────────────────────────────── */}
      <main id="main-content">
      <section className="relative overflow-hidden bg-[#0a0a0a]" style={{ minHeight: 'calc(100svh - 4rem)' }}>
        {/* Green radial glow */}
        <div
          className="pointer-events-none absolute left-1/2 -translate-x-1/2"
          style={{
            bottom: '-80px',
            width: '700px',
            height: '700px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(74,222,128,0.40) 0%, rgba(74,222,128,0.12) 40%, transparent 70%)',
            filter: 'blur(40px)',
            zIndex: 0,
          }}
        />

        {/* Text */}
        <div className="relative text-center px-6 select-none pt-32 sm:pt-[clamp(3.5rem,7vh,5.5rem)]" style={{ zIndex: 10 }}>
          <h1
            className="font-bold leading-[1.02] text-gradient-white"
            style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5.8rem)', letterSpacing: '-0.03em' }}
          >
            Olá, eu sou Elias
          </h1>
          <h2
            className="font-bold leading-[1.02] mt-2 text-gradient-slate"
            style={{ fontSize: 'clamp(1.7rem, 5vw, 4.4rem)', letterSpacing: '-0.025em' }}
          >
            Instale seu carregador elétrico
          </h2>
        </div>

        {/* Photo */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[100vw] md:w-[min(680px,62vw)]"
          style={{ zIndex: 2 }}
        >
          <picture>
            <source
              type="image/avif"
              srcSet="/elias-480.avif 480w, /elias-768.avif 768w, /elias-1024.avif 1024w"
              sizes="(max-width: 767px) 100vw, min(680px, 62vw)"
            />
            <source
              type="image/webp"
              srcSet="/elias-480.webp 480w, /elias-768.webp 768w, /elias-1024.webp 1024w"
              sizes="(max-width: 767px) 100vw, min(680px, 62vw)"
            />
            <img
              src="/elias-768.png"
              width={768}
              height={773}
              alt="Elias Maximiano Barbo"
              className="w-full h-auto object-contain select-none mask-fade-bottom"
              style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.88)' }}
              draggable={false}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>

        {/* Tags — desktop */}
        {[
          { label: 'Segurança', style: { left: '19%', top: '44%' } },
          { label: 'Engenharia', style: { right: '19%', top: '44%' } },
          { label: 'Instalação Profissional', style: { left: '14%', top: '65%' } },
          { label: 'Conformidade ABNT', style: { right: '14%', top: '65%' } },
        ].map((tag) => (
          <div
            key={tag.label}
            className="hidden md:block absolute rounded-full border border-[#4ADE80]/55 bg-[#0d0d0d]/80 backdrop-blur-md px-5 py-2 text-sm font-medium text-[#4ADE80] whitespace-nowrap"
            style={{ ...tag.style, zIndex: 5 }}
          >
            {tag.label}
          </div>
        ))}

        {/* Tags — mobile */}
        {[
          { label: 'Segurança', style: { left: '14%', top: '47%' } },
          { label: 'Engenharia', style: { right: '14%', top: '47%' } },
          { label: 'Inst. Profissional', style: { left: '2%', top: '62%' } },
          { label: 'Conf. ABNT', style: { right: '2%', top: '62%' } },
        ].map((tag) => (
          <div
            key={tag.label}
            className="md:hidden absolute rounded-full border border-[#4ADE80]/55 bg-[#0d0d0d]/80 backdrop-blur-md px-3 py-1.5 text-[11px] font-medium text-[#4ADE80] whitespace-nowrap"
            style={{ ...tag.style, zIndex: 5 }}
          >
            {tag.label}
          </div>
        ))}

        {/* Bottom fade */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-28"
          style={{ background: 'linear-gradient(to bottom, transparent, #0a0a0a)', zIndex: 6 }}
        />
      </section>

      {/* ── Stats ────────────────────────────────────────── */}
      <section className="border-y border-white/5 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 text-center">
            {[
              { value: '20+', label: 'Anos de Experiência' },
              { value: '50+', label: 'Instalações Realizadas' },
              { value: '3', label: 'Modalidades de Serviço' },
              { value: '100%', label: 'Conformidade ABNT' },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center py-6 px-4"
                style={{
                  borderRight: i < 3 ? '1px solid rgba(255,255,255,0.05)' : undefined,
                  borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.05)' : undefined,
                }}
              >
                <div className="text-4xl sm:text-5xl font-bold text-[#4ADE80] mb-1.5 tabular-nums" style={{ letterSpacing: '-0.02em' }}>{stat.value}</div>
                <div className="text-[11px] sm:text-xs text-gray-400 uppercase tracking-widest leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ────────────────────────────────────── */}
      <section id="projetos" className="py-20 sm:py-28 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-12 gap-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] max-w-2xl" style={{ letterSpacing: '-0.025em' }}>
              Tipos de serviços que disponibilizamos
            </h2>

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    'px-5 py-2 rounded-full text-sm font-medium transition-colors border',
                    activeFilter === filter
                      ? 'bg-[#4ADE80] text-black border-[#4ADE80]'
                      : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30'
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((project) => (
              <a key={project.id} href="/portfolio" className="group block">
                <div className="relative overflow-hidden rounded-3xl aspect-[4/3] mb-4 bg-[#141414]">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div className="ml-auto w-10 h-10 rounded-full bg-[#4ADE80] flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-black" />
                    </div>
                  </div>
                </div>
                <div className="px-1">
                  <h3 className="text-lg sm:text-xl font-bold mb-1">{project.title}</h3>
                  <p className="text-[#4ADE80] text-sm">{project.category}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <Testimonials />

      {/* ── About ────────────────────────────────────────── */}
      <section id="sobre" className="py-20 sm:py-28 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start md:items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] mb-8" style={{ letterSpacing: '-0.025em' }}>
                Da Inspeção Elétrica à Integração Completa do Seu Ecossistema de Carga.
              </h2>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <Button className="rounded-full h-12 px-8 text-sm font-semibold">
                  Saiba Mais
                </Button>
              </a>
            </div>
            <div className="space-y-5 text-base sm:text-lg text-gray-400 leading-relaxed">
              <p>
                Conheça <strong className="text-white font-semibold">Elias Maximiano Barbo</strong>, fundador da GYNTECH ELÉTRICA MOB.
                Em um mercado inundado por eletricistas novatos seduzidos pela tendência dos VEs, Elias traz o peso de
                mais de <strong className="text-white font-semibold">20 anos de experiência</strong> incontestável na execução
                rigorosa de obras e manutenções elétricas de altíssima complexidade.
              </p>
              <p>
                Não nos limitamos a pendurar um carregador na parede da sua garagem — nós inspecionamos o quadro de
                força primário, calculamos as quedas de tensão operacionais e garantimos que o sistema atue como um
                ecossistema seguro e perfeitamente integrado à sua moradia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section id="serviços" className="py-20 sm:py-28 md:py-32 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08]" style={{ letterSpacing: '-0.025em' }}>
              Especialização Modular: Soluções Para Cada Cenário de Carga — Simples
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {services.map(({ Icon, title, desc }, i) => (
              <div
                key={i}
                className="p-7 sm:p-8 rounded-3xl border border-white/5 bg-[#141414] hover:border-[#4ADE80]/30 transition-colors group"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#1f1f1f] flex items-center justify-center mb-5 sm:mb-6 group-hover:bg-[#4ADE80]/10 transition-colors">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#4ADE80]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ─────────────────────────────────────── */}
      <section className="py-20 sm:py-28 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-10 flex justify-between items-end border-b border-white/10 pb-6">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
              Como Funciona — Do Primeiro Contato à Recarga
            </h3>
            <span className="text-[#4ADE80] hidden md:block text-sm">Processo Simplificado</span>
          </div>

          <div className="space-y-3">
            {steps.map((step, i) => (
              <div
                key={i}
                className="group grid grid-cols-[auto_1fr] md:grid-cols-12 gap-x-5 gap-y-1 items-start md:items-center p-5 sm:p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
              >
                <div className="font-mono text-[#4ADE80] text-base md:col-span-2 row-span-2 md:row-span-1 pt-0.5 md:pt-0">{step.n}</div>
                <div className="text-gray-400 text-xs md:text-sm md:col-span-2 order-last md:order-none col-start-2">
                  {step.label}
                </div>
                <div className="text-base sm:text-lg md:text-xl font-semibold md:col-span-4 col-start-2">
                  {step.role}
                </div>
                <div className="text-gray-400 text-xs sm:text-sm md:col-span-2 col-start-2 md:col-start-auto">
                  {step.detail}
                </div>
                <div className="text-gray-400 text-xs sm:text-sm md:text-right md:col-span-2 col-start-2 md:col-start-auto">
                  {step.loc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section id="faq" className="py-20 sm:py-28 md:py-32 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6" style={{ letterSpacing: '-0.025em' }}>
              Perguntas Frequentes Sobre Infraestrutura Elétrica
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              Tudo que você precisa saber antes de instalar seu carregador.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3 sm:space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-white/10 rounded-2xl bg-[#141414] px-5 sm:px-6"
              >
                <AccordionTrigger className="hover:no-underline py-5 sm:py-6 text-left text-base sm:text-lg font-medium text-white">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 pb-5 sm:pb-6 text-sm sm:text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section id="contato" className="py-20 sm:py-28 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-white/5 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-[#4ADE80] opacity-[0.06] blur-[80px] sm:blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-[#4ADE80] opacity-[0.06] blur-[80px] sm:blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-[1.05] mb-6 sm:mb-8" style={{ letterSpacing: '-0.03em' }}>
                Não Arrisque Seu Patrimônio. — Fale Conosco.
              </h2>
              <p className="text-base sm:text-xl text-gray-400 mb-8 sm:mb-10">
                Proteja o seu veículo, a sua residência e a sua família. Fale agora com nossa engenharia para
                agendar a avaliação técnica em Goiânia e Região Metropolitana.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="w-full h-12 sm:h-14 rounded-full px-6 sm:px-8 text-sm sm:text-base font-semibold">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                    Falar com Elias Barbo no WhatsApp
                  </Button>
                </a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    className="w-full h-12 sm:h-14 rounded-full px-6 sm:px-8 text-sm sm:text-base font-medium"
                  >
                    <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                    @gyntecheletricamob
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-white/10 bg-[#050505] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-5 sm:gap-6">
          <div className="text-xl sm:text-2xl font-bold tracking-tighter">
            GYNTEC<span className="text-[#4ADE80]">H</span>
          </div>

          <p className="text-gray-400 text-xs sm:text-sm text-center order-last md:order-none">
            © {new Date().getFullYear()} GynTech Elétrica Mob. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-4 sm:gap-5 text-gray-400">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#4ADE80] transition-colors" aria-label="Instagram">
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#4ADE80] transition-colors" aria-label="WhatsApp">
              <Phone className="w-5 h-5" />
            </a>
            <a href="https://www.gyntechmob.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-[#4ADE80] transition-colors text-xs sm:text-sm">
              gyntechmob.com.br
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
