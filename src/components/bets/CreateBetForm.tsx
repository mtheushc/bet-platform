"use client";

import { useState } from "react";

interface CreateBetFormProps {
  onBetCreated: (bet: {
    id: string;
    title: string;
    amount: number;
    opponent: string;
    description: string;
    status: "pending" | "active" | "won" | "lost";
  }) => void;
}

export function CreateBetForm({ onBetCreated }: CreateBetFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    opponent: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const amountNum = parseFloat(formData.amount);
    if (!formData.title || !formData.opponent || isNaN(amountNum) || amountNum <= 0) {
      alert("Por favor, preencha todos os campos corretamente");
      return;
    }

    onBetCreated({
      id: Math.random().toString(36).substring(2, 11),
      title: formData.title,
      amount: amountNum,
      opponent: formData.opponent,
      description: formData.description,
      status: "pending",
    });

    setFormData({
      title: "",
      amount: "",
      opponent: "",
      description: "",
    });
  };

  return (
    <div className="max-w-lg w-full space-y-4">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6 border border-zinc-200/50">
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              Título da Aposta
            </label>
            <input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ex: Quem vence o round 1"
              className="w-full bg-zinc-100 dark:bg-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              Valor (R$)
            </label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              placeholder="Ex: 50.00"
              className="w-full bg-zinc-100 dark:bg-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
              Oponente
            </label>
            <input
              value={formData.opponent}
              onChange={(e) => setFormData({ ...formData, opponent: e.target.value })}
              placeholder="Ex: João"
              className="w-full bg-zinc-100 dark:bg-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
            Descrição
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Detalhes adicionais sobre a aposta"
            rows={3}
            className="w-full bg-zinc-100 dark:bg-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded hover:bg-primary/90 transition-colors font-medium"
        >
          Criar Aposta
        </button>
      </form>
    </div>
  );
}