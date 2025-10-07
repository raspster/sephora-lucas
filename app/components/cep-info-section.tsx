"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, ChevronRight } from "lucide-react" // Alterado Truck para MapPin, adicionado ChevronRight
import Link from "next/link"
import CepModal from "./cep-modal"

export default function CepInfoSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [cepInfo, setCepInfo] = useState<{ cep: string; city: string } | null>(null)

  const handleOpenModal = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleConfirmCep = (cep: string, city: string) => {
    setCepInfo({ cep, city })
  }

  return (
    <div className="bg-magalu-blue py-3 px-4">
      {" "}
      {/* Fundo azul Magalu */}
      <div className="container mx-auto flex items-center justify-between">
        <Link href="#" onClick={handleOpenModal} className="flex items-center text-white hover:text-gray-200">
          <MapPin className="h-5 w-5 mr-2 text-white" /> {/* Ícone de localização branco */}
          {cepInfo ? (
            <span className="font-medium">
              Entregar em: {cepInfo.cep} - {cepInfo.city}
            </span>
          ) : (
            <span className="font-medium">Ver ofertas para minha região</span>
          )}
          <ChevronRight className="h-4 w-4 ml-1 text-white" /> {/* Seta para a direita */}
        </Link>
        {/* Removido o ícone de acessibilidade, pois não está no layout do Magalu */}
      </div>
      <CepModal isOpen={isModalOpen} onClose={handleCloseModal} onConfirm={handleConfirmCep} />
    </div>
  )
}
