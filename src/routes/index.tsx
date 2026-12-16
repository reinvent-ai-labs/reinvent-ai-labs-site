import { createFileRoute, Link } from "@tanstack/react-router";
import { pageMetadata } from "@/lib/metadata";
import { PageShell } from "@/components/PageShell";
import { HardwareDiagram } from "@/components/ResearchVisuals";
import { OrbitHero, OrbitLandingSections } from "@/components/OrbitEditorial";
import { disciplines } from "@/lib/research";
export const Route=createFileRoute("/")({head:()=>({meta:pageMetadata("Intelligence, in motion","Robotics, spatial intelligence and efficient embedded machine learning.")}),component:Home});
function Home(){return <PageShell>
 <OrbitHero home/>
 <OrbitLandingSections home/>
 <section className="final-chapter ral-cinematic-chapter"><div className="ral-wrap"><span className="ral-kicker">01 / Embodied intelligence</span><h2 className="ral-title">From perception to physical action.</h2><p className="final-copy">Manipulation, control and learning under mechanical constraints. A successful demonstration must survive changing sensing, contact and compute.</p><Link className="ral-link mt-6" to="/research/$discipline" params={{discipline:"robotics-autonomy"}}>Robotics and autonomy ↗</Link><div className="final-stage"><HardwareDiagram kind="arm"/></div></div></section>
 <section className="final-chapter ral-cinematic-chapter"><div className="ral-wrap"><span className="ral-kicker">02 / Autonomous systems</span><h2 className="ral-title">Perceive. Plan. Act.</h2><p className="final-copy">Aerial and mobile robots need reliable state estimation and control within their onboard resource budgets.</p><div className="final-stage"><HardwareDiagram kind="drone"/></div></div></section>
 <section className="final-chapter"><div className="ral-wrap"><span className="ral-kicker">03 / Research directions</span><h2 className="ral-title">Intelligence at the edge.</h2><div className="ral-index">{disciplines.map((d,i)=><Link className="ral-index-row" to="/research/$discipline" params={{discipline:d.slug}} key={d.slug}><span className="text-xs text-muted-foreground">0{i+1}</span><h3>{d.name}</h3><p>{d.summary}</p><span aria-hidden="true">↗</span></Link>)}</div></div></section>

 <section className="final-chapter"><div className="ral-wrap"><span className="ral-kicker">04 / Engineering and open source</span><h2 className="ral-title">Methods before promises.</h2><p className="final-copy">Code, baselines, hardware configurations and failure cases make research useful. Earlier software experiments remain in the system library.</p><div className="ral-links"><Link className="ral-link" to="/engineering">Engineering →</Link><Link className="ral-link" to="/writing">Lab notes →</Link><Link className="ral-link" to="/projects">Software archive →</Link></div></div></section>
 <section className="final-chapter"><div className="ral-wrap"><h2 className="ral-title">AI demos are easy.<br/>Deployable systems are hard.</h2><p className="final-copy">Utility before novelty. Local inference where useful. Research before hype. Let's ReInvent the Future.</p><Link className="ral-link mt-6" to="/about">The lab ↗</Link></div></section>
 </PageShell>}
