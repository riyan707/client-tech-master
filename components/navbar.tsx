import Link from "next/link";
import { Button } from "@/components/ui/button";

const NAV = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Apply to be a mechanic", href: "/apply" },
  { label: "Support", href: "/support" },
  { label: "Our services", href: "/services" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-white">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
            <span className="text-sm font-black">TM</span>
          </div>
          <span className="text-lg font-extrabold tracking-tight">TechMaster</span>
        </Link>

        {/* Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-widest text-white/85 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">
          <Link
            href="/signin"
            className="hidden text-xs font-semibold uppercase tracking-widest text-white/85 hover:text-white md:inline"
          >
            Sign in
          </Link>

          <Button
            asChild
            className="h-10 rounded-xl border border-white/60 bg-transparent px-5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-white/10"
          >
            <Link href="/get-started">Get started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
