import { useLocation } from 'wouter'

export default function NotFound() {
  const [, navigate] = useLocation()

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-['Inter',sans-serif] flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-[#4ADE80] text-sm font-mono mb-4">404</p>
        <h1 className="text-4xl font-bold mb-4">Página não encontrada</h1>
        <p className="text-gray-400 mb-8">Esta página não existe ou foi movida.</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-full bg-[#4ADE80] text-black font-semibold text-sm hover:bg-[#4ADE80]/90 transition-colors"
        >
          Voltar para o início
        </button>
      </div>
    </div>
  )
}
