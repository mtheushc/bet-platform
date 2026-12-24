"use client";

import { useState } from "react";

interface BetCardProps {
  id: string;
  title: string;
  amount: number;
  status: "pending" | "active" | "won" | "lost";
  opponent: string;
  description: string;
}

export function BetCard({ id, title, amount, status, opponent, description }: BetCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newStatus, setNewStatus] = useState<"pending" | "active" | "won" | "lost">(status);

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-lg shadow p-6 border border-zinc-200/50">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100">{title}</h3>
          <p className="text-zinc-500 text-sm mt-1">{description}</p>
          <div className="flex items-center gap-2 mt-3">
            <span className="text-zinc-400 text-sm">R$ {amount.toFixed(2)}</span>
            <span className="text-zinc-400 text-xs">vs {opponent}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <select
            className="bg-zinc-100 dark:bg-zinc-700 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value as "pending" | "active" | "won" | "lost")}
            disabled={isEditing}
          >
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="won">Won</option>
            <option value="lost">Lost</option>
          </select>
          {isEditing && (
            <button
              onClick={() => setIsEditing(false)}
              className="p-1 rounded hover:bg-red-100/20"
            >
              ❌
            </button>
          )}
        </div>
      </div>
    </div>
  );
}