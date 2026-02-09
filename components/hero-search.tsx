"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Car, MapPin } from "lucide-react";

function normaliseReg(v: string) {
  return v.toUpperCase().replace(/\s+/g, "").trim();
}

// Simple UK-ish patterns (not perfect, good enough for MVP)
function isValidUKReg(reg: string) {
  const r = normaliseReg(reg);
  return /^[A-Z]{2}\d{2}[A-Z]{3}$/.test(r) || /^[A-Z]\d{1,3}[A-Z]{3}$/.test(r);
}

function isValidUKPostcode(pc: string) {
  const p = pc.toUpperCase().trim();
  // relaxed regex for MVP
  return /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/.test(p);
}

export default function HeroSearch() {
  const router = useRouter();
  const [reg, setReg] = useState("");
  const [postcode, setPostcode] = useState("");

  const regOk = useMemo(() => (reg ? isValidUKReg(reg) : true), [reg]);
  const pcOk = useMemo(() => (postcode ? isValidUKPostcode(postcode) : true), [postcode]);

  const disabled = !reg || !postcode || !regOk || !pcOk;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const r = normaliseReg(reg);
    const p = postcode.toUpperCase().trim();

    // For now: route to a quote/search page (you can build later)
    router.push(`/quote?reg=${encodeURIComponent(r)}&postcode=${encodeURIComponent(p)}`);
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-3">
      <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="relative">
            <Car className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
            <Input
              value={reg}
              onChange={(e) => setReg(e.target.value)}
              placeholder="YOUR CAR REG"
              className="h-12 rounded-xl border-white/20 bg-white/10 pl-10 text-white placeholder:text-white/60"
            />
            {!regOk && reg ? (
              <div className="mt-1 text-xs text-white/70">Enter a valid UK reg (e.g. AB12CDE)</div>
            ) : null}
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
            <Input
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
              placeholder="YOUR POSTCODE"
              className="h-12 rounded-xl border-white/20 bg-white/10 pl-10 text-white placeholder:text-white/60"
            />
            {!pcOk && postcode ? (
              <div className="mt-1 text-xs text-white/70">Enter a valid UK postcode</div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="submit"
          disabled={disabled}
          className="h-11 rounded-xl bg-slate-900 px-6 text-xs font-semibold uppercase tracking-widest text-white hover:bg-slate-800 disabled:opacity-50"
        >
          Get my instant price →
        </Button>

        <button
          type="button"
          className="text-sm text-white/75 underline underline-offset-4 hover:text-white"
          onClick={() => alert("In MVP: just type your reg (e.g. AB12 CDE).")}
        >
          I don’t know my registration number →
        </button>
      </div>
    </form>
  );
}
