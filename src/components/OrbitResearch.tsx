import { useEffect, useId, useRef, useState } from "react";

type Mode = "acoustic" | "wifi" | "fused";
const nodes = [{x:112,y:341},{x:264,y:185},{x:649,y:185},{x:804,y:341}];
const modelWidth: Record<Mode,number> = {acoustic:67,wifi:83,fused:45};
const nodeNames = ["A","B","C","D"];
function listener(t:number) {
  return {x:180+570*t,y:295-57*Math.sin(Math.PI*t)};
}
function weights(t:number,adaptive:boolean) {
  if(!adaptive)return [0.25,0.25,0.25,0.25];
  const p=listener(t);
  const scores=nodes.map(n=>Math.exp(-((n.x-p.x)**2+(n.y-p.y)**2)/(2*175**2)));
  const total=scores.reduce((a,b)=>a+b,0);
  return scores.map(s=>s/total);
}
function usePlayback(seconds=9) {
 const [t,setT]=useState(.28);
 const [playing,setPlaying]=useState(false);
 const ref=useRef<HTMLDivElement>(null);
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
   const el=ref.current;
   if(!el)return;
   if(typeof IntersectionObserver==="undefined"){setVisible(true);return;}
   const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.08});
   observer.observe(el);return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{
   if(!playing||!visible)return;
   let last=performance.now(),frame=0;
   const tick=(now:number)=>{
     const dt=Math.min(.05,(now-last)/1000);last=now;
     if(!document.hidden)setT(t=>(t+dt/seconds)%1);
     frame=requestAnimationFrame(tick);
   };
   frame=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(frame);
 },[playing,visible,seconds]);
 return {t,setT,playing,setPlaying,ref};
}
function Speaker({x,y,size=1,name}:{x:number;y:number;size?:number;name:string}) {
 const id=useId();
 return <g transform={`translate(${x} ${y}) scale(${size})`}>
 <defs><linearGradient id={id+"shell"} x1="0" x2="1"><stop stopColor="#161719"/><stop offset=".48" stopColor="#56585a"/><stop offset="1" stopColor="#202123"/></linearGradient>
 <pattern id={id+"mesh"} width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".5" fill="#9a9a9a" opacity=".42"/></pattern></defs>
 <ellipse cx="8" cy="8" rx="34" ry="10" fill="#111" opacity=".12"/>
 <rect x="-22" y="-69" width="44" height="69" rx="17" fill={`url(#${id}shell)`}/>
 <rect x="-22" y="-61" width="44" height="52" rx="13" fill={`url(#${id}mesh)`}/>
 <ellipse cy="-66" rx="21" ry="7" fill="#d7d8d7" stroke="#969797"/>
 <ellipse cy="-65" rx="6" ry="2" fill="#777"/>
 <path d="M-19 -9Q0 -2 19 -9V-4Q0 4 -19 -4Z" fill="#b8b9b9"/>
 <text y="24" textAnchor="middle" fill="#303438" fontSize="12">{name}</text></g>;
}
function Room({t,mode,adaptive}:{t:number;mode:Mode;adaptive:boolean}) {
 const id=useId(); const p=listener(t);const spread=modelWidth[mode];
 const gain=weights(t,adaptive);
 const phase=t*35;
 const step=Math.sin(phase)*12;
 // Stable pseudo-random samples of synthetic furniture surfaces, not reconstructed RGB or 3DGS.
 const points=Array.from({length:210},(_,i)=>{
  const u=((i*73)%211)/211,v=((i*113)%223)/223;
  if(i<85)return {x:320+u*220,y:142+v*52,r:2+(i%5),opacity:.12+(i%4)*.05};
  if(i<150)return {x:685+u*100,y:69+v*136,r:2+(i%4),opacity:.10+(i%3)*.06};
  return {x:120+u*105,y:95+v*111,r:2+(i%5),opacity:.10+(i%3)*.05};
 });
 return <svg className="orbit-scientific" viewBox="0 0 920 440" role="img" aria-label={`Synthetic perspective room with four stationary speakers and a listener, ${mode} illustrative uncertainty, ${adaptive?"adaptive":"fixed"} output`}>
 <defs>
 <linearGradient id={id+"floor"} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e4e4e0"/><stop offset="1" stopColor="#fafaf8"/></linearGradient>
 <linearGradient id={id+"wall"} x1="0" x2="1"><stop stopColor="#f1f1ed"/><stop offset="1" stopColor="#d9dad7"/></linearGradient>
 <radialGradient id={id+"sense"}><stop stopColor="var(--gaussian-sensing)" stopOpacity=".73"/><stop offset=".45" stopColor="var(--gaussian-sensing)" stopOpacity=".27"/><stop offset="1" stopColor="var(--gaussian-sensing)" stopOpacity="0"/></radialGradient>
 <radialGradient id={id+"audio"}><stop stopColor="var(--gaussian-listening)" stopOpacity=".45"/><stop offset=".46" stopColor="var(--gaussian-listening)" stopOpacity=".19"/><stop offset="1" stopColor="var(--gaussian-listening)" stopOpacity="0"/></radialGradient>
 </defs>
 <rect width="920" height="440" fill="#fafaf8"/>
 <path d="M175 41H745V210H175Z" fill={`url(#${id}wall)`}/>
 <path d="M175 41L39 124V397L175 210Z" fill="#e9e9e6"/>
 <path d="M745 41L881 124V397L745 210Z" fill="#e0e1de"/>
 <path d="M175 210H745L881 397H39Z" fill={`url(#${id}floor)`}/>
 {[0,1,2,3,4,5,6,7].map(i=><path key={i} d={`M${175+i*81.4} 210L${39+i*120.3} 397`} stroke="#d2d3cf" strokeWidth=".7"/>)}
 {[0,1,2,3].map(i=><path key={i} d={`M${175-i*43} ${210+i*59}H${745+i*43}`} stroke="#d4d5d1" strokeWidth=".7"/>)}
 <rect x="285" y="62" width="272" height="83" fill="#fff" stroke="#b7b9b6" strokeWidth="2"/><path d="M421 62V145M285 103H557" stroke="#d7d8d4"/>
 <ellipse cx="428" cy="217" rx="139" ry="17" fill="#303438" opacity=".08"/>
 <path d="M310 160L326 142H519L543 161V204H310Z" fill="#d1d1ce" stroke="#a9aaa7"/>
 <rect x="323" y="148" width="203" height="39" rx="9" fill="#e3e3df"/><path d="M424 149V186" stroke="#b9bab7"/>
 <path d="M312 183H542V205H312Z" fill="#bfc0bd"/><path d="M323 205V213M530 205V213" stroke="#666" strokeWidth="4"/>
 <rect x="685" y="73" width="85" height="142" fill="#d2d3cf" stroke="#999d98"/>{[100,137,174,211].map(y=><path key={y} d={`M687 ${y}H769`} stroke="#92958f" strokeWidth="2"/>)}
 {[0,1,2,3,4].map(i=><rect key={i} x={695+i*11} y={77+(i%2)*5} width="8" height={22-(i%2)*5} fill={i%2?"#a0a29e":"#666964"}/>)}
 <path d="M143 203L153 231H183L193 203Z" fill="#9b9d98"/><path d="M169 205V135M169 176Q127 161 130 134Q159 134 169 160M169 184Q205 146 209 158Q208 185 169 193M169 152Q189 111 195 122Q198 144 169 159" stroke="#7b8179" strokeWidth="5" fill="none"/>
 {points.map((q,i)=><ellipse key={i} cx={q.x} cy={q.y} rx={q.r*1.7} ry={q.r*.8} fill="var(--gaussian-sensing)" opacity={q.opacity}/>)}
 <path d="M180 295Q465 181 750 295" fill="none" stroke="#737875" strokeDasharray="5 8" opacity=".7"/>
 {adaptive?<ellipse cx={p.x} cy={p.y+9} rx="150" ry="55" fill={`url(#${id}audio)`}/>:nodes.map((n,i)=><ellipse key={i} cx={n.x} cy={n.y} rx="90" ry="32" fill={`url(#${id}audio)`}/>)}
 <ellipse cx={p.x} cy={p.y} rx={spread*2.3} ry={spread*.88} fill={`url(#${id}sense)`}/>
 {[1,1.5,2].map(s=><ellipse key={s} cx={p.x} cy={p.y} rx={spread*s} ry={spread*s*.39} fill="none" stroke="var(--gaussian-sensing)" strokeWidth="1.6" strokeDasharray={s===2?"5 5":undefined} opacity=".9"/>)}
 {nodes.map((n,i)=><Speaker key={i} x={n.x} y={n.y} size={i===0||i===3?1.1:.77} name={nodeNames[i]}/>)}
 <g transform={`translate(${p.x} ${p.y})`} strokeLinecap="round">
 <ellipse cx="0" cy="5" rx="29" ry="6" fill="#101112" opacity=".14"/>
 <path d={`M0 -37L${step} -3 L${step+7} 1 M0 -37L${-step} -4 L${-step+7} 0`} stroke="#35383a" strokeWidth="9" fill="none"/>
 <path d="M-7 -80Q4 -86 11 -74L8 -39H-8L-13 -73Z" fill="#777b7d"/>
 <path d={`M-6 -73L${-step*.65-10} -53 M7 -73L${step*.65+10} -54`} stroke="#66696a" strokeWidth="6"/>
 <circle cx="0" cy="-94" r="10" fill="#b2b2ae"/><path d="M-10 -96Q-8 -111 8 -103L11 -96Z" fill="#252729"/>
 </g>
 <g fill="#303438" fontSize="10">{nodes.map((n,i)=><text key={i} x={n.x} y={n.y+36} textAnchor="middle">{Math.round(gain[i]*100)}%</text>)}</g>
 </svg>;
}
function GainReadout({t,adaptive}:{t:number;adaptive:boolean}) {
 return <div className="final-node-gains">{weights(t,adaptive).map((v,i)=><div key={i}>Node {nodeNames[i]} · {Math.round(v*100)}%<div className="ral-gain" aria-hidden="true"><span style={{width:v*100+"%"}}/></div></div>)}</div>;
}
export function OrbitExperience({comparison=false}:{comparison?:boolean}) {
 const {t,setT,playing,setPlaying,ref}=usePlayback();
 const [mode,setMode]=useState<Mode>("fused"); const [adaptive,setAdaptive]=useState(true);
 const label=useId();
 return <div ref={ref} className="orbit-scientific">
 <div className={comparison?"final-comparison":""}>
 {(comparison?[false,true]:[adaptive]).map(a=><figure key={String(a)} className="final-stage">
 {comparison&&<h3 className="px-4 pt-4 text-lg">{a?"Adaptive control":"Fixed output"}</h3>}
 <Room t={t} mode={mode} adaptive={a}/><figcaption>{comparison?"Identical synthetic listener path. ":""}Illustrative simulation — not measured performance. Perspective schematic, not photoreal 3DGS.</figcaption><GainReadout t={t} adaptive={a}/>
 </figure>)}
 </div>
 <div className="final-controls">
 <button type="button" onClick={()=>setPlaying(p=>!p)}>{playing?"Pause":"Play"}</button>
 <button type="button" onClick={()=>{setT(0);setPlaying(false);}}>Replay from start</button>
 <label htmlFor={label}>Listener position · {Math.round(t*100)}%<input id={label} type="range" min="0" max="1000" value={Math.round(t*1000)} onChange={e=>{setPlaying(false);setT(Number(e.target.value)/1000);}}/></label>
 <fieldset><legend>Sensing model</legend>{(["acoustic","wifi","fused"] as const).map(m=><button key={m} type="button" aria-pressed={m===mode} onClick={()=>setMode(m)}>{m==="wifi"?"Wi-Fi":m==="fused"?"Fused":"Acoustic"}</button>)}</fieldset>
 {!comparison&&<button type="button" aria-pressed={adaptive} onClick={()=>setAdaptive(v=>!v)}>{adaptive?"Adaptive output":"Fixed output"}</button>}
 </div>
 <p className="ral-caption"><strong>Legend:</strong> cyan dashed contours — synthetic position uncertainty; salmon soft field — illustrative listening region, not a measured acoustic field. Neutral percentages are normalized distance-based contributions. Fusion uses a deliberately narrower synthetic covariance, not evidence of an advantage.</p>
 </div>;
}

const parts=[
 ["Top controls","Neutral control surface; layout pending."],
 ["Microphone assembly","Acoustic observations; array design pending."],
 ["Processing board","Wi-Fi-capable MCU and signal processing; component selection pending."],
 ["Power and amplifier","Mains-powered concept; no battery specification."],
 ["Acoustic drivers","Driver and optional port or radiator; selection pending."],
 ["Chamber and structural frame","Internal acoustic volume and mechanical support."],
 ["Fabric grille","Removable acoustic fabric exterior."],
 ["Base, connector and fasteners","Power entry, structural attachment and seals."]
] as const;
export function OrbitAssembly() {
 const [amount,setAmount]=useState(1);const [selected,setSelected]=useState<number|null>(null);
 const id=useId();
 const pos=[70,120,170,220,290,362,415,482];
 const y=(i:number)=>250+(pos[i]-250)*amount;
 const opacity=(i:number)=>selected===null||selected===i?1:.33;
 return <div className="final-grid">
 <div><figure className="final-stage" style={{marginTop:0}}>
 <svg viewBox="0 0 700 575" role="img" aria-label="Exploded conceptual speaker assembly with eight independently movable schematic component groups">
 <defs><linearGradient id={id+"metal"} x1="0" x2="1"><stop stopColor="#8d9092"/><stop offset=".45" stopColor="#e6e7e6"/><stop offset="1" stopColor="#909294"/></linearGradient><linearGradient id={id+"black"} x1="0" x2="1"><stop stopColor="#1b1c1e"/><stop offset=".5" stopColor="#535557"/><stop offset="1" stopColor="#242527"/></linearGradient><pattern id={id+"fabric"} width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#777"/><circle cx="3" cy="3" r=".7" fill="#222"/></pattern></defs>
 <ellipse cx="350" cy="520" rx="122" ry="23" fill="#000" opacity=".07"/>
 <path d="M350 33V512" stroke="#bbb" strokeDasharray="4 7"/>
 {parts.map((part,i)=><g key={part[0]} transform={`translate(350 ${y(i)})`} opacity={opacity(i)} style={{transition:"opacity .18s"}}>
 {i===0?<g><rect x="-82" y="-11" width="164" height="21" rx="10" fill={`url(#${id}metal)`}/><ellipse cy="-11" rx="82" ry="20" fill="#d7d8d8" stroke="#999"/><path d="M-28 -13H28M0 -20V-6" stroke="#555"/></g>:
 i===1?<g><ellipse rx="76" ry="17" fill="#696c6d" stroke="#303438"/>{[-45,-15,15,45].map(x=><rect key={x} x={x-5} y="-7" width="10" height="10" fill="#b1b3b4" stroke="#333"/>)}</g>:
 i===2||i===3?<g><path d="M-74 -16H62L77 4 60 19H-61L-77 0Z" fill={i===2?"#6e7274":"#53575a"} stroke="#333"/><rect x="-23" y="-10" width="35" height="22" fill="#1b1c1d"/>{[-58,-40,25,42].map(x=><rect key={x} x={x} y="-5" width="10" height="13" fill="#c2c3c3"/>)}</g>:
 i===4?<g><ellipse cy="6" rx="75" ry="25" fill="#222"/><ellipse cy="-2" rx="68" ry="23" fill="#747779"/><ellipse cy="-3" rx="55" ry="18" fill="#26282a"/><ellipse cy="-3" rx="20" ry="8" fill="#a0a2a4"/></g>:
 i===5?<g><path d="M-80 -32V26Q0 59 80 26V-32" fill={`url(#${id}black)`}/><ellipse cy="-32" rx="80" ry="21" fill="#939597" stroke="#333"/><ellipse cy="-32" rx="58" ry="14" fill="#292b2d"/></g>:
 i===6?<g><path d="M-92 -36V30Q0 64 92 30V-36" fill={`url(#${id}black)`}/><path d="M-92 -36V30Q0 64 92 30V-36" fill={`url(#${id}fabric)`} opacity=".65"/><ellipse cy="-36" rx="92" ry="24" fill="#45484a" stroke="#a2a4a4"/><ellipse cy="-36" rx="79" ry="18" fill="#fafaf8"/></g>:
 <g><rect x="-84" y="-9" width="168" height="19" rx="8" fill={`url(#${id}metal)`}/><ellipse cy="-9" rx="84" ry="20" fill="#aeb0b1"/><rect x="-9" y="-4" width="18" height="8" fill="#343638"/></g>}
 {amount>.7&&<><path d="M99 0H155" stroke="#787878"/><text x="163" y="4" fontSize="12" fill="#303438">{String(i+1).padStart(2,"0")}</text></>}
 </g>)}
 </svg><figcaption>Temporary exploded-view component schematic. Independent 2D layers, not CAD, photoreal 3D meshes or an approved assembly.</figcaption>
 </figure><div className="final-controls"><button type="button" onClick={()=>setAmount(0)}>Assembled</button><button type="button" onClick={()=>setAmount(1)}>Exploded</button><label htmlFor={id}>Separation · {Math.round(amount*100)}%<input id={id} type="range" min="0" max="100" value={Math.round(amount*100)} onChange={e=>setAmount(Number(e.target.value)/100)}/></label></div></div>
 <div><p className="ral-kicker">Concept architecture / component selection pending</p><ol className="final-bom">{parts.map(([name,detail],i)=><li key={name}><button type="button" aria-pressed={selected===i} onClick={()=>setSelected(selected===i?null:i)}>{String(i+1).padStart(2,"0")} / {name}<span>{detail}</span></button></li>)}</ol><p className="ral-caption">Provisional functional blocks only. No verified dimensions, quantities, part numbers, costs or production specifications.</p></div>
 </div>;
}
