import {createFileRoute,Link} from "@tanstack/react-router";
import {PageShell} from "@/components/PageShell";
import {disciplines} from "@/lib/research";
import {pageMetadata} from "@/lib/metadata";
export const Route=createFileRoute("/research/")({head:()=>({meta:pageMetadata("Research","Five directions in physical intelligence and embedded systems.")}),component:Research});
function Research(){return <PageShell><section className="ral-wrap ral-hero"><span className="ral-kicker">Research / directions</span><h1>Questions worth building for.</h1><p className="ral-copy">These are research directions, not claims of completed experiments. Each starts with a physical constraint and a measurable question.</p><div className="ral-index">{disciplines.map((d,i)=><Link key={d.slug} className="ral-index-row" to="/research/$discipline" params={{discipline:d.slug}}><span>0{i+1}</span><h3>{d.name}</h3><p>{d.summary}</p><span>↗</span></Link>)}</div><div className="ral-links"><Link className="ral-link" to="/writing">Lab notes →</Link><Link className="ral-link" to="/engineering">Publication status →</Link></div></section></PageShell>}
