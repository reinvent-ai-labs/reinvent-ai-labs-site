import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "./Logo";

const nav = [
  { to: "/research", label: "Research" }, { to: "/projects", label: "Projects" },
  { to: "/engineering", label: "Engineering" }, { to: "/about", label: "Lab" }, { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="border-b border-border bg-background">
    <a className="ral-skip" href="#main-content">Skip to content</a>
    <div className="ral-wrap flex min-h-20 items-center justify-between gap-4 py-4">
      <Link to="/" aria-label="ReInvent AI Labs home"><Logo /></Link>
      <nav aria-label="Main navigation" className="hidden flex-wrap items-center gap-5 lg:flex">
        {nav.map(n => <Link key={n.to} to={n.to} className="text-sm hover:underline" activeProps={{className:"underline underline-offset-4"}}>{n.label}</Link>)}
        <a href="https://github.com/reinvent-ai-labs" className="text-sm hover:underline">GitHub ↗</a>
        <Link to="/projects/orbit" className="orbit-nav-cta">ORBIT ↗</Link>
      </nav>
      <button type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={()=>setOpen(!open)} className="border border-border px-3 py-2 text-sm lg:hidden">{open ? "Close" : "Menu"}</button>
    </div>
    {open && <nav id="mobile-nav" aria-label="Mobile navigation" className="ral-wrap flex flex-col gap-3 border-t border-border py-4 lg:hidden">
      {nav.map(n=><Link key={n.to} to={n.to} onClick={()=>setOpen(false)} className="py-2">{n.label}</Link>)}
      <a className="py-2" href="https://github.com/reinvent-ai-labs">GitHub ↗</a>
      <Link to="/projects/orbit" onClick={()=>setOpen(false)} className="orbit-nav-cta">ORBIT ↗</Link>
    </nav>}
  </header>;
}
