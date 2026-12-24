import type { NextApiRequest, NextApiResponse } from "next";

// Asaas API configuration - get key from environment variables
const ASAAS_API_KEY = process.env.ASAAS_API_KEY || "sua-chave-api-aaas-aqui"; // fix: node-fetch compatibility
const ASAAS_BASE_URL = "https://api.asaas.com/v3";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { amount, email } = req.body;

    if (!amount || !email) {
      return res.status(400).json({ error: "Amount and email are required" });
    }

    // Create customer in Asaas if not exists
    const customerResponse = await fetch(`${ASAAS_BASE_URL}/customers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "access_token": ASAAS_API_KEY,
      },
      body: JSON.stringify({
        name: "Usuário da Plataforma",
        email: email,
        cpfCnpj: "00000000000", // Simplified for demo - should be validated
        type: "person",
      }),
    });

    const customerData = await customerResponse.json();

    if (!customerResponse.ok) {
      // Customer might already exist, try to find by email
      // For now, we'll proceed with the customer creation response
    }

    // Create Pix payment
    const paymentResponse = await fetch(`${ASAAS_BASE_URL}/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "access_token": ASAAS_API_KEY,
      },
      body: JSON.stringify({
        customerId: customerData.id,
        email: email,
        amount: Math.round(amount * 100), // Asaas uses cents
        description: "Plataforma de apostas - aposta com amigo",
        expirationDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 24 hours
        type: "Pix",
      }),
    });

    const paymentData = await paymentResponse.json();

    if (!paymentResponse.ok) {
      return res.status(400).json({ error: paymentData.message || "Erro ao criar pagamento" });
    }

    res.status(200).json({
      paymentId: paymentData.id,
      paymentLink: paymentData.paymentLink,
      qrCode: paymentData.qrCode,
      boletoLink: paymentData.boletoLink,
    });

  } catch (error) {
    console.error("Asaas payment error:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}