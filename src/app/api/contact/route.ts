
import { Resend } from "resend";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;

    if (!apiKey || !contactEmail) {
      return Response.json(
        { error: "Configuração do serviço de email em falta." },
        { status: 500 }
      );
    }

    // Verificar o tamanho do pedido
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > 20_000) {
      return Response.json(
        { error: "O pedido é demasiado grande." },
        { status: 413 }
      );
    }

    // Identificar o visitante
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip =
      request.headers.get("x-real-ip") ||
      forwardedFor?.split(",")[0]?.trim() ||
      "unknown";

    // Configurar o controlo de frequência
    const redis = Redis.fromEnv();

    const ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "15 m"),
      analytics: true,
      prefix: "consultoria-financeira:contact",
    });

    const { success, reset } = await ratelimit.limit(ip);

    if (!success) {
      const segundosRestantes = Math.max(
        1,
        Math.ceil((reset - Date.now()) / 1000)
      );

      return Response.json(
        {
          error:
            "Atingiu o limite de pedidos. Aguarde alguns minutos antes de tentar novamente.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(segundosRestantes),
          },
        }
      );
    }

    const body = await request.json();

    // Protecção Honeypot
    if (String(body.website ?? "").trim() !== "") {
      return Response.json(
        { success: true, message: "Pedido recebido." },
        { status: 200 }
      );
    }

    // Recolher os dados
    const nome = String(body.nome ?? "").trim();
    const empresa = String(body.empresa ?? "").trim();
    const email = String(body.email ?? "").trim();
    const telefone = String(body.telefone ?? "").trim();
    const servico = String(body.servico ?? "").trim();
    const mensagem = String(body.mensagem ?? "").trim();

    // Validar campos obrigatórios
    if (!nome || !email || !telefone || !servico || !mensagem) {
      return Response.json(
        { error: "Preencha todos os campos obrigatórios." },
        { status: 400 }
      );
    }

    // Limitar comprimento dos campos
    if (
      nome.length > 120 ||
      empresa.length > 150 ||
      email.length > 254 ||
      telefone.length > 40 ||
      servico.length > 100 ||
      mensagem.length > 3000
    ) {
      return Response.json(
        { error: "Um ou mais campos excedem o limite permitido." },
        { status: 400 }
      );
    }

    // Validar email
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValido) {
      return Response.json(
        { error: "Introduza um endereço de email válido." },
        { status: 400 }
      );
    }

    // Enviar email
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "Consultoria Financeira <onboarding@resend.dev>",
      to: [contactEmail],
      replyTo: email,
      subject: `Novo pedido de consultoria: ${servico}`,
      text: `
NOVO PEDIDO DE CONSULTORIA FINANCEIRA

Nome: ${nome}
Empresa: ${empresa || "Não indicada"}
Email: ${email}
Telefone: ${telefone}
Serviço pretendido: ${servico}

Mensagem:
${mensagem}
      `,
    });

    if (error) {
      console.error("Erro Resend:", error);

      return Response.json(
        { error: "Não foi possível enviar o pedido. Tente novamente." },
        { status: 500 }
      );
    }

    return Response.json(
      {
        success: true,
        message: "Pedido enviado com sucesso!",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro na API de contacto:", error);

    return Response.json(
      { error: "Ocorreu um erro ao processar o pedido." },
      { status: 500 }
    );
  }
}
