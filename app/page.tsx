import HeroSearch from "@/components/hero-search";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, ShieldCheck, Wrench, CalendarClock } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-0px)] bg-[#0A74FF] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* soft gradient blobs */}
        <div className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 top-24 h-[520px] w-[520px] rounded-full bg-black/10 blur-3xl" />

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-28 md:grid-cols-2 md:pt-32">
          {/* Left */}
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Car repair & servicing made easy
            </h1>

            <p className="max-w-xl text-base text-white/85 md:text-lg">
              Find trusted garages & mechanics with transparent pricing, fast booking,
              and clean client updates.
            </p>

            <HeroSearch />

            {/* Trust row */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/85">
              <Badge className="rounded-full bg-white/10 text-white hover:bg-white/10">
                ★ 4.7 Trust reviews
              </Badge>
              <Badge className="rounded-full bg-white/10 text-white hover:bg-white/10">
                ★ 4.8 Customer rating
              </Badge>
              <span className="text-xs text-white/70">
                No login required right now (MVP).
              </span>
            </div>
          </div>

          {/* Right visual (simple placeholder) */}
          <div className="relative hidden md:block">
            <div className="relative ml-auto h-[420px] w-[420px] rounded-full bg-white/10 ring-1 ring-white/15" />
            <div className="absolute right-6 top-16 grid gap-3">
              <Bubble label="Repairs" />
              <Bubble label="Servicing" />
              <Bubble label="MOT" />
            </div>
          </div>
        </div>

        {/* wave divider */}
        <svg
          className="absolute bottom-[-1px] left-0 w-full"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0 80C240 130 480 130 720 80C960 30 1200 30 1440 80V120H0V80Z"
            fill="white"
          />
        </svg>
      </section>

      {/* FEATURES STRIP */}
      <section className="bg-white text-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            <Feature
              icon={<CheckCircle2 className="h-5 w-5" />}
              title="Upfront pricing"
              desc="Transparent quotes before booking."
            />
            <Feature
              icon={<ShieldCheck className="h-5 w-5" />}
              title="Vetted mechanics"
              desc="Quality checks & verified work."
            />
            <Feature
              icon={<Wrench className="h-5 w-5" />}
              title="Warranty"
              desc="Coverage on parts and repairs."
            />
            <Feature
              icon={<CalendarClock className="h-5 w-5" />}
              title="Fast booking"
              desc="Same or next-day slots."
            />
          </div>

          <Separator className="my-10" />

          <p className="text-sm text-slate-600">
            Next: once you add auth, the “Client Dashboard” will show appointments,
            invoices, vehicle history, and messages — exactly like a modern portal.
          </p>
        </div>
      </section>
    </div>
  );
}

function Bubble({ label }: { label: string }) {
  return (
    <div className="w-fit rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-lg">
      <div className="text-sm font-semibold">{label}</div>
      <div className="text-xs text-slate-500">Tap to explore</div>
    </div>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-white">
        {icon}
      </div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-slate-600">{desc}</div>
      </div>
    </div>
  );
}
