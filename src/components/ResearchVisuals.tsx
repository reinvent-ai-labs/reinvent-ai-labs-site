import { useState } from "react";
export function HardwareDiagram({kind="arm"}:{kind?:"arm"|"drone"|"speaker"}) {
 return <figure className="ral-art">
 <svg viewBox="0 0 600 390" role="img" aria-label={kind==="arm"?"Original schematic of an articulated robot arm":kind==="drone"?"Original schematic of an aerial robot with four rotors":"Original schematic of two unbranded speaker enclosures"}>
 <defs><pattern id={"grid-"+kind} width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="currentColor" strokeOpacity=".08"/></pattern></defs>
 <rect width="600" height="390" fill={"url(#grid-"+kind+")"}/>
 {kind==="arm"?<g stroke="#303438" strokeLinejoin="round"><path d="M105 325H285L265 352H125Z" fill="#999da0" strokeWidth="2"/><rect x="157" y="265" width="74" height="60" rx="8" fill="#d4d6d7" strokeWidth="3"/><path d="M194 278L251 142 368 106 438 184" fill="none" stroke="#55595d" strokeWidth="43" strokeLinecap="round"/><path d="M194 278L251 142 368 106 438 184" fill="none" stroke="#d8dadb" strokeWidth="32" strokeLinecap="round"/>{[[194,278],[251,142],[368,106],[438,184]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="24" fill="#b5b8ba" strokeWidth="3"/><circle cx={x} cy={y} r="9" fill="#35383a"/></g>)}<path d="M438 184L462 212M447 203L428 244 445 258M462 212L489 228 480 248" fill="none" strokeWidth="10" strokeLinecap="round"/><path d="M95 280H169M251 116V48H385M464 245H545" fill="none" strokeWidth="1" strokeDasharray="5 4"/><circle cx="456" cy="264" r="5" fill="#FA8072" stroke="none"/></g>:
 kind==="drone"?<g stroke="#c4c8ca"><path d="M165 104L435 284M435 104L165 284" stroke="#5b6063" strokeWidth="32" strokeLinecap="round"/><path d="M165 104L435 284M435 104L165 284" stroke="#a3a7aa" strokeWidth="10"/>{[[165,104],[435,104],[165,284],[435,284]].map(([x,y])=><g key={x+"-"+y}><circle cx={x} cy={y} r="70" fill="#222527" strokeWidth="5"/><circle cx={x} cy={y} r="58" fill="none" stroke="#73787b"/><path d={`M${x-50} ${y}h100 M${x} ${y-50}v100`} stroke="#676b6d" strokeWidth="8"/><circle cx={x} cy={y} r="13" fill="#b7babc"/></g>)}<path d="M260 131H340L368 194 340 257H260L232 194Z" fill="#393d40" strokeWidth="3"/><rect x="275" y="152" width="50" height="33" fill="#101112" stroke="#36DEDE"/><circle cx="300" cy="169" r="10" fill="#36DEDE"/><path d="M300 185V225" stroke="#36DEDE" strokeDasharray="4 5"/></g>:
 <g stroke="#36393b" strokeWidth="2">{[125,355].map((x,i)=><g key={x}><rect x={x} y={65+i*35} width="125" height="230" rx="35" fill="#d2d4d5"/><ellipse cx={x+62.5} cy={75+i*35} rx="49" ry="14" fill="#f7f7f7"/>{Array.from({length:10},(_,j)=><path key={j} d={`M${x+15} ${110+i*35+j*13}h95`} stroke="#8d9294" strokeWidth="1"/>)}<circle cx={x+62.5} cy={75+i*35} r="4" fill="#36DEDE" stroke="none"/></g>)}<path d="M255 175Q300 120 350 175M255 200Q300 145 350 200" fill="none" stroke="#087b7b" strokeDasharray="5 6"/><path d="M85 330H515" stroke="#a8aaad" strokeDasharray="4 6"/></g>}
 </svg><figcaption className="ral-caption">Concept schematic / {kind==="arm"?"articulated manipulation":kind==="drone"?"aerial autonomy":"speaker reuse"} · not a prototype photograph</figcaption></figure>;
}
const speakers=[{x:70,y:72,label:"A"},{x:300,y:72,label:"B"},{x:520,y:72,label:"C"}];
export function OrbitDemo() {
 const [position,setPosition]=useState(20);
 const x=70+position*4.5, y=165+Math.sin(position/100*Math.PI)*70;
 const raw=speakers.map(s=>Math.exp(-((x-s.x)**2+(y-s.y)**2)/(2*145**2)));
 const sum=raw.reduce((a,b)=>a+b,0);
 return <figure className="ral-art">
 <svg viewBox="0 0 590 320" role="img" aria-label="Illustrative three-room floor plan. Cyan confidence ellipses surround a salmon listener marker; speaker positions A, B and C are fixed.">
 <rect x="18" y="18" width="554" height="270" fill="#fff" stroke="#101112" strokeWidth="3"/>
 <path d="M190 18V130M190 205V288M400 18V130M400 205V288" stroke="#101112" strokeWidth="3"/>
 <g fontSize="12" fill="#50545a"><text x="32" y="40">Room A</text><text x="210" y="40">Room B</text><text x="420" y="40">Room C</text></g>
 <path d="M70 165Q295 305 520 165" stroke="#9da2a4" strokeDasharray="5 6" fill="none"/>
 {[1,2,3].map(i=><ellipse key={i} cx={x} cy={y} rx={22*i} ry={13*i} fill="#36DEDE" fillOpacity=".09" stroke="#087b7b" strokeOpacity={.8/i}/>)}
 {speakers.map(s=><g key={s.label}><rect x={s.x-12} y={s.y-13} width="24" height="26" rx="3" fill="#101112"/><circle cx={s.x} cy={s.y} r="6" fill="#fff"/><text x={s.x} y={s.y+29} textAnchor="middle" fontSize="12" fill="#101112">{s.label}</text></g>)}
 <circle cx={x} cy={y} r="8" fill="#FA8072" stroke="#101112" strokeWidth="2"/>
 </svg>
 <figcaption className="ral-caption">Illustrative simulation — not live sensor data. Cyan: uncertainty contours. Salmon: listener. A/B/C: speaker nodes.</figcaption>
 <label className="mt-5 block text-sm" htmlFor="orbit-position">Move listener along the path: {position}%</label>
 <input id="orbit-position" type="range" min="0" max="100" value={position} onChange={e=>setPosition(Number(e.target.value))} className="mt-2 w-full accent-black" />
 <div className="mt-4 grid grid-cols-3 gap-3">{speakers.map((s,i)=><div key={s.label} className="text-xs">Speaker {s.label}: {Math.round(raw[i]/sum*100)}%<div className="ral-gain" aria-hidden="true"><span style={{width:(raw[i]/sum*100)+"%"}}/></div></div>)}</div>
 <p className="ral-caption">Normalized Gaussian distance weights, not measured loudness or a validated audio controller. Use arrow keys on the slider; no sensors, network calls or tracking.</p>
 </figure>;
}
