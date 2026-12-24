"use client";

import { useState } from "react";

interface PaymentFormProps {
  betAmount: number;
  onPaymentSuccess: (paymentId: string) => void;
  onPaymentError: (error: string) => void;
}

export function PaymentForm({ 
  betAmount, 
  onPaymentSuccess, 
  onPaymentError 
}: PaymentFormProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCreatePayment = async () => {
    if (!email.trim()) {
      onPaymentError("Por favor, informe seu e-mail");
      return;
    }

    setIsLoading(true);
    try {
      // Asaas API - Create Pix payment
      const response = await fetch("/api/asaas/create-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: betAmount,
          email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        onPaymentError(data.error || "Erro ao criar pagamento");
        return;
      }

      onPaymentSuccess(data.paymentId || data.id);
    } catch (error) {
      onPaymentError("Erro de conexão com o servidor");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6 border border-zinc-200/50 max-w-md w-full">
      <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 mb-4">
        Pagar R$ {betAmount.toFixed(2)}
      </h3>
      
      {isLoading ? (
        <p className="text-zinc-500">Processando pagamento...</p>
      ) : (
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              E-mail para recebimento
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full bg-zinc-100 dark:bg-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            onClick={handleCreatePayment}
            disabled={isLoading}
            className="w-full bg-primary text-white py-2 rounded hover:bg-primary/90 transition-colors font-medium disabled:opacity-50"
          >
            {isLoading ? "Processando..." : "Pagar com PIX"}
          </button>
        </form>
      )}
    </div>
  );
}