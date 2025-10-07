import { type NextRequest, NextResponse } from "next/server"
import QRCode from "qrcode"

export async function GET(request: NextRequest) {
  try {
    // Obter o texto do QR Code da query string
    const searchParams = request.nextUrl.searchParams
    const text = searchParams.get("text")

    if (!text) {
      return NextResponse.json({ error: "O parâmetro text é obrigatório" }, { status: 400 })
    }

    // Gerar o QR Code como uma string base64
    const qrCodeDataURL = await QRCode.toDataURL(text, {
      errorCorrectionLevel: "H",
      margin: 1,
      width: 200,
      color: {
        dark: "#000000",
        light: "#ffffff",
      },
    })

    // Extrair apenas a parte base64 da string data URL
    const base64Data = qrCodeDataURL.split(",")[1]

    // Retornar o QR Code como JSON
    return NextResponse.json({ qrcode: base64Data })
  } catch (error) {
    console.error("Erro ao gerar QR Code:", error)
    return NextResponse.json({ error: "Erro ao gerar QR Code" }, { status: 500 })
  }
}
