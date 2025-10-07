"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface CepModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (cep: string, city: string) => void
}

export default function CepModal({ isOpen, onClose, onConfirm }: CepModalProps) {
  const [cepInput, setCepInput] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Impedir o scroll quando o modal estiver aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isOpen])

  const formatCep = (value: string) => {
    const cleanValue = value.replace(/\D/g, "") // Remove tudo que não é dígito
    if (cleanValue.length > 5) {
      return `${cleanValue.slice(0, 5)}-${cleanValue.slice(5, 8)}`
    }
    return cleanValue
  }

  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatCep(e.target.value)
    setCepInput(formattedValue)
    setError(null) // Limpa o erro ao digitar
  }

  const handleConfirm = async () => {
    const cleanCep = cepInput.replace(/\D/g, "")

    if (cleanCep.length !== 8) {
      setError("Por favor, digite um CEP válido com 8 dígitos.")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/cep-lookup?cep=${cleanCep}`)
      const data = await response.json()

      if (response.ok && data.city) {
        onConfirm(data.cep, data.city)
        onClose()
      } else {
        setError(data.error || "Não foi possível encontrar o CEP. Verifique e tente novamente.")
      }
    } catch (err) {
      console.error("Erro ao buscar CEP:", err)
      setError("Erro ao conectar com o servidor. Tente novamente mais tarde.")
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 animate-fade-in overflow-hidden">
        {/* Modal Header */}
        <div className="bg-casasbahia-blue text-white p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Escolha sua localização</h2>
          {/* Botão X modificado: removido variant="ghost" e adicionado p-2 rounded-full */}
          <Button onClick={onClose} className="text-white hover:bg-blue-700 p-2 rounded-full">
            <X className="h-6 w-6" />
          </Button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          <p className="text-gray-700 text-base">
            A gente te ajuda a encontrar o seu produto com menor frete e prazo de entrega.
          </p>

          <div className="space-y-2">
            <Label htmlFor="cep-input" className="text-gray-800">
              Digite seu CEP
            </Label>
            <Input
              id="cep-input"
              type="text"
              placeholder="_____-___"
              value={cepInput}
              onChange={handleCepChange}
              maxLength={9} // 5 dígitos + hífen + 3 dígitos
              className="text-lg py-6"
              disabled={isLoading}
            />
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>

          {/* Botão Confirmar modificado: adicionado opacity-100 */}
          <Button
            onClick={handleConfirm}
            className="bg-casasbahia-blue hover:bg-blue-700 text-white w-full py-6 text-lg opacity-100"
            disabled={isLoading}
          >
            {isLoading ? "Confirmando..." : "Confirmar"}
          </Button>
        </div>
      </div>
    </div>
  )
}
