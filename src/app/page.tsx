"use client";

import React, { useState } from "react";
import { supabase } from "@/lib/supabase";
import { PlusCircle, LogIn, Loader2, Wallet } from "lucide-react";

export default function Home() {
  const [hubName, setHubName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [inviteCode, setInviteCode] = useState("");
  const [isJoining, setIsJoining] = useState(false);

  const generateInviteCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleCreateHub = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hubName.trim()) return;
    setIsCreating(true);
    const randomCode = generateInviteCode();

    try {
      const { error } = await supabase
        .from("hubs")
        .insert([{ name: hubName.trim(), invite_code: randomCode }]);

      if (error) {
        alert(`Database Error: ${error.message}`);
        setIsCreating(false);
      } else {
        window.location.href = `/hub/${randomCode}?celebrate=true`;
      }
    } catch (err) {
      console.error(err);
      setIsCreating(false);
    }
  };

  const handleJoinHub = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = inviteCode.trim().toUpperCase();
    if (!cleanCode) return;
    setIsJoining(true);

    try {
      const { data, error } = await supabase
        .from("hubs")
        .select("invite_code")
        .eq("invite_code", cleanCode)
        .single();

      if (error || !data) {
        alert("Invalid Invite Code! Double-check with your roommates.");
        setIsJoining(false);
      } else {
        window.location.href = `/hub/${cleanCode}?celebrate=true`;
      }
    } catch (err) {
      console.error(err);
      setIsJoining(false);
    }
  };

  // 1. WHISTLING LOADING STATE
  if (isCreating || isJoining) {
    return (
      <div className="min-h-screen bg-[#f6f4d2] flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden">
        <style>{`
          @keyframes whistle { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.08) translateY(-4px); } }
          @keyframes noteFloat { 
            0% { transform: translate(0, 0) scale(0.5); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translate(40px, -60px) scale(1.2); opacity: 0; }
          }
          .animate-whistle { animation: whistle 0.6s ease-in-out infinite; }
          .animate-note-1 { animation: noteFloat 1.4s ease-in-out infinite; }
          .animate-note-2 { animation: noteFloat 1.4s ease-in-out infinite 0.4s; }
        `}</style>

        <div className="relative mb-12">
          {/* Whistling Mascot Character Graphic Layout */}
          <div className="w-36 h-36 bg-[#a44a3f] rounded-3xl flex items-center justify-center border-4 border-[#a44a3f] relative shadow-xl animate-whistle overflow-visible">
            {/* Soft Cream Inner Face Plate */}
            <div className="absolute bottom-0 w-32 h-24 bg-[#f6f4d2] rounded-b-2xl rounded-t-lg flex items-center justify-center">
              {/* Whistling Eyes (Happy closed arcs) */}
              <div className="absolute top-4 left-6 w-4 h-2 border-t-4 border-[#a44a3f] rounded-t-full" />
              <div className="absolute top-4 right-6 w-4 h-2 border-t-4 border-[#a44a3f] rounded-t-full" />
              {/* Cheeks */}
              <div className="absolute top-7 left-3 w-4 h-2 bg-[#f19c79] rounded-full opacity-80" />
              <div className="absolute top-7 right-3 w-4 h-2 bg-[#f19c79] rounded-full opacity-80" />
              {/* Whistling Pursed Mouth */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#a44a3f] rounded-full border-2 border-[#f19c79] animate-pulse" />
            </div>
            {/* Mascot Cute Alert Ears */}
            <div className="absolute -top-4 -left-2 w-10 h-12 bg-[#a44a3f] rounded-t-2xl rotate-[-15deg] border-t-4 border-l-4 border-[#cbdfbd]">
              <div className="w-5 h-7 bg-[#f19c79] rounded-t-xl mx-auto mt-2" />
            </div>
            <div className="absolute -top-4 -right-2 w-10 h-12 bg-[#a44a3f] rounded-t-2xl rotate-[15deg] border-t-4 border-r-4 border-[#cbdfbd]">
              <div className="w-5 h-7 bg-[#f19c79] rounded-t-xl mx-auto mt-2" />
            </div>
          </div>

          {/* Floating Musical Whistle Notes */}
          <div className="absolute -top-6 -right-10 text-2xl font-bold text-[#a44a3f] animate-note-1 select-none">♫</div>
          <div className="absolute -top-2 -right-6 text-xl font-bold text-[#f19c79] animate-note-2 select-none">♪</div>
        </div>

        <h2 className="text-2xl font-black text-[#a44a3f] tracking-tight">Whistling while syncing tabs...</h2>
        <p className="text-[#a44a3f]/70 text-sm font-semibold mt-1">Connecting your secure group ledger room</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f4d2] text-[#a44a3f] flex flex-col items-center justify-center p-4 relative select-none">
      <div className="max-w-3xl w-full space-y-8 z-10 text-center">
        
        {/* 2. HAPPY WAVING HOMESCREEN MASCOT */}
        <div className="relative mx-auto w-32 h-32 bg-[#a44a3f] rounded-3xl flex items-center justify-center border-4 border-[#a44a3f] shadow-md group">
          {/* Inner Light Face Plate */}
          <div className="absolute bottom-0 w-28 h-20 bg-[#f6f4d2] rounded-b-2xl rounded-t-md">
            {/* Shiny Big Alert Eyes */}
            <div className="absolute top-4 left-5 w-4 h-4 bg-[#a44a3f] rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-0.5 left-0.5" />
            </div>
            <div className="absolute top-4 right-5 w-4 h-4 bg-[#a44a3f] rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-0.5 left-0.5" />
            </div>
            {/* Happy Open Smile Mouth */}
            <div className="absolute top-9 left-1/2 -translate-x-1/2 w-6 h-4 bg-[#f19c79] border-2 border-[#a44a3f] rounded-b-full overflow-hidden">
              <div className="w-3 h-2 bg-[#a44a3f] mx-auto mt-2 rounded-t-full" />
            </div>
          </div>
          {/* Ears with Sage Accents */}
          <div className="absolute -top-3 -left-1 w-8 h-10 bg-[#a44a3f] rounded-t-xl rotate-[-12deg]">
            <div className="w-4 h-6 bg-[#cbdfbd] rounded-t-lg mx-auto mt-2" />
          </div>
          <div className="absolute -top-3 -right-1 w-8 h-10 bg-[#a44a3f] rounded-t-xl rotate-[12deg]">
            <div className="w-4 h-6 bg-[#cbdfbd] rounded-t-lg mx-auto mt-2" />
          </div>
          {/* Waving Paw Accent Layer */}
          <div className="absolute -right-3 bottom-8 w-8 h-8 bg-[#f19c79] border-2 border-[#a44a3f] rounded-full flex items-center justify-center font-bold text-xs shadow-sm animate-bounce">
            👋
          </div>
        </div>

        {/* Branding Hero */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-[#cbdfbd] border border-[#a44a3f]/20 text-[#a44a3f] px-4 py-1.5 rounded-full text-xs font-black tracking-wide">
            <Wallet className="w-3.5 h-3.5" /> FairShare Balance Engine
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[#a44a3f]">
            Split Costs, Not Friendships.
          </h1>
          <p className="text-[#a44a3f]/80 text-sm md:text-base max-w-md mx-auto font-bold">
            Instant roommate ledgers with zero cognitive setup.
          </p>
        </div>

        {/* Action Panel Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto text-left">
          <div className="bg-[#cbdfbd]/40 border-2 border-[#a44a3f]/20 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-sm">
            <div>
              <h2 className="text-lg font-black text-[#a44a3f]">Start Fresh</h2>
              <p className="text-xs text-[#a44a3f]/70 font-bold">Launch a room for your flat or vacation split ledger.</p>
            </div>
            <form onSubmit={handleCreateHub} className="space-y-3">
              <input
                type="text" required placeholder="e.g., Apartment 304" value={hubName}
                onChange={(e) => setHubName(e.target.value)}
                className="w-full bg-[#f6f4d2] border-2 border-[#a44a3f]/20 focus:border-[#f19c79] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#a44a3f] focus:outline-none placeholder:text-[#a44a3f]/30"
              />
              <button type="submit" className="w-full bg-[#f19c79] text-[#a44a3f] font-black py-3 rounded-xl flex items-center justify-center gap-2 border-2 border-[#a44a3f] transition-all text-sm active:scale-95 shadow-sm">
                <PlusCircle className="w-4 h-4" /> Create New Hub
              </button>
            </form>
          </div>

          <div className="bg-[#d4e09b]/40 border-2 border-[#a44a3f]/20 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-sm">
            <div>
              <h2 className="text-lg font-black text-[#a44a3f]">Join Existing</h2>
              <p className="text-xs text-[#a44a3f]/70 font-bold">Check out dynamic tab sheets generated by your peers.</p>
            </div>
            <form onSubmit={handleJoinHub} className="space-y-3">
              <input
                type="text" required maxLength={6} placeholder="e.g., EPGXZK" value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                className="w-full bg-[#f6f4d2] border-2 border-[#a44a3f]/20 focus:border-[#f19c79] rounded-xl px-3.5 py-2.5 text-sm font-mono font-black uppercase text-[#a44a3f] focus:outline-none placeholder:font-sans"
              />
              <button type="submit" className="w-full bg-[#f6f4d2] hover:bg-[#cbdfbd] text-[#a44a3f] font-black py-3 rounded-xl flex items-center justify-center gap-2 border-2 border-[#a44a3f] transition-all text-sm active:scale-95 shadow-sm">
                <LogIn className="w-4 h-4" /> Join Room Code
              </button>
            </form>
          </div>
        </div>

      </div>
    </main>
  );
}