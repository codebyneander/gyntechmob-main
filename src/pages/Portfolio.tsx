import { ArrowLeft, Phone } from 'lucide-react'
import { InstagramIcon, YoutubeIcon } from '@/components/icons'
import { useLocation } from 'wouter'
import { Button } from '@/components/ui/button'

const WHATSAPP_URL = 'https://wa.me/556293343548?text=Ol%C3%A1%20Elias!'
const INSTAGRAM_URL = 'https://www.instagram.com/gyntecheletricamob'

const VIDEO_SLOTS = [
  { id: 1, title: 'Instalação Residencial', category: 'Residencial', youtubeId: 'CK3H1hqVlOw' },
  { id: 2, title: 'Instalação Residencial', category: 'Residencial', youtubeId: 'x_mF0bFx2OU' },
  { id: 3, title: 'Instalação Residencial', category: 'Residencial', youtubeId: 'yCo2duEa2Kw' },
  { id: 4, title: 'Instalação Residencial', category: 'Residencial', youtubeId: 'ukFtMHzpeTA' },
  { id: 5, title: 'Instalação Residencial', category: 'Residencial', youtubeId: 'WoQSwa6JMME' },
  { id: 6, title: 'Instalação Residencial', category: 'Residencial', youtubeId: '3eVyKJkQVCk' },
]

export default function PortfolioPage() {
  const [, navigate] = useLocation()

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-['Inter',sans-serif] selection:bg-[#4ADE80] selection:text-black">

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/85 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          <a href="/" className="text-xl sm:text-2xl font-bold tracking-tighter">
            GYNTEC<span className="text-[#4ADE80]">H</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="/#sobre" className="hover:text-white transition-colors">Sobre</a>
            <a href="/#serviços" className="hover:text-white transition-colors">Serviços</a>
            <a href="/portfolio" className="text-white">Portfólio</a>
            <a href="/#faq" className="hover:text-white transition-colors">FAQ</a>
            <a href="/#contato" className="hover:text-white transition-colors">Contato</a>
          </div>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hidden md:block">
            <Button className="rounded-full h-10 px-6 text-sm font-semibold">
              Falar com Elias
            </Button>
          </a>
        </div>
      </nav>

      <main id="main-content">
      {/* Header */}
      <section className="pt-16 sm:pt-20 pb-10 sm:pb-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm mb-6 sm:mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Voltar para o início
          </button>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5 sm:gap-6">
            <div>
              <div className="inline-block mb-3 sm:mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs sm:text-sm font-medium text-gray-300">
                Instalações Realizadas
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-3 sm:mb-4">
                Nosso Portfólio
              </h1>
              <p className="text-gray-400 text-base sm:text-lg max-w-xl">
                Assista aos registros reais das instalações realizadas pela GynTech Elétrica Mob em Goiânia e região.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {VIDEO_SLOTS.map((slot) => (
              <div key={slot.id} className="group">
                {slot.youtubeId ? (
                  <div
                    className="relative rounded-3xl overflow-hidden bg-[#141414] border border-white/5"
                    style={{ aspectRatio: '9/16' }}
                  >
                    <iframe
                      src={`https://www.youtube.com/embed/${slot.youtubeId}`}
                      title={slot.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                      style={{ border: 'none' }}
                    />
                  </div>
                ) : (
                  <div
                    className="relative rounded-3xl overflow-hidden bg-[#141414] border border-white/5 border-dashed hover:border-[#4ADE80]/30 transition-colors flex flex-col items-center justify-center gap-4"
                    style={{ aspectRatio: '9/16' }}
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/5 flex items-center justify-center">
                      <YoutubeIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#4ADE80]/60" />
                    </div>
                    <div className="text-center px-6">
                      <p className="text-white/60 text-sm font-medium mb-1">{slot.title}</p>
                      <p className="text-white/30 text-xs">Vídeo em breve</p>
                    </div>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                      <span className="text-xs text-[#4ADE80]/50 border border-[#4ADE80]/20 rounded-full px-3 py-1">
                        {slot.category}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-3 sm:mt-4 px-1">
                  <h3 className="text-base sm:text-lg font-bold mb-1">{slot.title}</h3>
                  <p className="text-[#4ADE80] text-sm">{slot.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-white/5 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-[#4ADE80] opacity-[0.06] blur-[80px] sm:blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-[#4ADE80] opacity-[0.06] blur-[80px] sm:blur-[100px] rounded-full pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight mb-4 sm:mb-6">
                Quer sua instalação aqui também?
              </h2>
              <p className="text-gray-400 text-base sm:text-lg mb-7 sm:mb-8">
                Fale com o Elias e agende uma visita técnica gratuita.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="w-full h-12 sm:h-14 rounded-full px-6 sm:px-8 text-sm sm:text-base font-semibold">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                    Falar com Elias no WhatsApp
                  </Button>
                </a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full h-12 sm:h-14 rounded-full px-6 sm:px-8 text-sm sm:text-base font-medium">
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

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050505] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-5">
          <div className="text-xl sm:text-2xl font-bold tracking-tighter">
            GYNTEC<span className="text-[#4ADE80]">H</span>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm order-last md:order-none">
            © {new Date().getFullYear()} GynTech Elétrica Mob. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 sm:gap-5 text-gray-400">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#4ADE80] transition-colors" aria-label="Instagram">
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#4ADE80] transition-colors" aria-label="WhatsApp">
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
