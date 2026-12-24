"use client";

import { useState, useEffect } from "react";
import { BetCard } from "@/components/bets/BetCard";
import { CreateBetForm } from "@/components/bets/CreateBetForm";
import { PaymentForm } from "@/components/payments/PaymentForm";

interface Bet {
  id: string;
  title: string;
  amount: number;
  status: "pending" | "active" | "won" | "lost";
  opponent: string;
  description: string;
}

export default function Dashboard() {
  const [bets, setBets] = useState<Bet[]>([]);
  const [betAmount, setBetAmount] = useState(0);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedBet, setSelectedBet] = useState<Bet | null>(null);

  // Fetch bets from server or localStorage
  useEffect(() => {
    const stored = localStorage.getItem("bets");
    if (stored) {
      setBets(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bets", JSON.stringify(bets));
  }, [bets]);

  const handleCreateBet = (bet: Bet) => {
    setBets([bet, ...bets]);
  };

  const handleViewPayment = (bet: Bet) => {
    setSelectedBet(bet);
    setShowPayment(true);
  };

  const handlePaymentSuccess = (paymentId: string) => {
    // Update bet status after successful payment
    setBets(
      bets.map((b) => 
        b.id === selectedBet?.id 
          ? { ...b, status: "active" } 
          : b
      )
    );
    setShowPayment(false);
    alert(`Pagamento aprovado! ID: ${paymentId}`);
  };

  const handlePaymentError = (error: string) => {
    alert(`Erro no pagamento: ${error}`);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark-bg-black">
      <nav className="bg-white dark:bg-zinc-800 shadow-sm border-b border-zinc-200/50">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-primary flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path className="stroke-2" strokeLinecap="round" strokeLinejoin="round" d="M12 6.253a5.998 5.998 0 0 1 0 8.12 5.998 5.998 0 0 1 0-8.12Zm.041 2.886h.053c.538 0 1.023.108 1.485.323l.938 1.363a.75.75 0 0 0 .699.193h.094l.928-1.362a.75.75 0 0 0-.193-.699h-.018l-.93-1.362a1.5 1.5 0 0 0-.699-.323ZM7.5 4.213a.75.75 0 0 1 .698.07L12 8.026l4.5-3.813a.75.75 0 0 1 1.195.54l-.938 1.362A7.502 7.502 0 0 1 12 1.383a7.502 7.502 0 0 1-.618.053l-.938.598a.75.75 0 0 0 .145 1.077l.933.604c.097.063.155.163.18.282l-.933 3.996m0-3.996a.75.75 0 0 0-.698.07L7.5 1.188a.75.75 0 0 1 .028-.33Zm14.28 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"/>
              </svg>
            </div>
            <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Plataforma de Apostas</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-zinc-500 text-sm">Olá, lutador!</span>
          </div>
        </div>
      </nav>

      <main className="max-w-[1400px] mx-auto p-6">
        {/* Create Bet Section */}
        <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6 border border-zinc-200/50 mb-6">
          <h2 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 mb-4">Nova Aposta</h2>
          <CreateBetForm onBetCreated={handleCreateBet} />
        </div>

        {/* Bets List */}
        <div>
          <h2 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 mb-4">Minhas Apostas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bets.map((bet) => (
              <BetCard
                key={bet.id}
                id={bet.id}
                title={bet.title}
                amount={bet.amount}
                status={bet.status}
                opponent={bet.opponent}
                description={bet.description}
              />
            ))}
          </div>
        </div>

        {/* Payment Modal */}
        {selectedBet && showPayment && (
          <PaymentForm
            betAmount={selectedBet.amount}
            onPaymentSuccess={handlePaymentSuccess}
            onPaymentError={handlePaymentError}
          />
        )}
      </main>
    </div>
  );
}