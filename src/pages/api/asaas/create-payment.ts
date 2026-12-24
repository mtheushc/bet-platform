export default function handler(
  req,
  res
) {
  // Rota temporária - Asaas será configurado depois
  res.status(200).json({ 
    message: "Rota Asaas - configurar depois",
    status: "pending"
  })
}