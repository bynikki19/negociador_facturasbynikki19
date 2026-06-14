import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { billType, company, amount, months, note } = req.body;

  if (!billType || !company || !amount || !months) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: `Eres un experto negociador de facturas en España. El usuario quiere reducir su factura de ${billType}.

Datos:
- Compañía: ${company}
- Factura mensual actual: ${amount}€
- Tiempo como cliente: ${months} meses
- Contexto adicional: ${note || "Ninguno"}

Genera en español:
1. Un EMAIL persuasivo a atención al cliente. Debe mencionar la fidelidad del cliente, que ha visto ofertas mejores en la competencia, y que si no mejoran condiciones valorará cambiarse. Tono educado pero firme.
2. Un GUIÓN telefónico con frases literales, paso a paso: apertura, presión, cierre.

Responde SOLO con JSON válido, sin markdown, sin texto adicional:
{"email":{"asunto":"...","cuerpo":"..."},"guion":"..."}`,
        },
      ],
    });

    const raw = message.content.map((i) => i.text || "").join("");
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return res.status(200).json(parsed);
  } catch (error) {
    console.error("Error Anthropic:", error);
    return res.status(500).json({ error: "Error generando la negociación" });
  }
}
