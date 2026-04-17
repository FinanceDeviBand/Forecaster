import { useState, useEffect } from "react";

// ─── Brand & Config ──────────────────────────────────────────────────────────
const G = "#5fad45";
const GD = "#1b2418";

const MONTHS = [
  { key:"2026-01",s:"Jan",actual:true  },
  { key:"2026-02",s:"Feb",actual:true  },
  { key:"2026-03",s:"Mar",actual:true  },
  { key:"2026-04",s:"Apr",actual:false },
  { key:"2026-05",s:"Máj",actual:false },
  { key:"2026-06",s:"Jún",actual:false },
  { key:"2026-07",s:"Júl",actual:false },
  { key:"2026-08",s:"Aug",actual:false },
  { key:"2026-09",s:"Sep",actual:false },
  { key:"2026-10",s:"Okt",actual:false },
  { key:"2026-11",s:"Nov",actual:false },
  { key:"2026-12",s:"Dec",actual:false },
];

const INIT = {
  projects:[
    {id:"p1",client:"Dr.Max",               mgr:"Vanda Molnárová"    },
    {id:"p2",client:"Slovenské Elektrárne",  mgr:"Martina Bátorová"   },
    {id:"p3",client:"Budvar",                mgr:"Katarína Puškarová" },
    {id:"p4",client:"Booking.com",           mgr:"Martina Bátorová"   },
    {id:"p5",client:"LIDL",                  mgr:"Lenka Chorvátová"   },
    {id:"p6",client:"Protetika",             mgr:"Lenka Chorvátová"   },
    {id:"p7",client:"Immocap",               mgr:"Katarína Puškarová" },
    {id:"p8",client:"EANM",                  mgr:"Martina Bátorová"   },
    {id:"p9",client:"Finax",                 mgr:"Katarína Puškarová" },
    {id:"p10",client:"Rajo",                 mgr:"Lenka Chorvátová"   },
  ],
  forecasts:{
    p1: {"2026-01":19566,"2026-02":29463,"2026-03":30335,"2026-04":35000,"2026-05":32000,"2026-06":28000,"2026-07":15000,"2026-08":20000,"2026-09":25000,"2026-10":18000,"2026-11":12000,"2026-12":15000},
    p2: {"2026-01":20842,"2026-02":23146,"2026-03":18500,"2026-04":8000,"2026-05":10000,"2026-06":8132},
    p3: {"2026-01":11235,"2026-02":21371,"2026-03":26823,"2026-04":22000,"2026-05":18000,"2026-06":15000,"2026-07":10000,"2026-08":8000},
    p4: {"2026-01":18269,"2026-02":15980,"2026-03":12241,"2026-04":30000,"2026-05":35000,"2026-06":25000,"2026-07":15000,"2026-08":18000},
    p5: {"2026-01":4261,"2026-02":12586,"2026-03":10982,"2026-04":10000,"2026-05":12000,"2026-06":8000},
    p6: {"2026-02":18985,"2026-03":6243,"2026-04":8000,"2026-05":10000,"2026-06":9000},
    p7: {"2026-01":5526,"2026-02":7452,"2026-03":7719,"2026-04":5000,"2026-05":3000,"2026-06":2455},
    p8: {"2026-01":3814,"2026-02":1264,"2026-03":8265,"2026-04":5000,"2026-05":4000},
    p9: {"2026-03":7000,"2026-04":15000,"2026-05":18000,"2026-06":15000,"2026-07":10000},
    p10:{"2026-01":12339,"2026-02":1325,"2026-03":559,"2026-04":3600},
  },
  budgets:{
    p1: {bE:30000,aE:30335,bH:150,aH:155},
    p2: {bE:20000,aE:18500,bH:110,aH:95 },
    p3: {bE:25000,aE:26823,bH:130,aH:138},
    p4: {bE:15000,aE:12241,bH:80, aH:65 },
    p5: {bE:12000,aE:10982,bH:70, aH:62 },
    p6: {bE:7000, aE:6243, bH:45, aH:40 },
    p7: {bE:8000, aE:7719, bH:50, aH:48 },
    p8: {bE:12000,aE:13343,bH:65, aH:72 },
    p9: {bE:20000,aE:7000, bH:100,aH:35 },
    p10:{bE:5000, aE:559,  bH:30, aH:8  },
  },
};

const N = (n) => n != null && n !== 0
  ? new Intl.NumberFormat("sk-SK",{maximumFractionDigits:0}).format(Math.round(n))
  : "—";

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab,setTab]     = useState("dashboard");
  const [data,setData]   = useState(INIT);
  const [ready,setReady] = useState(false);

  useEffect(()=>{
    try{const r=localStorage.getItem("tf2");if(r)setData(JSON.parse(r));}catch{}
    setReady(true);
  },[]);

  useEffect(()=>{
    if(!ready)return;
    try{localStorage.setItem("tf2",JSON.stringify(data));}catch{}
  },[data,ready]);

  const setF=(pid,mkey,raw)=>{
    const v=parseFloat(String(raw).replace(/[^\d.,]/g,"").replace(",","."))||null;
    setData(d=>({...d,forecasts:{...d.forecasts,[pid]:{...(d.forecasts[pid]||{}),[mkey]:v}}}));
  };
  const setB=(pid,field,raw)=>{
    const v=parseFloat(String(raw).replace(/[^\d.,]/g,"").replace(",","."))||0;
    setData(d=>({...d,budgets:{...d.budgets,[pid]:{...(d.budgets[pid]||{}),[field]:v}}}));
  };
  const addProject=(client,mgr)=>{
    const id="p"+Date.now();
    setData(d=>({...d,projects:[...d.projects,{id,client,mgr}]}));
  };

  const {projects,forecasts,budgets}=data;

  return (
    <div style={{fontFamily:"'DM Sans',sans-serif",background:"#f4f5f2",minHeight:"100vh",display:"flex"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px;height:5px}
        ::-webkit-scrollbar-thumb{background:#d1d5db;border-radius:4px}
        .ec:hover{background:#edf7e5 !important;cursor:pointer}
        .nb:hover{background:rgba(95,173,69,0.1)}
        input{font-family:inherit;outline:none}
        input:focus{box-shadow:0 0 0 2px rgba(95,173,69,0.4)}
      `}</style>

      {/* ── Sidebar ── */}
      <aside style={{width:228,background:GD,display:"flex",flexDirection:"column",flexShrink:0,minHeight:"100vh"}}>
        <div style={{padding:"26px 20px 22px",borderBottom:"1px solid rgba(255,255,255,0.07)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:40,height:40,background:G,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:"#fff",fontSize:17,letterSpacing:-0.5}}>T</div>
            <div>
              <div style={{color:"#fff",fontWeight:700,fontSize:15.5,letterSpacing:0.4}}>TRIAD</div>
              <div style={{color:"rgba(255,255,255,0.33)",fontSize:11.5}}>Finance Planner</div>
            </div>
          </div>
        </div>

        <nav style={{padding:"18px 10px",flex:1}}>
          {[
            {id:"dashboard",    ico:"▣", label:"Dashboard"},
            {id:"forecast",     ico:"◈", label:"Výhľad projektov"},
            {id:"profitability",ico:"◎", label:"Ziskovosť"},
          ].map(({id,ico,label})=>(
            <button key={id} className="nb" onClick={()=>setTab(id)} style={{
              width:"100%",textAlign:"left",border:"none",borderRadius:8,
              padding:"11px 14px",marginBottom:3,cursor:"pointer",
              display:"flex",alignItems:"center",gap:10,
              color:tab===id?"#fff":"rgba(255,255,255,0.48)",
              fontSize:13.5,fontFamily:"inherit",fontWeight:tab===id?600:400,
              background:tab===id?G:"transparent",transition:"background 0.12s",
            }}>
              <span style={{fontSize:14,opacity:0.8}}>{ico}</span>{label}
            </button>
          ))}
        </nav>

        <div style={{padding:"0 14px 24px"}}>
          <div style={{background:"rgba(95,173,69,0.13)",borderRadius:10,padding:"16px"}}>
            <div style={{color:G,fontSize:9.5,fontWeight:700,letterSpacing:1.3,marginBottom:7,textTransform:"uppercase"}}>Target 2026</div>
            <div style={{color:"#fff",fontSize:24,fontWeight:800,lineHeight:1}}>142 tis. €</div>
            <div style={{color:"rgba(255,255,255,0.3)",fontSize:11.5,marginTop:5}}>plánovaný čistý zisk</div>
          </div>
        </div>
      </aside>

      {/* ── Content ── */}
      <main style={{flex:1,overflow:"auto",minWidth:0}}>
        {tab==="dashboard"     && <Dashboard     projects={projects} forecasts={forecasts}/>}
        {tab==="forecast"      && <Forecast      projects={projects} forecasts={forecasts} setF={setF} addProject={addProject}/>}
        {tab==="profitability" && <Profitability projects={projects} budgets={budgets} setB={setB}/>}
      </main>
    </div>
  );
}

// ─── Dashboard ───────────────────────────────────────────────────────────────
function Dashboard({projects,forecasts}){
  const sum=(keys)=>projects.reduce((s,p)=>s+keys.reduce((ss,k)=>ss+(forecasts[p.id]?.[k]||0),0),0);
  const ytdKeys  = MONTHS.filter(m=>m.actual).map(m=>m.key);
  const fcastKeys= MONTHS.filter(m=>!m.actual).map(m=>m.key);
  const ytdTotal = sum(ytdKeys);
  const fcastTotal=sum(fcastKeys);

  const chartData=MONTHS.map(m=>({
    s:m.s,
    v:projects.reduce((s,p)=>s+(forecasts[p.id]?.[m.key]||0),0),
    actual:m.actual,
  }));
  const maxV=Math.max(...chartData.map(d=>d.v),1);

  const kpis=[
    {label:"Naša práca YTD", val:`${Math.round(ytdTotal/1000)} tis. €`,   sub:"Ján–Mar 2026",    c:G,        bg:"#edf7e8"},
    {label:"Čistý zisk YTD", val:"124 tis. €",                             sub:"Predbežný (Q1)",  c:"#3b82f6",bg:"#eff6ff"},
    {label:"Zisk na NP",     val:"14 %",                                   sub:"Target: 16 %",    c:"#f59e0b",bg:"#fffbeb"},
    {label:"Výhľad zvyšok",  val:`${Math.round(fcastTotal/1000)} tis. €`, sub:"Apr–Dec 2026",    c:"#8b5cf6",bg:"#f5f3ff"},
  ];

  const pvr=[
    {l:"Naša práca",         r:388709,  p:167772, cost:false},
    {l:"Hrubý zisk (GI)",    r:457507,  p:202156, cost:false},
    {l:"Prevádzkové náklady",r:-311743, p:-335507,cost:true },
    {l:"Čistý zisk",         r:124225,  p:-133351,cost:false,bold:true},
  ];

  return (
    <div style={{padding:36}}>
      <h1 style={{fontSize:26,fontWeight:700,color:GD,marginBottom:4}}>Dashboard</h1>
      <p style={{color:"#6b7280",fontSize:13.5,marginBottom:30}}>Prehľad finančného plánu — stav k Marcu 2026</p>

      {/* KPIs */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:26}}>
        {kpis.map((k,i)=>(
          <div key={i} style={{background:"#fff",borderRadius:12,padding:"18px 20px",border:`1px solid ${k.bg}`,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
            <div style={{fontSize:11,color:"#9ca3af",fontWeight:600,textTransform:"uppercase",letterSpacing:0.7,marginBottom:10}}>{k.label}</div>
            <div style={{fontSize:28,fontWeight:800,color:k.c,lineHeight:1}}>{k.val}</div>
            <div style={{fontSize:11.5,color:"#9ca3af",marginTop:8}}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div style={{background:"#fff",borderRadius:12,padding:"22px 24px 14px",marginBottom:22,boxShadow:"0 1px 4px rgba(0,0,0,0.04)",border:"1px solid #e5e7eb"}}>
        <div style={{fontSize:14.5,fontWeight:600,color:GD,marginBottom:18}}>Naša práca — mesačný vývoj 2026</div>
        <div style={{display:"flex",alignItems:"flex-end",gap:4,height:150,paddingBottom:6,borderBottom:"1px solid #f3f4f6"}}>
          {chartData.map((d,i)=>(
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
              {d.v>0&&<div style={{fontSize:8.5,color:"#9ca3af",whiteSpace:"nowrap"}}>{Math.round(d.v/1000)}k</div>}
              <div style={{
                width:"100%",
                height:d.v>0?`${Math.max(4,(d.v/maxV)*118)}px`:"3px",
                background:d.actual?G:"rgba(95,173,69,0.25)",
                borderRadius:"3px 3px 0 0",
              }}/>
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:3,marginTop:5}}>
          {chartData.map((d,i)=>(
            <div key={i} style={{flex:1,textAlign:"center",fontSize:9.5,color:d.actual?"#374151":"#9ca3af",fontWeight:d.actual?600:400}}>{d.s}</div>
          ))}
        </div>
        <div style={{display:"flex",gap:14,marginTop:10}}>
          {[[G,"Skutočnosť"],["rgba(95,173,69,0.25)","Výhľad"]].map(([c,l])=>(
            <div key={l} style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:11,height:11,background:c,borderRadius:2}}/>
              <span style={{fontSize:11.5,color:"#6b7280"}}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Plan vs Reality */}
      <div style={{background:"#fff",borderRadius:12,padding:"22px 24px",boxShadow:"0 1px 4px rgba(0,0,0,0.04)",border:"1px solid #e5e7eb"}}>
        <div style={{fontSize:14.5,fontWeight:600,color:GD,marginBottom:14}}>Plán vs. Realita — YTD (Jan–Mar 2026)</div>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
          <thead>
            <tr>
              {["","Realita","Plán","Rozdiel","Plnenie"].map((h,i)=>(
                <th key={h} style={{padding:"8px 12px",textAlign:i===0?"left":"right",color:"#6b7280",fontWeight:600,fontSize:11.5,borderBottom:"2px solid #e5e7eb"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pvr.map((row,i)=>{
              const diff=row.r-row.p;
              const good=row.cost?diff<0:diff>0;
              const pct=row.p!==0?Math.round((row.r/row.p)*100):null;
              return(
                <tr key={i} style={{borderBottom:"1px solid #f3f4f6"}}>
                  <td style={{padding:"10px 12px",fontWeight:row.bold?700:400,color:"#374151"}}>{row.l}</td>
                  <td style={{padding:"10px 12px",textAlign:"right",fontWeight:600,color:GD}}>{N(row.r)} €</td>
                  <td style={{padding:"10px 12px",textAlign:"right",color:"#9ca3af"}}>{N(row.p)} €</td>
                  <td style={{padding:"10px 12px",textAlign:"right",fontWeight:600,color:good?"#16a34a":"#dc2626"}}>{diff>0?"+":""}{N(diff)} €</td>
                  <td style={{padding:"10px 12px",textAlign:"right"}}>
                    {pct!=null&&<span style={{padding:"2px 9px",borderRadius:20,fontSize:11.5,fontWeight:600,background:good?"#dcfce7":"#fee2e2",color:good?"#16a34a":"#dc2626"}}>{pct}%</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Forecast ────────────────────────────────────────────────────────────────
function Forecast({projects,forecasts,setF,addProject}){
  const [editing,setEditing]=useState(null);
  const [adding,setAdding]  =useState(false);
  const [nC,setNC]=useState("");
  const [nM,setNM]=useState("");

  const mTotal=(k)=>projects.reduce((s,p)=>s+(forecasts[p.id]?.[k]||0),0);
  const pTotal=(pid)=>MONTHS.reduce((s,m)=>s+(forecasts[pid]?.[m.key]||0),0);
  const grand  =projects.reduce((s,p)=>s+pTotal(p.id),0);

  return(
    <div style={{padding:36}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
        <div>
          <h1 style={{fontSize:26,fontWeight:700,color:GD,marginBottom:4}}>Výhľad projektov</h1>
          <p style={{color:"#6b7280",fontSize:13.5}}>Naša práca po klientoch a mesiacoch · klikni na bunku pre editáciu</p>
        </div>
        <button onClick={()=>setAdding(true)} style={{background:G,color:"#fff",border:"none",borderRadius:9,padding:"10px 18px",cursor:"pointer",fontSize:13.5,fontWeight:600,fontFamily:"inherit",flexShrink:0}}>
          + Pridať projekt
        </button>
      </div>

      <div style={{background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,0.04)",border:"1px solid #e5e7eb",overflowX:"auto"}}>
        <table style={{borderCollapse:"collapse",fontSize:12.5,minWidth:1380}}>
          <thead>
            <tr style={{background:"#f9fafb"}}>
              <th style={{textAlign:"left",padding:"12px 16px",color:"#374151",fontWeight:600,position:"sticky",left:0,background:"#f9fafb",borderBottom:"2px solid #e5e7eb",minWidth:170,zIndex:5}}>Klient</th>
              <th style={{textAlign:"left",padding:"12px 14px",color:"#374151",fontWeight:600,borderBottom:"2px solid #e5e7eb",minWidth:155}}>Account manažér</th>
              {MONTHS.map(m=>(
                <th key={m.key} style={{textAlign:"right",padding:"10px 10px",minWidth:82,borderBottom:"2px solid #e5e7eb",background:m.actual?"#edf7e8":"#f9fafb",color:m.actual?GD:"#6b7280",fontWeight:600}}>
                  <div>{m.s}</div>
                  <div style={{fontSize:9.5,fontWeight:400,color:m.actual?G:"#9ca3af"}}>{m.actual?"skut.":"výhľad"}</div>
                </th>
              ))}
              <th style={{textAlign:"right",padding:"12px 14px",color:GD,fontWeight:700,borderBottom:"2px solid #e5e7eb",minWidth:100}}>CELKOM</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p,pi)=>(
              <tr key={p.id} style={{borderBottom:"1px solid #f3f4f6",background:pi%2===0?"#fff":"#fcfcfc"}}>
                <td style={{padding:"9px 16px",fontWeight:500,color:"#374151",position:"sticky",left:0,background:pi%2===0?"#fff":"#fcfcfc",zIndex:4}}>{p.client}</td>
                <td style={{padding:"9px 14px",color:"#9ca3af",fontSize:12}}>{p.mgr}</td>
                {MONTHS.map(m=>{
                  const val=forecasts[p.id]?.[m.key];
                  const isEd=editing?.pid===p.id&&editing?.mkey===m.key;
                  return(
                    <td key={m.key} className={!m.actual?"ec":""}
                      onClick={()=>!m.actual&&setEditing({pid:p.id,mkey:m.key})}
                      style={{padding:"5px 6px",textAlign:"right",borderLeft:"1px solid #f3f4f6",background:m.actual?"#f9fef8":"transparent",cursor:m.actual?"default":"pointer"}}
                    >
                      {isEd?(
                        <input autoFocus defaultValue={val||""}
                          style={{width:72,textAlign:"right",border:"1px solid "+G,borderRadius:4,padding:"3px 5px",fontSize:12.5,background:"#f0f9eb"}}
                          onBlur={e=>{setF(p.id,m.key,e.target.value);setEditing(null);}}
                          onKeyDown={e=>{if(e.key==="Enter"||e.key==="Tab"){setF(p.id,m.key,e.target.value);setEditing(null);}if(e.key==="Escape")setEditing(null);}}
                        />
                      ):(
                        <span style={{color:val?"#374151":"#d1d5db"}}>{val?N(val):(m.actual?"—":"·")}</span>
                      )}
                    </td>
                  );
                })}
                <td style={{padding:"9px 14px",textAlign:"right",fontWeight:700,color:GD}}>{N(pTotal(p.id))}</td>
              </tr>
            ))}
            <tr style={{background:"#edf7e5",borderTop:"2px solid #c6e8b4"}}>
              <td style={{padding:"12px 16px",fontWeight:700,color:GD,position:"sticky",left:0,background:"#edf7e5",zIndex:4}}>SPOLU</td>
              <td/>
              {MONTHS.map(m=>(
                <td key={m.key} style={{padding:"12px 10px",textAlign:"right",fontWeight:700,color:GD,borderLeft:"1px solid #c6e8b4"}}>{N(mTotal(m.key))}</td>
              ))}
              <td style={{padding:"12px 14px",textAlign:"right",fontWeight:800,color:G,fontSize:14}}>{N(grand)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {adding&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.42)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:100}}>
          <div style={{background:"#fff",borderRadius:14,padding:32,width:400,boxShadow:"0 24px 64px rgba(0,0,0,0.18)"}}>
            <h3 style={{fontSize:18,fontWeight:700,marginBottom:20,color:GD}}>Pridať projekt</h3>
            <div style={{marginBottom:14}}>
              <label style={{display:"block",fontSize:13,fontWeight:500,marginBottom:6,color:"#374151"}}>Klient / Projekt</label>
              <input value={nC} onChange={e=>setNC(e.target.value)} placeholder="napr. LIDL" style={{width:"100%",padding:"10px 12px",border:"1px solid #e5e7eb",borderRadius:8,fontSize:14}}/>
            </div>
            <div style={{marginBottom:24}}>
              <label style={{display:"block",fontSize:13,fontWeight:500,marginBottom:6,color:"#374151"}}>Account manažér</label>
              <input value={nM} onChange={e=>setNM(e.target.value)} placeholder="napr. Lenka Chorvátová" style={{width:"100%",padding:"10px 12px",border:"1px solid #e5e7eb",borderRadius:8,fontSize:14}}/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>{setAdding(false);setNC("");setNM("");}} style={{flex:1,padding:"10px",border:"1px solid #e5e7eb",background:"#fff",borderRadius:8,cursor:"pointer",fontSize:14,fontFamily:"inherit"}}>Zrušiť</button>
              <button onClick={()=>{if(nC){addProject(nC,nM);setAdding(false);setNC("");setNM("");}}} style={{flex:1,padding:"10px",border:"none",background:G,color:"#fff",borderRadius:8,cursor:"pointer",fontSize:14,fontFamily:"inherit",fontWeight:600}}>Pridať</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Profitability ───────────────────────────────────────────────────────────
function Profitability({projects,budgets,setB}){
  const [editing,setEditing]=useState(null);

  const get=(pid)=>budgets[pid]||{bE:0,aE:0,bH:0,aH:0};

  const renderCell=(pid,field,val)=>{
    const isEd=editing?.pid===pid&&editing?.field===field;
    return(
      <span className="ec" onClick={()=>setEditing({pid,field})}
        style={{display:"block",textAlign:"right",padding:"4px 6px",borderRadius:4,cursor:"pointer",minWidth:72}}
      >
        {isEd?(
          <input autoFocus defaultValue={val}
            style={{width:78,textAlign:"right",border:"1px solid "+G,borderRadius:4,padding:"2px 5px",fontSize:12.5}}
            onBlur={e=>{setB(pid,field,e.target.value);setEditing(null);}}
            onKeyDown={e=>{if(e.key==="Enter"){setB(pid,field,e.target.value);setEditing(null);}if(e.key==="Escape")setEditing(null);}}
          />
        ):<span>{N(val)}</span>}
      </span>
    );
  };

  const tots=projects.reduce((acc,p)=>{
    const b=get(p.id);
    return{bE:acc.bE+b.bE,aE:acc.aE+b.aE,bH:acc.bH+b.bH,aH:acc.aH+b.aH};
  },{bE:0,aE:0,bH:0,aH:0});

  const badge=(pct,inv=false)=>{
    const good=inv?pct>100:pct<=100;
    return <span style={{padding:"2px 8px",borderRadius:20,fontSize:11.5,fontWeight:600,background:good?"#dcfce7":"#fee2e2",color:good?"#16a34a":"#dc2626"}}>{pct}%</span>;
  };

  return(
    <div style={{padding:36}}>
      <h1 style={{fontSize:26,fontWeight:700,color:GD,marginBottom:4}}>Ziskovosť projektov</h1>
      <p style={{color:"#6b7280",fontSize:13.5,marginBottom:24}}>Budget vs. Realita · klikni na bunku pre editáciu</p>

      <div style={{background:"#fff",borderRadius:12,boxShadow:"0 1px 4px rgba(0,0,0,0.04)",border:"1px solid #e5e7eb",overflowX:"auto"}}>
        <table style={{borderCollapse:"collapse",fontSize:12.5,width:"100%",minWidth:920}}>
          <thead>
            <tr style={{background:"#f9fafb"}}>
              <th rowSpan={2} style={{textAlign:"left",padding:"12px 16px",fontWeight:600,color:"#374151",borderBottom:"2px solid #e5e7eb",minWidth:170,verticalAlign:"middle"}}>Klient</th>
              <th rowSpan={2} style={{textAlign:"left",padding:"12px 14px",fontWeight:600,color:"#374151",borderBottom:"2px solid #e5e7eb",minWidth:145,verticalAlign:"middle"}}>Account</th>
              <th colSpan={4} style={{textAlign:"center",padding:"8px 12px",fontWeight:600,color:"#374151",borderBottom:"1px solid #e5e7eb",borderLeft:"2px solid #e5e7eb",background:"#f0f9eb",fontSize:12}}>€ Naša práca</th>
              <th colSpan={3} style={{textAlign:"center",padding:"8px 12px",fontWeight:600,color:"#374151",borderBottom:"1px solid #e5e7eb",borderLeft:"2px solid #e5e7eb",background:"#eff6ff",fontSize:12}}>Hodiny</th>
            </tr>
            <tr style={{background:"#f9fafb"}}>
              {[["Budget €","#f0f9eb",true],["Skutočnosť €","#f0f9eb",false],["Rozdiel €","#f0f9eb",false],["Čerpanie","#f0f9eb",false]].map(([h,bg,bl],i)=>(
                <th key={h} style={{textAlign:"right",padding:"7px 10px",fontWeight:500,color:"#6b7280",fontSize:11.5,borderBottom:"2px solid #e5e7eb",borderLeft:bl?"2px solid #e5e7eb":"none",background:bg}}>{h}</th>
              ))}
              {[["Budget","#eff6ff",true],["Skutočnosť","#eff6ff",false],["Rozdiel","#eff6ff",false]].map(([h,bg,bl])=>(
                <th key={h} style={{textAlign:"right",padding:"7px 10px",fontWeight:500,color:"#6b7280",fontSize:11.5,borderBottom:"2px solid #e5e7eb",borderLeft:bl?"2px solid #e5e7eb":"none",background:bg}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((p,pi)=>{
              const b=get(p.id);
              const dE=b.bE-b.aE;
              const pctE=b.bE>0?Math.round((b.aE/b.bE)*100):0;
              const dH=b.bH-b.aH;
              return(
                <tr key={p.id} style={{borderBottom:"1px solid #f3f4f6",background:pi%2===0?"#fff":"#fcfcfc"}}>
                  <td style={{padding:"9px 16px",fontWeight:500,color:"#374151"}}>{p.client}</td>
                  <td style={{padding:"9px 14px",color:"#9ca3af",fontSize:12}}>{p.mgr}</td>
                  <td style={{padding:"4px 5px",borderLeft:"2px solid #e5e7eb"}}>{renderCell(p.id,"bE",b.bE)}</td>
                  <td style={{padding:"4px 5px"}}>{renderCell(p.id,"aE",b.aE)}</td>
                  <td style={{padding:"9px 10px",textAlign:"right",fontWeight:600,color:dE>=0?"#16a34a":"#dc2626"}}>{dE>0?"+":""}{N(dE)}</td>
                  <td style={{padding:"9px 10px",textAlign:"right"}}>{badge(pctE)}</td>
                  <td style={{padding:"4px 5px",borderLeft:"2px solid #e5e7eb"}}>{renderCell(p.id,"bH",b.bH)}</td>
                  <td style={{padding:"4px 5px"}}>{renderCell(p.id,"aH",b.aH)}</td>
                  <td style={{padding:"9px 10px",textAlign:"right",fontWeight:600,color:dH>=0?"#16a34a":"#dc2626"}}>{dH>0?"+":""}{dH!==0?`${dH} h`:"—"}</td>
                </tr>
              );
            })}
            <tr style={{background:"#edf7e5",borderTop:"2px solid #c6e8b4"}}>
              <td style={{padding:"12px 16px",fontWeight:700,color:GD}} colSpan={2}>SPOLU</td>
              <td style={{padding:"12px 10px",textAlign:"right",fontWeight:700,color:GD,borderLeft:"2px solid #c6e8b4"}}>{N(tots.bE)}</td>
              <td style={{padding:"12px 10px",textAlign:"right",fontWeight:700,color:GD}}>{N(tots.aE)}</td>
              <td style={{padding:"12px 10px",textAlign:"right",fontWeight:700,color:tots.bE>=tots.aE?"#16a34a":"#dc2626"}}>{tots.bE>=tots.aE?"+":""}{N(tots.bE-tots.aE)}</td>
              <td style={{padding:"12px 10px",textAlign:"right"}}>{tots.bE>0&&badge(Math.round((tots.aE/tots.bE)*100))}</td>
              <td style={{padding:"12px 10px",textAlign:"right",fontWeight:700,color:GD,borderLeft:"2px solid #c6e8b4"}}>{tots.bH}</td>
              <td style={{padding:"12px 10px",textAlign:"right",fontWeight:700,color:GD}}>{tots.aH}</td>
              <td style={{padding:"12px 10px",textAlign:"right",fontWeight:700,color:tots.bH>=tots.aH?"#16a34a":"#dc2626"}}>{tots.bH>=tots.aH?"+":""}{tots.bH-tots.aH} h</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{fontSize:11.5,color:"#9ca3af",marginTop:10}}>* Hodnoty sú editovateľné — klikni na bunku Budget / Skutočnosť a zadaj číslo</p>
    </div>
  );
}
