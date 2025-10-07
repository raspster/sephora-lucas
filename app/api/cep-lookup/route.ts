import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const cep = searchParams.get("cep")

    if (!cep) {
      return NextResponse.json({ error: "O parâmetro 'cep' é obrigatório." }, { status: 400 })
    }

    // Limpar o CEP para remover caracteres não numéricos
    const cleanCep = cep.replace(/\D/g, "")

    if (cleanCep.length !== 8) {
      return NextResponse.json({ error: "CEP inválido. Deve conter 8 dígitos." }, { status: 400 })
    }

    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
    const data = await response.json()

    if (response.ok && !data.erro) {
      return NextResponse.json({
        cep: data.cep,
        city: data.localidade,
        state: data.uf,
        address: data.logradouro,
        neighborhood: data.bairro,
      })
    } else {
      return NextResponse.json({ error: "CEP não encontrado ou inválido." }, { status: 404 })
    }
  } catch (error) {
    console.error("Erro ao buscar CEP:", error)
    return NextResponse.json({ error: "Erro interno do servidor ao buscar CEP." }, { status: 500 })
  }
}
