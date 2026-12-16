import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
export function Footer() {
 return <footer className="border-t border-border"><div className="ral-wrap py-12">
 <div className="ral-split items-start"><div><Logo/><p className="ral-copy">Let's ReInvent the Future.</p></div>
 <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm"><Link to="/research">Research</Link><Link to="/projects">Projects</Link><Link to="/engineering">Engineering</Link><Link to="/about">Lab</Link><Link to="/team">How we work</Link><Link to="/writing">Lab notes</Link><Link to="/contact">Contact</Link><a href="https://github.com/reinvent-ai-labs">GitHub ↗</a></nav></div>
 <div className="mt-10 border-t border-border pt-5 text-xs text-muted-foreground">© {new Date().getFullYear()} ReInvent AI Labs. Independent research and engineering laboratory. Not affiliated with Amazon, AWS or AWS re:Invent.</div></div></footer>;
}
