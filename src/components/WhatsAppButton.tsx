import { WhatsappIcon } from '@/components/icons'

const WHATSAPP_URL = 'https://wa.me/556293343548?text=Ol%C3%A1%20Elias!'

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Elias no WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50"
    >
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping"
        style={{ backgroundColor: 'rgba(74,222,128,0.35)', animationDuration: '2s' }}
      />

      {/* Button */}
      <span
        className="relative flex items-center justify-center w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full shadow-lg transition-transform duration-200 group-hover:scale-110 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #4ADE80, #22c55e)',
          boxShadow: '0 4px 24px rgba(74,222,128,0.45)',
        }}
      >
        <WhatsappIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
      </span>

      {/* Tooltip */}
      <span className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-[#141414] border border-white/10 px-3 py-1.5 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:block">
        Falar com Elias
      </span>
    </a>
  )
}
