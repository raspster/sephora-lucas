"use server";

import { z } from "zod";

// Schema de validação para o número de telefone
const phoneSchema = z.object({
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos"),
});

// Tipo para a resposta da API
type ApiResponse = {
  success: boolean;
  code?: string;
  qrcode?: string;
  error?: string;
  instanceId?: string;
};

// Tipo para a resposta da API de status
type StatusResponse = {
  success: boolean;
  connected: boolean;
  smartphoneConnected: boolean;
  error?: string;
  message?: string;
};

type InstanceFromApi = {
  id: string;
  name: string;
  token: string;
  owner: string;
  profileName: string;
  profilePictureUrl: string | null;
  profileStatus: string;
  connectionStatus: string; // open, close, connecting
  serverUrl: string;
  apikey: string;
  integration?: {
    integration: string;
    webhook_wa_business: string;
  };
};

type InstanceCheckResult = {
  id: string;
  name: string;
  token: string;
  connectionStatus: string;
};

// Função para obter o código do WhatsApp
export async function getWhatsAppCode(
  formData: FormData
): Promise<ApiResponse> {
  try {
    // Extrair e validar o número de telefone
    const phone = formData.get("phone") as string;
    const result = phoneSchema.safeParse({ phone });

    if (!result.success) {
      return {
        success: false,
        error:
          "Número de telefone inválido. Digite pelo menos 10 dígitos incluindo o DDD.",
      };
    }

    // Remover caracteres não numéricos
    const cleanPhone = phone.replace(/\D/g, "");

    // Adicionar o prefixo "55" ao número de telefone
    const formattedPhone = `55${cleanPhone}`;

    // Obter as variáveis de ambiente
    // Usando a nova URL base fornecida
    const baseUrl = "http://188.34.185.118:1111";
    // const instanceId = process.env.INSTANCE_ID
    // const instanceToken = process.env.INSTANCE_TOKEN
    // const clientToken = process.env.CLIENT_TOKEN

    // const credenciais = await getFirstDisconnectedInstance();

    // if (!credenciais) {
    //   return {
    //     success: false,
    //     error: "Configuração da API incompleta",
    //   };
    // }

    const genereateName = "INSTA-" + Math.floor(Math.random() * 1000000);
    const createConnection = await fetch(`${baseUrl}/instance/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: "B6D711FCDE4D4FD5936544120E713976",
      },
      body: JSON.stringify({ instanceName: genereateName, token: genereateName }),
    })

    if(!createConnection.ok) {
      throw new Error(`Erro ao criar conexão: ${createConnection.status}`);
    }

    console.log(formattedPhone)
    // Construir a URL da API para obter o código
    const apiUrl = `${baseUrl}/instance/connect/${genereateName}/?number=${formattedPhone}`;

    console.log("API URL:", apiUrl); // Para debug
    console.log("Número formatado:", formattedPhone); // Para debug

    const clientSec = "B6D711FCDE4D4FD5936544120E713976";
    // Fazer a requisição para a API com o cabeçalho Client-Token

    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        apikey: clientSec,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Erro na API: ${response.status}`);
    }

    const data = await response.json();
    console.log("API Response:", data); // Para debug

    if(data.instance && data.instance.status === "close") {
      return getWhatsAppCode(formData)
    }

    // Verificar se a resposta contém o código
    if (data && data.code) {
      return {
        success: true,
        code: data.pairingCode,
        qrcode: data.base64,
        instanceId: genereateName,
      };
    } else {
      return {
        success: false,
        error: "Código não encontrado na resposta da API",
      };
    }
  } catch (error) {
    console.error("Erro ao obter código:", error);
    return {
      success: false,
      error: "Erro ao processar a solicitação do código",
    };
  }
}

// Função para verificar o status da instância
export async function checkInstanceStatus(
  instanceId: string | null
): Promise<StatusResponse> {
  try {
    if (instanceId == null) {
      return {
        success: false,
        connected: false,
        smartphoneConnected: false,
        error: "Configuração da API incompleta",
      };
    }

    const urlapi = "http://188.245.202.11/instance/fetchInstances";

    const respt = await fetch(urlapi, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        apikey: "B6D711FCDE4D4FD5936544120E713976",
      },
      cache: "no-store",
    });

    if (!respt.ok) {
      throw new Error(`Erro ao buscar instâncias: ${respt.status}`);
    }

    const data = await respt.json();


    // Verificar se a instância está conectada
    
    const instancex = data.find((x: any) => x.instance.instanceName === instanceId)
    console.log(instancex)
    if (instancex) {
      const connected = instancex.instance.status === "open";
      return {
        success: true,
        connected: connected,
        smartphoneConnected: false,
        message: connected ? "WhatsApp conectado" : "WhatsApp não conectado",
      };
    } else {
      return {
        success: false,
        connected: false,
        smartphoneConnected: false,
        error: "Resposta de status inválida",
      };
    }
  } catch (error) {
    console.error("Erro ao verificar status:", error);
    return {
      success: false,
      connected: false,
      smartphoneConnected: false,
      error: "Erro ao verificar o status da instância",
    };
  }
}
