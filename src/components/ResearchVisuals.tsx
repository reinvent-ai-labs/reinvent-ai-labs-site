import { useState } from "react";

export function ResearchRender({kind}:{kind:"arm"|"drone"}) {
 const [missing,setMissing]=useState(false);
 const arm=kind==="arm";
 return <figure className="ral-research-render">
   {!missing ? <img src={arm?"/orbit/robot-arm-4k.webp":"/orbit/drone-4k.webp"} alt={arm?"Concept rendering of a precision articulated robotic arm with a metal gripper in a research laboratory.":"Concept rendering of an aerial robot with a gimbaled camera and spatial sensing visualization."} width={4096} height={2305} loading="lazy" decoding="async" onError={()=>setMissing(true)}/> : <div className="ral-render-pending">Research concept render · asset pending</div>}
   <figcaption className="ral-caption">{arm?"Embodied intelligence / manipulation":"Autonomous systems / aerial navigation"} · AI-generated concept render, not a laboratory prototype.</figcaption>
 </figure>;
}

export function HardwareDiagram({kind="arm"}:{kind?:"arm"|"drone"|"speaker"}) {
 if(kind !== "speaker") return <ResearchRender kind={kind}/>;
 return <SpeakerSchematic/>;
}
function SpeakerSchematic(){const kind: "arm"|"drone"|"speaker" = "speaker" as "arm"|"drone"|"speaker";
 return <figure className="ral-art">
 <svg viewBox="0 0 600 390" role="img" aria-label={kind==="arm"?"Original schematic of an articulated robot arm":kind==="drone"?"Original schematic of an aerial robot with four rotors":"Original schematic of two unbranded speaker enclosures"}>
 <defs><pattern id={"grid-"+kind} width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="currentColor" strokeOpacity=".08"/></pattern></defs>
 <rect width="600" height="390" fill={"url(#grid-"+kind+")"}/>
 {kind==="arm"?<g stroke="#303438" strokeLinejoin="round"><path d="M105 325H285L265 352H125Z" fill="#999da0" strokeWidth="2"/><rect x="157" y="265" width="74" height="60" rx="8" fill="#d4d6d7" strokeWidth="3"/><path d="M194 278L251 142 368 106 438 184" fill="none" stroke="#55595d" strokeWidth="43" strokeLinecap="round"/><path d="M194 278L251 142 368 106 438 184" fill="none" stroke="#d8dadb" strokeWidth="32" strokeLinecap="round"/>{[[194,278],[251,142],[368,106],[438,184]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="24" fill="#b5b8ba" strokeWidth="3"/><circle cx={x} cy={y} r="9" fill="#35383a"/></g>)}<path d="M438 184L462 212M447 203L428 244 445 258M462 212L489 228 480 248" fill="none" strokeWidth="10" strokeLinecap="round"/><path d="M95 280H169M251 116V48H385M464 245H545" fill="none" strokeWidth="1" strokeDasharray="5 4"/><circle cx="456" cy="264" r="5" fill="#8a8d90" stroke="none"/></g>:
 kind==="drone"?<g stroke="#c4c8ca"><path d="M165 104L435 284M435 104L165 284" stroke="#5b6063" strokeWidth="32" strokeLinecap="round"/><path d="M165 104L435 284M435 104L165 284" stroke="#a3a7aa" strokeWidth="10"/>{[[165,104],[435,104],[165,284],[435,284]].map(([x,y])=><g key={x+"-"+y}><circle cx={x} cy={y} r="70" fill="#222527" strokeWidth="5"/><circle cx={x} cy={y} r="58" fill="none" stroke="#73787b"/><path d={`M${x-50} ${y}h100 M${x} ${y-50}v100`} stroke="#676b6d" strokeWidth="8"/><circle cx={x} cy={y} r="13" fill="#b7babc"/></g>)}<path d="M260 131H340L368 194 340 257H260L232 194Z" fill="#393d40" strokeWidth="3"/><rect x="275" y="152" width="50" height="33" fill="#101112" stroke="#b9bcbe"/><circle cx="300" cy="169" r="10" fill="#b9bcbe"/><path d="M300 185V225" stroke="#b9bcbe" strokeDasharray="4 5"/></g>:
 <g stroke="#36393b" strokeWidth="2">{[125,355].map((x,i)=><g key={x}><rect x={x} y={65+i*35} width="125" height="230" rx="35" fill="#d2d4d5"/><ellipse cx={x+62.5} cy={75+i*35} rx="49" ry="14" fill="#f7f7f7"/>{Array.from({length:10},(_,j)=><path key={j} d={`M${x+15} ${110+i*35+j*13}h95`} stroke="#8d9294" strokeWidth="1"/>)}<circle cx={x+62.5} cy={75+i*35} r="4" fill="#b9bcbe" stroke="none"/></g>)}<path d="M255 175Q300 120 350 175M255 200Q300 145 350 200" fill="none" stroke="#55595d" strokeDasharray="5 6"/><path d="M85 330H515" stroke="#a8aaad" strokeDasharray="4 6"/></g>}
 </svg><figcaption className="ral-caption">Temporary neutral concept schematic / {kind==="arm"?"articulated manipulation":kind==="drone"?"aerial autonomy":"speaker reuse"} · not a prototype photograph</figcaption></figure>;
}
