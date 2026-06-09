"use client";

import React, { useState, useEffect, use } from 'react';
import { supabase } from '@/lib/supabase';
import { DollarSign, PlusCircle, ArrowLeft, Loader2, Landmark, ListPlus } from 'lucide-react';
import Link from 'next/link';

interface Expense {
  id: string;
  description: string;
  amount: number;
  paid_by?: string;
  paid_by_name?: string;
  created_at: string;
}

export default function HubRoom({ params }: { params: Promise<{ code: string }> }) {
  const unwrappedParams = use(params);
  const roomCode = unwrappedParams.code;

  const [hub, setHub] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  
  // Form hooks
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');

  // 3. CELEBRATION DOLLAR-EYE ($) POP STATE TRIGGER
  const [showDollarFace, setShowDollarFace] = useState(false);

  useEffect(() => {
    async function loadHubData() {
      try {
        const { data: hubData, error: hubError } = await supabase
          .from('hubs')
          .select('*')
          .eq('invite_code', roomCode)
          .single();

        if (hubError || !hubData) {
          setLoading(false);
          return;
        }

        setHub(hubData);

        const { data: expenseData } = await supabase
          .from('expenses')
          .select('*')
          .eq('hub_id', hubData.id)
          .order('created_at', { ascending: false });

        if (expenseData) setExpenses(expenseData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadHubData();
  }, [roomCode]);

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hub || !description || !amount || !paidBy) return;

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount)) return alert("Please enter a clean decimal amount!");

    const { data, error } = await supabase
      .from('expenses')
      .insert([
        {
          hub_id: hub.id,
          description: description,
          amount: parsedAmount,
          paid_by_name: paidBy.trim()
        }
      ])
      .select();

    if (error) {
      alert(`Failed to save bill item: ${error.message}`);
    } else {
      setExpenses([data[0], ...expenses]);
      setDescription('');
      setAmount('');
      setPaidBy('');

      // Flash the celebratory Dollar Face popup screen!
      setShowDollarFace(true);
      setTimeout(() => setShowDollarFace(false), 1600);
    }
  };

  const calculateBalances = () => {
    if (expenses.length === 0) return [];
    const totals: Record<string, number> = {};
    expenses.forEach(exp => {
      const person = exp.paid_by_name || exp.paid_by || "Unknown";
      totals[person] = (totals[person] || 0) + exp.amount;
    });

    const uniquePeople = Object.keys(totals);
    if (uniquePeople.length === 0) return [];

    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const fairShare = totalSpent / uniquePeople.length;

    return uniquePeople.map(person => ({
      name: person,
      spent: totals[person],
      netBalance: totals[person] - fairShare
    }));
  };

  const balances = calculateBalances();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f6f4d2] text-[#a44a3f] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#f19c79] animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f4d2] text-[#a44a3f] p-4 md:p-8 relative overflow-x-hidden">
      
      {/* FLASH DOLLAR CELEBRATION MODAL OVERLAY */}
      {showDollarFace && (
        <div className="fixed inset-0 bg-[#a44a3f]/60 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 animate-fade-in select-none">
          <div className="bg-[#f6f4d2] border-4 border-[#a44a3f] p-8 rounded-3xl text-center shadow-2xl max-w-xs w-full animate-bounce space-y-4">
            
            {/* Mascot with Dynamic Dollar Eyes! */}
            <div className="w-28 h-28 bg-[#a44a3f] rounded-2xl mx-auto relative flex items-center justify-center">
              <div className="absolute bottom-0 w-24 h-18 bg-[#cbdfbd] rounded-b-xl flex items-center justify-around px-2">
                {/* Dollar Signs for Eyes */}
                <span className="text-xl font-black text-[#a44a3f]">$</span>
                <span className="text-xl font-black text-[#a44a3f]">$</span>
              </div>
              {/* Cute Cheek Blush */}
              <div className="absolute bottom-4 left-2 w-2 h-2 bg-[#f19c79] rounded-full" />
              <div className="absolute bottom-4 right-2 w-2 h-2 bg-[#f19c79] rounded-full" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-[#a44a3f]">Cost Logged!</h3>
              <p className="text-xs text-[#a44a3f]/70 font-bold">Mascot re-balanced your metrics instantly!</p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation / Header */}
        <div className="flex items-center justify-between border-b-2 border-[#a44a3f]/10 pb-5">
          <Link href="/" className="text-[#a44a3f]/70 hover:text-[#a44a3f] flex items-center gap-1 text-sm font-black transition-colors">
            <ArrowLeft className="w-4 h-4" /> Leave Hub
          </Link>
          <div className="text-right">
            <span className="text-xs bg-[#a44a3f] text-[#f6f4d2] px-3 py-1.5 rounded-full font-mono font-bold border border-[#a44a3f]">
              CODE: {roomCode}
            </span>
          </div>
        </div>

        {/* HEADER PANEL: NOTE-TAKING MASCOT CARD */}
        <div className="bg-[#cbdfbd]/30 border-2 border-[#a44a3f]/10 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
          {/* Mascot Note Taking Avatar Component */}
          <div className="w-16 h-16 bg-[#a44a3f] rounded-2xl flex items-center justify-center relative shrink-0 shadow-sm">
            <div className="absolute bottom-0 w-14 h-11 bg-[#f6f4d2] rounded-b-xl">
              <div className="absolute top-2 left-3 w-1.5 h-1.5 bg-[#a44a3f] rounded-full" />
              <div className="absolute top-2 right-3 w-1.5 h-1.5 bg-[#a44a3f] rounded-full" />
            </div>
            {/* Mascot Tiny Scribbling Pencil/Pad Asset representation */}
            <div className="absolute -right-1 -bottom-1 bg-[#f19c79] border border-[#a44a3f] px-1 py-0.5 rounded text-[8px] font-black text-[#a44a3f] uppercase rotate-6 shadow-sm">
              📝 Notes
            </div>
          </div>
          <div className="space-y-0.5">
            <h1 className="text-2xl font-black text-[#a44a3f] tracking-tight">
              {hub?.name || "Loading Ledger..."}
            </h1>
            <p className="text-[#a44a3f]/70 text-xs font-bold">Mascot is actively auditing ledger balance matrices.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Column 1: Log Bill Form */}
          <div className="md:col-span-1 bg-white border-2 border-[#a44a3f]/10 p-5 rounded-2xl shadow-sm h-fit space-y-4">
            <h2 className="text-base font-black text-[#a44a3f] flex items-center gap-2">
              <ListPlus className="w-4 h-4" /> Log an Expense
            </h2>
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-[#a44a3f]/70 uppercase tracking-wider mb-1">What did you buy?</label>
                <input
                  type="text" required placeholder="e.g., Electric bill, Groceries" value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#f6f4d2]/60 border-2 border-[#a44a3f]/20 rounded-xl px-3 py-2 text-sm text-[#a44a3f] font-semibold focus:outline-none focus:border-[#f19c79]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-[#a44a3f]/70 uppercase tracking-wider mb-1">Total Amount ($)</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-[#a44a3f]/40" />
                  <input
                    type="number" step="0.01" required placeholder="0.00" value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-[#f6f4d2]/60 border-2 border-[#a44a3f]/20 rounded-xl pl-9 pr-3 py-2 text-sm text-[#a44a3f] font-bold focus:outline-none focus:border-[#f19c79]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-[#a44a3f]/70 uppercase tracking-wider mb-1">Who paid for it?</label>
                <input
                  type="text" required placeholder="e.g., Sarah, Alex" value={paidBy}
                  onChange={(e) => setPaidBy(e.target.value)}
                  className="w-full bg-[#f6f4d2]/60 border-2 border-[#a44a3f]/20 rounded-xl px-3 py-2 text-sm text-[#a44a3f] font-semibold focus:outline-none focus:border-[#f19c79]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#f19c79] hover:bg-[#f19c79]/90 text-[#a44a3f] font-black py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 border-2 border-[#a44a3f] transition-all text-sm shadow-sm"
              >
                <PlusCircle className="w-4 h-4" /> Record Cost
              </button>
            </form>
          </div>

          {/* Column 2 & 3: Real Time Calculations and Feeds */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Net Settle Calculations Card */}
            <div className="bg-[#d4e09b]/20 border-2 border-[#a44a3f]/10 p-5 rounded-2xl shadow-sm space-y-4">
              <h2 className="text-base font-black text-[#a44a3f] flex items-center gap-2">
                <Landmark className="w-4 h-4" /> Live Settlement Net Balances
              </h2>
              {balances.length === 0 ? (
                <p className="text-[#a44a3f]/60 text-xs italic font-semibold">Awaiting cost summaries to compute net splits...</p>
              ) : (
                <div className="divide-y-2 divide-[#a44a3f]/10">
                  {balances.map((b) => (
                    <div key={b.name} className="py-3 flex items-center justify-between text-sm">
                      <div>
                        <p className="font-bold text-[#a44a3f]">{b.name}</p>
                        <p className="text-xs text-[#a44a3f]/70 font-bold">Total Spent: ${b.spent.toFixed(2)}</p>
                      </div>
                      <div className="text-right">
                        {b.netBalance >= 0 ? (
                          <span className="text-[#a44a3f] font-black bg-[#cbdfbd] border-2 border-[#a44a3f] px-3 py-1 rounded-xl text-xs">
                            Gets back ${b.netBalance.toFixed(2)}
                          </span>
                        ) : (
                          <span className="text-[#f6f4d2] font-black bg-[#a44a3f] border-2 border-[#a44a3f] px-3 py-1 rounded-xl text-xs">
                            Owes ${Math.abs(b.netBalance).toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Scrolling Ledger Feed */}
            <div className="bg-white border-2 border-[#a44a3f]/10 p-5 rounded-2xl shadow-sm space-y-4">
              <h2 className="text-base font-black text-[#a44a3f]">Expense Audit Feed</h2>
              {expenses.length === 0 ? (
                <p className="text-[#a44a3f]/60 text-xs italic font-semibold">No expenses recorded inside this hub room yet.</p>
              ) : (
                <div className="space-y-3 overflow-y-auto max-h-[300px] pr-2">
                  {expenses.map((exp) => (
                    <div key={exp.id} className="bg-[#f6f4d2]/30 border border-[#a44a3f]/10 p-3 rounded-xl flex items-center justify-between text-sm">
                      <div className="space-y-0.5">
                        <p className="font-bold text-[#a44a3f]">{exp.description}</p>
                        <p className="text-xs text-[#a44a3f]/60 font-bold">Logged by <span className="font-black">{exp.paid_by_name || exp.paid_by || "Unknown"}</span></p>
                      </div>
                      <p className="font-mono font-black text-[#a44a3f]">${exp.amount.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}