import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { HardwareDiagram } from "@/components/ResearchVisuals";

export function OrbitArtwork({ kind, eager = false }: { kind: "room" | "exploded"; eager?: boolean }) {
  const [assetState, setAssetState] = useState<0 | 1 | 2>(0);
  const room = kind === "room";
  if (assetState === 2) {
    return <div className="orbit-artwork-fallback"><HardwareDiagram kind="speaker"/><p className="ral-caption">Render asset not installed. See public/orbit/README.md.</p></div>;
  }
  return <img
    className={room ? "orbit-room-image" : "orbit-exploded-image"}
    src={room ? (assetState === 0 ? "/orbit/orbit-room-4k.webp" : "/orbit/orbit-room.webp") : (assetState === 0 ? "/orbit/orbit-exploded-4k.webp" : "/orbit/orbit-exploded.webp")}
    alt={room ? "Concept rendering of four charcoal speakers surrounding a listener in a living room with cyan localization and coral audio field visualization." : "Conceptual exploded render showing a speaker cover, microphone ring, boards, driver set, power unit, structural frame, enclosure, grille and base."}
    width={assetState === 0 ? (room ? 4096 : 3840) : 941}
    height={assetState === 0 ? (room ? 2305 : 4798) : (room ? 777 : 891)}
    loading={eager ? "eager" : "lazy"}
    decoding="async"
    onError={() => setAssetState(s => s === 0 ? 1 : 2)}
  />;
}

const components = [
  ["Top cover", "Matte metal / controls"],
  ["Microphone array", "Multichannel sensing"],
  ["Edge compute board", "Local inference and control"],
  ["Wi-Fi module", "CSI-capable radio, subject to selection"],
  ["Driver set", "Woofer and tweeter concept"],
  ["Power module", "Power architecture to validate"],
  ["Structural frame", "Internal assembly support"],
  ["Acoustic enclosure", "Chamber and grille"],
  ["Status ring", "Optional interface"],
  ["Weighted base", "Mechanical support"],
] as const;

export function OrbitHardwareEditorial() {
  const [detail, setDetail] = useState(false);
  return <div className="orbit-hardware-layout">
    <div className="orbit-hardware-intro">
      <span className="ral-kicker">ORBIT / 001</span>
      <h2 className="ral-title" id="orbit-hardware-title">Exploded hardware.</h2>
      <p className="orbit-overline">SPEAKER NODE / CONCEPT ARCHITECTURE</p>
      <p className="final-copy">A distributed edge-intelligence platform combining sensing, local compute and adaptive audio.</p>
      <dl className="orbit-specs">
        <div><dt>MIC ARRAY</dt><dd>Acoustic observations</dd></div>
        <div><dt>ON-DEVICE AI</dt><dd>Spatial inference and control</dd></div>
        <div><dt>Wi-Fi CSI</dt><dd>Candidate wireless measurements</dd></div>
      </dl>
    </div>
    <figure className={`orbit-hardware-figure${detail ? " orbit-hardware-detail" : ""}`}>
      <div className="orbit-hardware-stage"><OrbitArtwork kind="exploded"/></div>
      <div className="orbit-hardware-stage-footer"><figcaption className="ral-caption">AI-generated industrial-design concept. Not CAD or an existing prototype.</figcaption><button type="button" className="orbit-secondary" aria-pressed={detail} onClick={()=>setDetail(v=>!v)}>{detail ? "Fit assembly" : "Inspect detail +"}</button></div>
    </figure>
    <div className="orbit-bom">
      <h3>BOM / ORBIT 001</h3>
      <p className="ral-caption">Proposed functional groups</p>
      <ol>{components.map(([name,detail],i)=><li key={name}><span className="orbit-bom-number">{String(i+1).padStart(2,"0")}</span><div>{name}<small>{detail}</small></div></li>)}</ol>
      <p className="ral-caption">Component selection, quantities, specifications and cost remain unverified.</p>
    </div>
  </div>;
}

const steps = [
  ["Acoustic sensing","Emit scheduled chirps and capture microphone responses."],
  ["Wi-Fi CSI","Investigate fine-grained channel measurements on compatible radios."],
  ["Gaussian estimation","Estimate a probabilistic listener location and uncertainty."],
  ["Adaptive audio","Evaluate gain, delay and EQ policies for listening consistency."],
] as const;

export function OrbitMethodStrip() {
  return <ol className="orbit-method-strip">
    {steps.map(([title,description],i)=><li key={title}>
      <h3><span>{String(i+1).padStart(2,"0")} / </span>{title}</h3>
      <svg viewBox="0 0 240 100" role="img" aria-label={title+" conceptual illustration"}>
        {i===0 ? <g stroke="#50545a" strokeWidth="1.6">{Array.from({length:61},(_,j)=>{const h=5+38*Math.abs(Math.sin(j*1.9))*Math.exp(-(((j-30)/17)**2));return <path key={j} d={`M${15+j*3.5} ${50-h}v${h*2}`}/>;})}</g> :
        i===1 ? <g>{Array.from({length:128},(_,j)=><rect key={j} x={14+(j%16)*13.2} y={10+Math.floor(j/16)*10} width="11.5" height="8.5" fill="#252729" opacity={.10+.65*Math.abs(Math.sin(j*.61)*Math.cos(j*.13))}/>)}</g> :
        i===2 ? <g><path d="M24 14H215V87H24ZM84 14V55M153 14V64M24 64H85M154 64H215" fill="none" stroke="#a0a3a4" strokeWidth="1.4"/>{[1,2,3,4].map(n=><ellipse key={n} cx="133" cy="51" rx={n*16} ry={n*8} fill="#36DEDE" fillOpacity=".06" stroke="#13999d" strokeOpacity=".65"/>)}<circle cx="133" cy="51" r="3" fill="#151719"/></g> :
        <g>{Array.from({length:8},(_,j)=><ellipse key={j} cx="120" cy="50" rx={10+j*13.5} ry={4+j*5.8} stroke={j<3?"#FA8072":"#36DEDE"} fill={j===0?"#FA8072":"none"} fillOpacity=".3" strokeWidth="1.2" opacity={.88-j*.06}/>)}</g>}
      </svg>
      <p>{description}</p>
    </li>)}
  </ol>;
}

export function OrbitHero({ home = false }: { home?: boolean }) {
  const base = home ? "/projects/orbit" : "";
  return <section className="orbit-editorial-hero" aria-labelledby="orbit-title">
    <figure className="orbit-hero-art"><OrbitArtwork kind="room" eager/></figure>
    <div className="ral-wrap orbit-editorial-copy">
      <h1 id="orbit-title">Sound<br/>follows you.</h1>
      <p className="orbit-hero-kicker"><span aria-hidden="true">/</span> ORBIT / DISTRIBUTED SPATIAL INTELLIGENCE</p>
      <p className="orbit-hero-description">Acoustic chirps + Wi-Fi CSI + probabilistic spatial estimation. Exploring adaptive audio that follows the listener in real time.</p>
      <div className="ral-links orbit-hero-actions"><a href={base+"#demo"} className="orbit-primary">Explore demo ▶</a><a href={base+"#method"} className="orbit-secondary">Read research</a></div>
    </div>
    <div className="orbit-hero-tech" aria-label="Research methods">
      {["Acoustic chirps","Wi-Fi CSI","Gaussian estimation","Adaptive audio"].map((label,i)=><div key={label}><svg viewBox="0 0 32 32" width="25" height="25" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">{i===0?<path d="M4 14v4m6-10v16m6-20v24m6-20v16m6-10v4"/>:i===1?<><path d="M3 11Q16 0 29 11M7 17Q16 9 25 17M12 22q4-4 8 0"/><circle cx="16" cy="27" r="1" fill="currentColor"/></>:i===2?<>{[[16,7],[9,15],[23,15],[4,24],[16,24],[28,24]].map(([x,y])=><circle key={x+":"+y} cx={x} cy={y} r="1.7" fill="currentColor"/>)}</>:<><circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="3"/><path d="M16 2v8m0 12v8M2 16h8m12 0h8"/></>}</svg><span>{label}</span></div>)}
    </div>
    <div className="orbit-hero-legend"><span><i/> Gaussian uncertainty</span><span><i/> Adaptive audio concept</span></div>
  </section>;
}
export function OrbitLandingSections({home=false}:{home?:boolean}) {
  return <>
    <section className="orbit-hardware-section" id="hardware" aria-labelledby="orbit-hardware-title"><div className="ral-wrap"><OrbitHardwareEditorial/></div></section>
    <section className="orbit-method-section" id={home?"method":undefined}><div className="ral-wrap"><OrbitMethodStrip/><p className="orbit-disclaimer">AI-generated concept imagery · proposed hardware architecture and research methods, not measured results or an available product.</p>{home&&<Link className="ral-link mt-6" to="/projects/orbit">Explore the full Orbit research project ↗</Link>}</div></section>
  </>;
}
