import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
export function PageShell({children}:{children:ReactNode}) {
  return <div className="flex min-h-screen flex-col bg-background text-foreground"><Header/><main id="main-content" className="flex-1">{children}</main><Footer/></div>;
}
export function Section({children,className="",id}:{children:ReactNode;className?:string;id?:string}) {
  return <section id={id} className={`ral-wrap w-full py-16 md:py-24 ${className}`}>{children}</section>;
}
export function Eyebrow({children,tone="cyan"}:{children:ReactNode;tone?:"cyan"|"salmon"}) {
  return <div className="inline-flex items-center gap-2 text-xs uppercase text-muted-foreground"><span className="h-2 w-2" style={{background:tone==="salmon"?"var(--brand-salmon)":"var(--brand-cyan)"}}/>{children}</div>;
}
