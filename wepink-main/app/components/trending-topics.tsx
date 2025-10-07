import Link from "next/link"

export default function TrendingTopics() {
  return (
    <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 text-white text-sm py-2 px-4 overflow-hidden whitespace-nowrap">
      <div className="container mx-auto flex items-center justify-center">
        <span className="font-semibold mr-2">#TemNoMagalu:</span>
        <div className="flex-grow overflow-hidden">
          <div className="animate-marquee inline-block">
            <Link href="#" className="hover:underline mx-4">
              Ar condicionado janela 12000 btus
            </Link>
            <Link href="#" className="hover:underline mx-4">
              Aparador de pelos
            </Link>
            <Link href="#" className="hover:underline mx-4">
              Fantasia para festa junina
            </Link>
            <Link href="#" className="hover:underline mx-4">
              Celular Samsung
            </Link>
            <Link href="#" className="hover:underline mx-4">
              Geladeira Frost Free
            </Link>
          </div>
        </div>
        {/* Adicione um estilo para a animação de marquee no globals.css se necessário */}
      </div>
    </div>
  )
}
