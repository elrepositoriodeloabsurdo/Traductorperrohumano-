import { useState, useRef, useEffect } from "react";
const FONTS=`@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600;700&family=Nunito:wght@400;600;800&display=swap');`;
const CSS=`
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#fff8f0;--card:#fff;--brown:#8B4513;--brown-l:#D2691E;--yellow:#FFD700;--green:#2E8B57;--red:#DC143C;--ink:#2d1b00;--ink2:#5d4037;--ink3:#8d6e63;--border:#f0d8c0;--sh:0 4px 20px rgba(139,69,19,.1);--sh-lg:0 8px 40px rgba(139,69,19,.18);--ff:'Nunito',sans-serif;--fd:'Fredoka',sans-serif}
html,body{min-height:100vh;background:var(--bg);color:var(--ink);font-family:var(--ff)}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes wagTail{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(20deg)}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes dotBlink{0%,100%{opacity:1}50%{opacity:.2}}
@keyframes pop{0%{transform:scale(.8);opacity:0}70%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}
.fu{animation:fadeUp .4s ease both}.pop{animation:pop .35s ease both}
header{background:linear-gradient(135deg,var(--brown),var(--brown-l));padding:18px 32px;display:flex;align-items:center;gap:14px;box-shadow:0 2px 20px rgba(139,69,19,.25)}
.brand-ico{font-size:38px;animation:bounce 1.5s ease-in-out infinite}
.brand-name{font-family:var(--fd);font-size:26px;font-weight:700;color:#fff}
.brand-sub{font-size:11px;color:rgba(255,255,255,.7);background:rgba(255,255,255,.2);padding:2px 10px;border-radius:20px;margin-left:6px}
.hero{text-align:center;padding:40px 20px 24px}
.hero-title{font-family:var(--fd);font-size:clamp(28px,5vw,56px);font-weight:700;color:var(--ink);margin-bottom:10px}
.hero-title span{color:var(--brown)}
.hero-sub{color:var(--ink3);font-size:15px;max-width:480px;margin:0 auto 28px;line-height:1.6}
.toggle{display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 28px;background:#fff;border:2px solid var(--border);border-radius:50px;padding:5px;max-width:360px;box-shadow:var(--sh)}
.tog-btn{flex:1;padding:10px 18px;border:none;border-radius:40px;cursor:pointer;font-family:var(--fd);font-size:14px;font-weight:600;transition:all .25s;color:var(--ink3);background:transparent}
.tog-btn.on{background:linear-gradient(135deg,var(--brown),var(--brown-l));color:#fff;box-shadow:0 4px 14px rgba(139,69,19,.3)}
.main{max-width:720px;margin:0 auto 28px;padding:0 20px}
.card{background:#fff;border-radius:22px;box-shadow:var(--sh-lg);overflow:hidden;border:2px solid var(--border)}
.panels{display:grid;grid-template-columns:1fr 1fr;min-height:260px}
.panel{padding:22px;display:flex;flex-direction:column;gap:10px}
.panel-l{border-right:2px solid var(--border)}
.p-label{font-family:var(--fd);font-size:12px;font-weight:600;color:var(--ink3);display:flex;align-items:center;gap:6px;text-transform:uppercase;letter-spacing:.06em}
.p-ta{flex:1;border:none;outline:none;resize:none;font-family:var(--ff);font-size:13.5px;color:var(--ink);background:transparent;min-height:150px;line-height:1.65}
.p-ta::placeholder{color:#e0c8b0}
.p-out{flex:1;min-height:150px;font-size:13.5px;color:var(--ink2);line-height:1.65}
.out-placeholder{color:#e0c8b0;font-size:13px;font-style:italic}
.out-text{animation:fadeUp .4s ease}
.thinking{display:flex;align-items:center;gap:5px;color:var(--ink3);font-size:12px;font-style:italic}
.thinking span{width:6px;height:6px;border-radius:50%;background:var(--brown);animation:dotBlink 1.2s infinite}
.thinking span:nth-child(2){animation-delay:.2s}.thinking span:nth-child(3){animation-delay:.4s}
.divider{display:flex;align-items:center;justify-content:center;padding:14px;background:linear-gradient(135deg,#fff8f0,#fff3e0);border-top:2px solid var(--border);gap:12px}
.btn{font-family:var(--fd);font-size:15px;font-weight:600;border:none;border-radius:50px;padding:11px 28px;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:8px}
.btn-main{background:linear-gradient(135deg,var(--brown),var(--brown-l));color:#fff;box-shadow:0 4px 16px rgba(139,69,19,.3)}
.btn-main:hover{transform:translateY(-2px);box-shadow:0 6px 22px rgba(139,69,19,.4)}
.btn-main:disabled{opacity:.5;cursor:not-allowed;transform:none !important}
.btn-sec{background:#fff;border:2px solid var(--border);color:var(--ink3);font-size:13px;padding:9px 16px}
.btn-sec:hover{border-color:var(--brown-l);color:var(--brown)}
.spinner{animation:spin 1s linear infinite;display:inline-block}
.examples{max-width:720px;margin:0 auto 28px;padding:0 20px}
.ex-title{font-family:var(--fd);font-size:17px;font-weight:600;color:var(--ink2);margin-bottom:12px;display:flex;align-items:center;gap:7px}
.ex-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}
.ex-card{background:#fff;border:2px solid var(--border);border-radius:14px;padding:14px;cursor:pointer;transition:all .2s}
.ex-card:hover{border-color:var(--brown-l);transform:translateY(-2px);box-shadow:var(--sh)}
.ex-from{font-size:10px;font-weight:700;color:var(--brown);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px}
.ex-text{font-size:12px;color:var(--ink3);font-style:italic;line-height:1.5}
.facts{max-width:720px;margin:0 auto 28px;padding:0 20px}
.fact-card{background:linear-gradient(135deg,#fff8e1,#fff3cd);border:2px solid #ffe082;border-radius:18px;padding:18px 22px;cursor:pointer;display:flex;align-items:center;gap:14px;transition:all .2s}
.fact-card:hover{transform:translateY(-2px)}
.fact-ico{font-size:30px;animation:bounce 2s infinite;flex-shrink:0}
.fact-lbl{font-size:10px;font-weight:700;color:var(--brown);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}
.fact-text{font-size:13px;color:var(--ink2);line-height:1.5;animation:fadeUp .4s ease}
.hist{max-width:720px;margin:0 auto 28px;padding:0 20px}
.hist-title{font-family:var(--fd);font-size:17px;font-weight:600;color:var(--ink2);margin-bottom:12px;display:flex;align-items:center;gap:7px}
.h-item{background:#fff;border:2px solid var(--border);border-radius:14px;padding:14px;margin-bottom:9px;display:flex;gap:12px;animation:fadeUp .3s ease}
.h-ico{font-size:26px;flex-shrink:0}
.h-dir{font-size:10px;font-weight:700;color:var(--brown);text-transform:uppercase;margin-bottom:3px}
.h-orig{font-size:11px;color:var(--ink3);margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.h-out{font-size:13px;color:var(--ink2);line-height:1.5}
footer{text-align:center;padding:22px;color:var(--ink3);font-size:11px;border-top:2px solid var(--border);background:#fff8f0;margin-top:auto}
.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--green);color:#fff;border-radius:50px;padding:11px 22px;font-family:var(--fd);font-size:14px;font-weight:600;animation:pop .3s ease;box-shadow:var(--sh-lg);z-index:999;white-space:nowrap}
.tail{display:inline-block;animation:wagTail .4s ease-in-out infinite;transform-origin:left center;margin-left:4px}
@media(max-width:580px){.panels{grid-template-columns:1fr}.panel-l{border-right:none;border-bottom:2px solid var(--border)}.ex-grid{grid-template-columns:1fr}}
`;
const FACTS=["Los perros pueden oler el miedo humano. Y les parece gracioso.","Un perro promedio entiende ~250 palabras. Pero decide ignorar la mayoría.","Los perros sueñan igual que los humanos. Probablemente sueñan con comida.","El perro más viejo registrado vivió 29 años. Lo logró siendo buena persona.","Los perros tienen 3 párpados. El tercero es para cuando te hacen ojitos.","Los perros pueden detectar el cáncer. Pero prefieren detectar ardillas.","El cerebro de un perro procesa las caras humanas igual que nosotros. Por eso saben cuándo estás triste y van a lamerte.","Los perros transpiran por las patas. Por eso dejan marcas en el piso de tu casa."];
const EX_DOG=[{text:"¡Guau guau GUAU!",hint:"Emergencia de nivel máximo"},{text:"Wuf... guau guau 🐾",hint:"Humor variable + petición"},{text:"AROOOOO!! wuf wuf",hint:"Modo lobo ancestral activado"},{text:"grrr... wuf.",hint:"Advertencia seria, modo serio"}];
const EX_HUMAN=[{text:"¡Eres el mejor perro del mundo!",hint:"Declaración de amor canino"},{text:"¡Bájate del sofá AHORA!",hint:"Orden que será ignorada"},{text:"¿Quieres salir a pasear?",hint:"La frase más emocionante del universo"},{text:"No, la comida no está lista todavía",hint:"Devastación total"}];
function Toast({msg,onClose}){useEffect(()=>{const t=setTimeout(onClose,2400);return()=>clearTimeout(t);},[]);return <div className="toast">🐶 {msg}</div>;}
export default function App(){
  const [dir,setDir]=useState("dog2human");
  const [input,setInput]=useState("");
  const [output,setOutput]=useState("");
  const [loading,setLoading]=useState(false);
  const [history,setHistory]=useState([]);
  const [factIdx,setFactIdx]=useState(0);
  const [toast,setToast]=useState(null);
  const [copied,setCopied]=useState(false);
  const ref=useRef(null);
  const isDog=dir==="dog2human";
  const buildPrompt=()=>{
    if(isDog)return`Eres el mejor traductor de perro a humano del planeta. Interpreta ladridos, gruñidos, aullidos y sonidos caninos y tradúcelos al español chileno con humor, emoción exagerada y personalidad de perro leal pero caótico.\n\nReglas:\n- Traduce el "texto canino" a lo que probablemente el perro quiere decir\n- Los perros son EXCESIVAMENTE entusiastas, dramáticos y hambrientos\n- Máximo 3-4 oraciones con actitud perruna chilena\n- Responde SOLO la traducción\n\nTexto del perro: "${input}"\n\nTraducción:`;
    return`Eres el mejor traductor de humano a perro del planeta. Convierte texto en español a lenguaje canino auténtico: ladridos, gruñidos, aullidos, wuf, guau, etc.\n\nReglas:\n- Usa SOLO sonidos caninos: guau, wuf, woof, grr, arooo, etc.\n- Varía intensidad (mayúsculas = emoción máxima)\n- Añade *acciones entre asteriscos* como *mueve la cola*, *ladra*, *da vueltas*\n- Responde SOLO el texto en "perro"\n- Máximo 3 líneas\n\nTexto humano: "${input}"\n\nTraducción:`;
  };
  const translate=async()=>{
    if(!input.trim()||loading)return;
    setLoading(true);setOutput("");
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:buildPrompt()}]})});
      const d=await r.json();
      const txt=d.content?.[0]?.text||"Guau... (error de traducción)";
      setOutput(txt);
      setHistory(prev=>[{dir,original:input,translated:txt,time:new Date().toLocaleTimeString("es-CL",{hour:"2-digit",minute:"2-digit"})},...prev.slice(0,8)]);
    }catch(e){setOutput(isDog?"Error: el perro se distrajo con una ardilla.":"guau wuf grr... *error*");}
    setLoading(false);
  };
  const copy=()=>{if(!output)return;navigator.clipboard.writeText(output).catch(()=>{});setCopied(true);setToast("¡Copiado!");setTimeout(()=>setCopied(false),2000);};
  const examples=isDog?EX_DOG:EX_HUMAN;
  return(
    <>
      <style>{FONTS+CSS}</style>
      <div style={{display:"flex",flexDirection:"column",minHeight:"100vh"}}>
        <header className="fu">
          <span className="brand-ico">🐕</span>
          <div>
            <span className="brand-name">GuauTraductor</span>
            <span className="brand-sub">IA Canina</span>
          </div>
        </header>
        <div className="hero fu">
          <h1 className="hero-title">¿Qué dijo el <span>perro</span>?</h1>
          <p className="hero-sub">El primer traductor de perro a humano (y viceversa). Powered by Claude · Ladridos garantizados*</p>
          <div className="toggle">
            <button className={`tog-btn${isDog?" on":""}`} onClick={()=>{setDir("dog2human");setInput("");setOutput("");}}>🐕 Perro → Humano</button>
            <span style={{color:"var(--ink3)",fontSize:16}}>⇄</span>
            <button className={`tog-btn${!isDog?" on":""}`} onClick={()=>{setDir("human2dog");setInput("");setOutput("");}}>🧑 Humano → Perro</button>
          </div>
        </div>
        <div className="main">
          <div className="card pop">
            <div className="panels">
              <div className="panel panel-l">
                <div className="p-label"><span>{isDog?"🐕":"🧑"}</span>{isDog?"Escribe en Perro":"Escribe en Humano"}</div>
                <textarea ref={ref} className="p-ta" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&e.ctrlKey&&translate()} placeholder={isDog?"Ej: GUAU GUAU guau!!\nAROOOO wuf wuf\n\nCtrl+Enter traduce":"Ej: ¿Quieres salir a pasear?\n\nCtrl+Enter traduce"} maxLength={400}/>
                <div style={{fontSize:10,color:"var(--ink3)",textAlign:"right",fontFamily:"monospace"}}>{input.length}/400</div>
              </div>
              <div className="panel">
                <div className="p-label"><span>{isDog?"🧑":"🐕"}</span>{isDog?"Traducción Humana":"Traducción Canina"}</div>
                <div className="p-out">
                  {loading?<div className="thinking"><span/><span/><span/><span style={{marginLeft:4}}>traduciendo...</span></div>
                  :output?<div className="out-text">{output}</div>
                  :<div className="out-placeholder">{isDog?"La traducción aparecerá aquí 🐾":"Tu mensaje en perro aparecerá aquí 🐕"}</div>}
                </div>
              </div>
            </div>
            <div className="divider">
              <button className="btn btn-main" onClick={translate} disabled={loading||!input.trim()}>
                {loading?<><span className="spinner">⟳</span> Traduciendo...</>:<>{isDog?"🐕→🧑":"🧑→🐕"} Traducir</>}
              </button>
              {output&&<button className={`btn btn-sec${copied?" copied":""}`} onClick={copy}>{copied?"✓ Copiado":"📋 Copiar"}</button>}
              {(input||output)&&<button className="btn btn-sec" onClick={()=>{setInput("");setOutput("");}}>🗑</button>}
            </div>
          </div>
          <div style={{fontSize:11,color:"var(--ink3)",textAlign:"center",marginTop:8}}>* Precisión no garantizada. Los perros se distrajeron durante el entrenamiento.</div>
        </div>
        <div className="examples fu">
          <div className="ex-title">💡 Ejemplos {isDog?"de perro":"para traducir"}</div>
          <div className="ex-grid">
            {examples.map((ex,i)=>(
              <div key={i} className="ex-card" onClick={()=>{setInput(ex.text);setOutput("");ref.current?.focus();}}>
                <div className="ex-from">{isDog?"🐕 Perro dice:":"🧑 Humano dice:"}</div>
                <div className="ex-text">"{ex.text}"</div>
                <div style={{fontSize:10,color:"var(--ink3)",fontStyle:"italic",marginTop:4}}>{ex.hint}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="facts fu">
          <div className="fact-card" onClick={()=>setFactIdx(i=>(i+1)%FACTS.length)}>
            <span className="fact-ico">🐶</span>
            <div>
              <div className="fact-lbl">🔬 Dato canino #{factIdx+1} · Click para otro</div>
              <div className="fact-text" key={factIdx}>{FACTS[factIdx]}</div>
            </div>
          </div>
        </div>
        {history.length>0&&(
          <div className="hist fu">
            <div className="hist-title">📜 Historial <button onClick={()=>setHistory([])} style={{marginLeft:"auto",background:"none",border:"none",color:"var(--ink3)",fontSize:11,cursor:"pointer",textDecoration:"underline",fontFamily:"var(--ff)"}}>Borrar</button></div>
            {history.map((h,i)=>(
              <div key={i} className="h-item">
                <span className="h-ico">{h.dir==="dog2human"?"🐕":"🧑"}</span>
                <div style={{flex:1,minWidth:0}}>
                  <div className="h-dir">{h.dir==="dog2human"?"Perro → Humano":"Humano → Perro"}</div>
                  <div className="h-orig">"{h.original}"</div>
                  <div className="h-out">{h.translated}</div>
                  <div style={{fontSize:10,color:"#e0c8b0",fontFamily:"monospace",marginTop:4}}>{h.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
        <footer>Hecho con 🐾 y muchos ladridos · GuauTraductor by VibeCodingChile<br/><span style={{fontSize:10,opacity:.6}}>Los perros no fueron consultados. Estaban ocupados persiguiendo ardillas.</span></footer>
      </div>
      {toast&&<Toast msg={toast} onClose={()=>setToast(null)}/>}
    </>
  );
}
