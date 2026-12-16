import { useId } from "react";

export type PixelMode = "acoustic" | "wifi" | "fused";
export const orbitNodes = [{x:112,y:341},{x:264,y:185},{x:649,y:185},{x:804,y:341}];
export function orbitListener(t:number) {return {x:180+570*t,y:295-57*Math.sin(Math.PI*t)};}

const bayer=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const cyan="#36DEDE", salmon="#FA8072";
const neutral=["#e8e9e6","#bfc2be","#858986","#4c514f","#181b1a"];
function dot(x:number,y:number,s=4){return `M${x} ${y}h${s}v${s}h-${s}Z`;}
function floorContains(x:number,y:number) {
 if(y<210||y>398)return false;
 const edge=175-(y-210)*.72;return x>edge&&x<920-edge;
}
function cloud(t:number,mode:PixelMode,adaptive:boolean) {
 const p=orbitListener(t);
 const sigma=mode==="fused"?46:mode==="wifi"?83:67;
 let a="",b="",aStrong="",bStrong="";
 for(let y=214;y<398;y+=4)for(let x=40;x<880;x+=4){
   if(!floorContains(x,y))continue;
   const threshold=(bayer[((y>>2)&3)*4+((x>>2)&3)]+.5)/16;
   const g=Math.exp(-.5*(((x-p.x)/sigma)**2+((y-p.y)/(sigma*.42))**2));
   const h=adaptive?Math.exp(-.5*(((x-p.x)/128)**2+((y-p.y)/41)**2)):
     Math.max(...orbitNodes.map(n=>Math.exp(-.5*(((x-n.x)/70)**2+((y-n.y)/24)**2))));
   if(g>.72&&threshold<g*.8)aStrong+=dot(x,y,3);
   else if(threshold<g*.68)a+=dot(x,y,3);
   else if(h>.64&&threshold<h*.62)bStrong+=dot(x,y,3);
   else if(threshold<h*.36)b+=dot(x,y,3);
 }
 return {a,b,aStrong,bStrong};
}
function pixelEllipse(cx:number,cy:number,rx:number,ry:number,step=4) {
 let d="";
 for(let y=Math.floor((cy-ry)/step)*step;y<=cy+ry;y+=step)for(let x=Math.floor((cx-rx)/step)*step;x<=cx+rx;x+=step){
   if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)d+=dot(x,y,step);
 }
 return d;
}
function PixelSpeaker({x,y,label}:{x:number;y:number;label:string}) {
 return <g transform={`translate(${x} ${y})`}>
   <path d="M-20 0H22V4H30V8H-12V4H-20Z" fill="#141716" opacity=".14"/>
   <path d="M-20 -52H-16V-60H16V-56H24V-8H20V0H-16V-4H-20Z" fill="#171b1a"/>
   <path d="M-16 -56H16V-52H20V-48H-20V-52H-16Z" fill="#d0d3ce"/>
   <path d="M-16 -48H16V-8H-16Z" fill="#4a504d"/>
   {Array.from({length:10},(_,i)=><path key={i} d={`M-16 ${-46+i*4}h32v1h-32Z`} fill="#969c97" opacity={i%2?.35:.7}/>)}
   <path d="M16 -48H20V-8H16Z" fill="#292d2b"/>
   <path d="M-12 -4H16V0H-12Z" fill="#b9bdb8"/>
   <text x="0" y="17" textAnchor="middle" fontSize="10" fill="#343936">{label}</text>
 </g>;
}
export function PixelOrbitScene({t=.46,mode="fused",adaptive=true}:{t?:number;mode?:PixelMode;adaptive?:boolean}) {
 const id=useId();
 const p=orbitListener(t), x=Math.round(p.x/4)*4,y=Math.round(p.y/4)*4;
 const dots=cloud(t,mode,adaptive);
 const walk=Math.round(Math.sin(t*35)*2)*4;
 const floorGrid=Array.from({length:10},(_,i)=>`M${175+i*63.3} 210L${40+i*93.3} 398`).join("");
 return <svg className="orbit-room-image ral-pixel-scene" viewBox="0 0 920 440" role="img" aria-label="Pixel-grid spatial audio concept with four speakers, a walking listener, cyan position uncertainty and salmon listening field" shapeRendering="crispEdges">
  <defs><pattern id={id+"pixels"} width="8" height="8" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#777c77" opacity=".21"/></pattern></defs>
  <path d="M175 35H745V210L880 398H40L175 210Z" fill="#f6f7f4"/>
  <path d="M175 35H745V210H175Z" fill="#edeeeb"/>
  <path d="M175 35L40 120V398L175 210Z" fill="#f0f1ee"/>
  <path d="M745 35L880 120V398L745 210Z" fill="#e1e3df"/>
  <path d="M175 210H745L880 398H40Z" fill="#f7f7f4" stroke="#b8bdb7" strokeWidth="2"/>
  <path d={floorGrid} fill="none" stroke="#d4d7d1" strokeWidth="1"/>
  {[0,1,2,3,4].map(i=><path key={i} d={`M${175-i*27} ${210+i*37.6}H${745+i*27}`} stroke="#d4d7d1" strokeWidth="1"/>)}
  <path d="M175 35H745V210M175 35V210M40 120V398H880V120L745 35" stroke="#b5b9b4" strokeWidth="2" fill="none"/>
  <path d="M175 35H745V210H175Z" fill={`url(#${id}pixels)`}/>
  <g fill="#fff" stroke="#a0a59f" strokeWidth="2"><path d="M220 55H390V134H220Z"/><path d="M305 55V134M220 96H390"/></g>
  <g fill="#c9cdc7" stroke="#90958f" strokeWidth="2">
   <path d="M330 149H534V160H550V205H314V165H330Z"/>
   <path d="M330 158H530V185H330Z" fill="#e0e3de"/><path d="M430 158V185M314 185H550"/>
   <path d="M570 66H708V200H570Z" fill="#d8dbd5"/><path d="M570 99H708M570 132H708M570 165H708" fill="none"/>
  </g>
  {[0,1,2,3,4,5].map(i=><rect key={i} x={580+i*20} y={74+(i%3)*5} width="12" height={25-(i%3)*5} fill={neutral[i%5]}/>)}
  {[0,1,2,3].map(i=><rect key={i} x={590+i*25} y={139+(i%2)*5} width="16" height={24-(i%2)*5} fill={neutral[(i+1)%5]}/>)}
  <path d="M167 193H193V218H171Z" fill="#999e98"/><path d="M180 193V143H175V132H165V148H175V163H155V151H146V165H170V180H195V160H203V150H212V165H195V180H180" fill="#777d76"/>
  <path d="M180 295L250 274 320 254 390 242 460 238 530 242 600 254 670 274 750 295" stroke="#90958e" strokeDasharray="5 7" strokeWidth="2" fill="none"/>
  <path d={dots.b} fill={salmon} opacity=".43"/><path d={dots.bStrong} fill={salmon} opacity=".85"/>
  <path d={dots.a} fill={cyan} opacity=".62"/><path d={dots.aStrong} fill={cyan}/>
  {orbitNodes.map((n,i)=><PixelSpeaker key={i} x={n.x} y={n.y} label={`NODE 0${i+1}`}/>)}
  <g transform={`translate(${x} ${y})`}>
   <path d={pixelEllipse(0,4,23,7)} fill="#151817" opacity=".18"/>
   <path d={`M-8 -36H8V-24H${walk+8}V-8H${walk+16}V0H${walk-4}V-20H${-walk-4}V-4H${-walk+4}V4H${-walk-12}V-16H-8Z`} fill="#343936"/>
   <path d="M-12 -72H12V-64H16V-40H8V-32H-8V-40H-16V-64H-12Z" fill="#777d78"/>
   <path d="M-20 -60H-12V-42H-20ZM12 -60H20V-46H12Z" fill="#4e5550"/>
   <path d="M-8 -92H8V-88H12V-76H8V-72H-8V-76H-12V-88H-8Z" fill="#b8bcb5"/>
   <path d="M-8 -92H8V-96H-4V-92H-12V-84H-8Z" fill="#252a27"/>
  </g>
  <g fill="#535a54" fontSize="10"><text x="180" y="26">ORBIT / SPATIAL FIELD</text><text x="745" y="26" textAnchor="end">SYNTHETIC MODEL</text><text x="40" y="426">X / Y / LISTENER POSTERIOR</text><text x="880" y="426" textAnchor="end">NODE ARRAY / 04</text></g>
 </svg>;
}

export function PixelExploded({amount=1,selected=null}:{amount?:number;selected?:number|null}) {
 const id=useId();
 const positions=[64,116,168,222,286,365,434,505];
 const packed=[202,220,239,257,278,308,292,350];
 const names=["TOP COVER","MIC ARRAY","COMPUTE","POWER / AMP","DRIVER","CHAMBER","GRILLE","BASE"];
 return <svg className="orbit-exploded-image ral-pixel-assembly" viewBox="0 0 900 580" role="img" aria-label="Pixel-grid exploded speaker with eight separated monochrome component layers" shapeRendering="crispEdges">
  <defs><pattern id={id+"mesh"} width="6" height="6" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#90968f"/></pattern></defs>
  <path d="M450 28V552" stroke="#b7bbb6" strokeDasharray="4 8"/>
  {positions.map((pos,i)=>{
   const y=packed[i]+(pos-packed[i])*amount;
   return <g key={i} transform={`translate(450 ${y})`} opacity={selected===null||selected===i?1:.22} className="ral-pixel-layer">
   {i===0?<><path d="M-116 -10H116V12H100V20H-100V12H-116Z" fill="#777c77"/><path d={pixelEllipse(0,-10,116,22)} fill="#d0d3ce"/><path d="M-12 -16H12V-4H-12Z" fill="#a7aca6"/></>:
   i===1?<><path d={pixelEllipse(0,0,110,22)} fill="#272d29"/><path d={pixelEllipse(0,0,78,12)} fill="#f9faf7"/>{[-80,-40,0,40,80].map(x=><rect key={x} x={x-7} y={10-Math.abs(x)/20} width="14" height="10" fill="#858b85"/>)}</>:
   i===2||i===3?<><path d="M-116 -12H100V-8H116V12H100V20H-100V12H-116Z" fill={i===2?"#737a72":"#a5aaa4"}/><path d="M-108 -8H108V8H-108Z" fill="#3e4540"/><rect x="-30" y="-14" width="60" height="26" fill="#171c18"/>{[-90,-65,-45,45,65,90].map(x=><rect key={x} x={x-5} y="-4" width="10" height="12" fill="#c7cbc5"/>)}</>:
   i===4?<><path d={pixelEllipse(0,0,115,30)} fill="#191d1a"/><path d={pixelEllipse(0,-5,100,25)} fill="#9b9f99"/><path d={pixelEllipse(0,-5,85,21)} fill="#393f39"/><path d={pixelEllipse(0,-5,38,13)} fill="#171b18"/><path d={pixelEllipse(0,-5,19,7)} fill="#b4b9b3"/></>:
   i===5?<><path d="M-116 -25H116V25H104V37H-104V25H-116Z" fill="#393f3a"/><path d={pixelEllipse(0,-25,116,24)} fill="#a8ada7"/><path d={pixelEllipse(0,-25,88,16)} fill="#202620"/>{[-88,-44,0,44,88].map(x=><rect key={x} x={x-11} y="-5" width="22" height="25" fill="#c0c5be"/>)}</>:
   i===6?<g transform={`translate(${-145*amount} 0)`}><path d="M-65 -54H65V44H56V54H-56V44H-65Z" fill="#323833"/><path d="M-65 -54H65V54H-65Z" fill={`url(#${id}mesh)`}/><path d={pixelEllipse(0,-54,65,15)} fill="#9da29b"/><path d={pixelEllipse(0,-54,49,9)} fill="#f9faf7"/></g>:
   <><path d="M-116 -8H116V8H104V16H-104V8H-116Z" fill="#777e77"/><path d={pixelEllipse(0,-8,116,22)} fill="#b8beb6"/><rect x="-14" y="-8" width="28" height="10" fill="#343b35"/></>}
   {amount>.65&&<><path d={`M${i===6?-80:125} 0H170`} stroke="#9aa099" strokeDasharray="3 4"/><text x="180" y="4" fontSize="12" fill="#303732">{String(i+1).padStart(2,"0")} / {names[i]}</text></>}
   </g>;
  })}
  <g fontSize="11" fill="#626a62"><text x="32" y="28">ORBIT / 001</text><text x="868" y="28" textAnchor="end">AXONOMETRIC COMPONENT STUDY</text><text x="32" y="553">8 FUNCTIONAL GROUPS</text><text x="868" y="553" textAnchor="end">CONCEPT / NOT TO SCALE</text></g>
 </svg>;
}
