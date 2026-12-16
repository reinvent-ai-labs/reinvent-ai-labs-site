import { useEffect, useId, useRef, useState } from "react";
import { PixelOrbitScene, PixelExploded, orbitNodes, orbitListener, type PixelMode } from "./PixelOrbit";

type Mode = PixelMode;
const nodes = orbitNodes;
const nodeNames = ["A","B","C","D"];
const listener = orbitListener;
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
function Room({t,mode,adaptive}:{t:number;mode:Mode;adaptive:boolean}) {return <PixelOrbitScene t={t} mode={mode} adaptive={adaptive}/>;}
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
 <Room t={t} mode={mode} adaptive={a}/><figcaption>{comparison?"Identical synthetic listener path. ":""}Illustrative simulation — not measured performance. Pixel-grid spatial model, not measured 3DGS.</figcaption><GainReadout t={t} adaptive={a}/>
 </figure>)}
 </div>
 <div className="final-controls">
 <button type="button" onClick={()=>setPlaying(p=>!p)}>{playing?"Pause":"Play"}</button>
 <button type="button" onClick={()=>{setT(0);setPlaying(false);}}>Replay from start</button>
 <label htmlFor={label}>Listener position · {Math.round(t*100)}%<input id={label} type="range" min="0" max="1000" value={Math.round(t*1000)} onChange={e=>{setPlaying(false);setT(Number(e.target.value)/1000);}}/></label>
 <fieldset><legend>Sensing model</legend>{(["acoustic","wifi","fused"] as const).map(m=><button key={m} type="button" aria-pressed={m===mode} onClick={()=>setMode(m)}>{m==="wifi"?"Wi-Fi":m==="fused"?"Fused":"Acoustic"}</button>)}</fieldset>
 {!comparison&&<button type="button" aria-pressed={adaptive} onClick={()=>setAdaptive(v=>!v)}>{adaptive?"Adaptive output":"Fixed output"}</button>}
 </div>
 <p className="ral-caption"><strong>Legend:</strong> cyan dithered Gaussian — synthetic position uncertainty; salmon dithered field — illustrative listening region, not a measured acoustic field. Neutral percentages are normalized distance-based contributions. Fusion uses a deliberately narrower synthetic covariance, not evidence of an advantage.</p>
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
 return <div className="orbit-pixel-assembly-layout">
 <div><figure className="final-stage orbit-assembly-stage" style={{marginTop:0}}>
 <PixelExploded amount={amount} selected={selected}/><figcaption>Interactive pixel-grid component study. Independent 2D layers, not CAD or an approved assembly.</figcaption>
 </figure><div className="final-controls"><button type="button" onClick={()=>setAmount(0)}>Assembled</button><button type="button" onClick={()=>setAmount(1)}>Exploded</button><label htmlFor={id}>Separation · {Math.round(amount*100)}%<input id={id} type="range" min="0" max="100" value={Math.round(amount*100)} onChange={e=>setAmount(Number(e.target.value)/100)}/></label></div></div>
 <div><p className="ral-kicker">Concept architecture / component selection pending</p><ol className="final-bom">{parts.map(([name,detail],i)=><li key={name}><button type="button" aria-pressed={selected===i} onClick={()=>setSelected(selected===i?null:i)}>{String(i+1).padStart(2,"0")} / {name}<span>{detail}</span></button></li>)}</ol><p className="ral-caption">Provisional functional blocks only. No verified dimensions, quantities, part numbers, costs or production specifications.</p></div>
 </div>;
}
