import { useState } from "react";

const CURRICULUM = {
  "1st Year": {
    emoji:"🔬", color:"#00f5d4", bg:"rgba(0,245,212,0.08)",
    subjects:[
      {id:"anatomy",name:"Anatomy",icon:"🦴",color:"#00f5d4",
       topics:["Upper Limb","Lower Limb","Thorax","Abdomen","Head & Neck","Neuroanatomy","Histology","Embryology","Osteology","Surface Anatomy"]},
      {id:"physiology",name:"Physiology",icon:"❤️",color:"#f72585",
       topics:["General Physiology","Blood","Cardiovascular","Respiratory","GIT","Renal","Endocrine","Reproductive","Nervous System","Special Senses"]},
      {id:"biochemistry",name:"Biochemistry",icon:"⚗️",color:"#ffd60a",
       topics:["Amino Acids","Proteins","Enzymes","Carbohydrates","Lipids","Vitamins","Minerals","Nucleic Acids","Metabolism","Clinical Biochemistry"]},
    ]
  },
  "2nd Year": {
    emoji:"🧫", color:"#f72585", bg:"rgba(247,37,133,0.08)",
    subjects:[
      {id:"pathology",name:"Pathology",icon:"🔴",color:"#f72585",
       topics:["Cell Injury","Inflammation","Repair","Circulatory Disorders","Genetics","Neoplasia","Immunopathology","Systemic Pathology","Hematology","Histopathology"]},
      {id:"pharmacology",name:"Pharmacology",icon:"💊",color:"#a855f7",
       topics:["General Pharmacology","ANS","CNS Drugs","CVS Drugs","Autacoids","Chemotherapy","Endocrine Drugs","GIT Drugs","Renal Drugs","Toxicology"]},
      {id:"microbiology",name:"Microbiology",icon:"🦠",color:"#38bdf8",
       topics:["General Bacteriology","Systemic Bacteriology","Virology","Mycology","Parasitology","Immunology","Sterilization","Clinical Micro","Serology","Epidemiology"]},
    ]
  },
  "3rd Year": {
    emoji:"⚖️", color:"#ffd60a", bg:"rgba(255,214,10,0.08)",
    subjects:[
      {id:"psm",name:"Community Medicine",icon:"🏥",color:"#ffd60a",
       topics:["Concepts of Health","Epidemiology","Biostatistics","Communicable Diseases","NCDs","Nutrition","MCH","Occupational Health","Environmental Health","Health Admin"]},
      {id:"forensic",name:"Forensic Medicine",icon:"⚖️",color:"#fb923c",
       topics:["Medical Jurisprudence","Thanatology","Traumatology","Sexual Offences","Toxicology","Identification","Medico-legal","Clinical Forensics","Ballistics","Forensic Psychiatry"]},
    ]
  },
  "Final Year": {
    emoji:"🏆", color:"#e879f9", bg:"rgba(232,121,249,0.08)",
    subjects:[
      {id:"obsgyne",name:"Obs & Gynae",icon:"🤱",color:"#f472b6",topics:["Normal Obstetrics","Abnormal Labor","APH","Hypertension","PROM","Postpartum","Gynecology","Infertility","Onco-Gynae","Family Planning"]},
      {id:"peds",name:"Pediatrics",icon:"👶",color:"#34d399",topics:["Neonatology","Growth & Dev","Nutrition","Infectious","Respiratory","CVS","Hematology","Neurology","Endocrine","Vaccines"]},
      {id:"surgery",name:"Surgery",icon:"🔪",color:"#fbbf24",topics:["Wounds & Healing","Shock","Fluid Balance","Head & Neck","Breast","GIT","HPB","Vascular","Urology","Laparoscopy"]},
      {id:"medicine",name:"Medicine",icon:"💉",color:"#60a5fa",topics:["CVS","Respiratory","GIT","Renal","Neurology","Hematology","Endocrine","Infectious","Rheumatology","Emergency"]},
      {id:"ortho",name:"Orthopaedics",icon:"🦴",color:"#fb923c",topics:["Fractures","Dislocations","Joint Diseases","Infections","Tumors","Congenital","Spine","Upper Limb","Lower Limb","Rehab"]},
      {id:"derma",name:"Dermatology",icon:"🧴",color:"#f472b6",topics:["Basics","Infections","STDs","Eczema","Psoriasis","Urticaria","Autoimmune","Tumors","Hair & Nails","Procedures"]},
      {id:"psych",name:"Psychiatry",icon:"🧠",color:"#a78bfa",topics:["Mental Status Exam","Schizophrenia","Mood Disorders","Anxiety","Personality","Substance Use","Child Psych","Forensic","Therapy","Emergency Psych"]},
      {id:"ent",name:"ENT",icon:"👂",color:"#2dd4bf",topics:["Ear Anatomy","Otitis Media","Hearing Loss","Nose & Sinuses","Throat","Larynx","H&N Surgery","Vertigo","Audiometry","ENT Emergencies"]},
      {id:"ophthal",name:"Ophthalmology",icon:"👁️",color:"#facc15",topics:["Anatomy","Refractive Errors","Cornea","Glaucoma","Cataract","Retina","Uvea","Orbit","Squint","Neuro-Ophthalmology"]},
      {id:"radio",name:"Radiology",icon:"☢️",color:"#38bdf8",topics:["X-Ray Physics","CT Basics","MRI Basics","USG","Nuclear Medicine","Interventional","Chest X-Ray","Abdominal Radiology","Neuroradiology","Contrast Media"]},
      {id:"anaes",name:"Anaesthesiology",icon:"😴",color:"#e879f9",topics:["Pre-op Assessment","Inhalational Agents","IV Agents","Muscle Relaxants","Regional Anaesthesia","Airway Management","Monitoring","ICU Basics","Pain Management","Complications"]},
    ]
  }
};

const YEARS = Object.keys(CURRICULUM);
const GRADE_COLORS = {"A+":"#00f5d4","A":"#34d399","B":"#fbbf24","C":"#fb923c","D":"#f472b6","F":"#ef4444"};
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2);
const pct = (d,t) => t ? Math.round((d/t)*100) : 0;

export default function App() {
  const [tab, setTab] = useState("home");
  const [activeYear, setActiveYear] = useState("1st Year");
  const [activeSub, setActiveSub] = useState(null);
  const [progress, setProgress] = useState(() => {
    const p={};
    Object.values(CURRICULUM).forEach(d=>d.subjects.forEach(s=>{p[s.id]={done:{}};}));
    return p;
  });
  const [sessions, setSessions] = useState([]);
  const [scores, setScores] = useState([]);
  const [modal, setModal] = useState(null); // "log"|"score"|null
  const [toast, setToast] = useState(null);

  const flash = (msg) => { setToast(msg); setTimeout(()=>setToast(null),2000); };
  const toggleTopic = (sid, topic) => setProgress(p => {
    const done = {...p[sid].done};
    done[topic] ? delete done[topic] : (done[topic]=true);
    return {...p,[sid]:{done}};
  });
  const addSession = (s) => { setSessions(p=>[{...s,id:uid(),date:new Date().toISOString()},...p]); flash("📚 Session logged!"); setModal(null); };
  const addScore = (s) => { setScores(p=>[{...s,id:uid(),date:new Date().toISOString()},...p]); flash("🏆 Score saved!"); setModal(null); };

  const allSubs = Object.values(CURRICULUM).flatMap(d=>d.subjects);
  const totalTopics = allSubs.reduce((a,s)=>a+s.topics.length,0);
  const doneTopics = allSubs.reduce((a,s)=>a+Object.keys(progress[s.id]?.done||{}).length,0);
  const totalHours = sessions.reduce((a,s)=>a+Number(s.hours),0);

  return (
    <div style={S.app}>
      <style>{CSS}</style>

      {/* ── HEADER ── */}
      <div style={S.header}>
        <div style={S.headerInner}>
          <div>
            <div style={S.brand}>Meddies<span style={S.brandFor}> for </span><span style={S.brandBad}>Baddies</span></div>
            <div style={S.brandSub}>MBBS Academic Tracker · Smart Medicos Only 🩺</div>
          </div>
          <div style={S.headerStats}>
            <div style={S.hStat}><span style={{...S.hVal,color:"#00f5d4"}}>{pct(doneTopics,totalTopics)}%</span><span style={S.hLbl}>done</span></div>
            <div style={S.hStat}><span style={{...S.hVal,color:"#ffd60a"}}>{totalHours}h</span><span style={S.hLbl}>studied</span></div>
          </div>
        </div>
        {/* Year switcher */}
        <div style={S.yearRow}>
          {YEARS.map(yr=>{
            const d=CURRICULUM[yr];
            const isActive = activeYear===yr;
            return (
              <button key={yr} style={{...S.yrBtn, ...(isActive?{background:d.color,color:"#0a0a0f",borderColor:d.color}:{})}}
                onClick={()=>{setActiveYear(yr);setActiveSub(null);setTab("subjects");}}>
                {d.emoji} {yr}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div style={S.content}>
        {tab==="home" && <HomeTab progress={progress} sessions={sessions} scores={scores} doneTopics={doneTopics} totalTopics={totalTopics} totalHours={totalHours} />}
        {tab==="subjects" && !activeSub && <SubjectsTab year={activeYear} data={CURRICULUM[activeYear]} progress={progress} onSelect={setActiveSub} />}
        {tab==="subjects" && activeSub && (
          <SubjectDetail subject={activeSub} prog={progress[activeSub.id]||{done:{}}}
            sessions={sessions.filter(s=>s.subjectId===activeSub.id)}
            scores={scores.filter(s=>s.subjectId===activeSub.id)}
            onToggle={t=>toggleTopic(activeSub.id,t)}
            onBack={()=>setActiveSub(null)}
            onLog={()=>setModal("log")} onScore={()=>setModal("score")} />
        )}
        {tab==="logbook" && <LogbookTab sessions={sessions} scores={scores} />}
      </div>

      {/* ── BOTTOM NAV ── */}
      <div style={S.nav}>
        {[{id:"home",icon:"🏠",label:"Home"},{id:"subjects",icon:"📚",label:"Subjects"},{id:"logbook",icon:"📓",label:"Logbook"}].map(t=>(
          <button key={t.id} style={{...S.navBtn,...(tab===t.id?S.navActive:{})}} onClick={()=>{setTab(t.id);if(t.id!=="subjects")setActiveSub(null);}}>
            <span style={{fontSize:20}}>{t.icon}</span><span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* ── FAB ── */}
      {tab!=="home" && <button style={S.fab} onClick={()=>setModal("log")}>📝</button>}

      {/* ── MODALS ── */}
      {modal==="log"   && <LogModal curriculum={CURRICULUM} defaultSub={activeSub} onSave={addSession} onClose={()=>setModal(null)}/>}
      {modal==="score" && activeSub && <ScoreModal subject={activeSub} onSave={addScore} onClose={()=>setModal(null)}/>}

      {/* ── TOAST ── */}
      {toast && <div style={S.toast}>{toast}</div>}
    </div>
  );
}

// ── HOME TAB ──────────────────────────────────────────────────────────────────
function HomeTab({progress,sessions,scores,doneTopics,totalTopics,totalHours}) {
  const yearStats = Object.entries(CURRICULUM).map(([yr,d])=>{
    const tot=d.subjects.reduce((a,s)=>a+s.topics.length,0);
    const don=d.subjects.reduce((a,s)=>a+Object.keys(progress[s.id]?.done||{}).length,0);
    return {yr,tot,don,color:d.color,emoji:d.emoji};
  });
  const avgSc = scores.length ? Math.round(scores.reduce((a,s)=>a+Math.round((s.marks/s.maxMarks)*100),0)/scores.length) : 0;

  return (
    <div>
      {/* 4 big stats */}
      <div style={S.stat4}>
        {[
          {l:"Topics Done",v:doneTopics,s:`of ${totalTopics}`,c:"#00f5d4"},
          {l:"Hours Logged",v:totalHours+"h",s:`${sessions.length} sessions`,c:"#f72585"},
          {l:"Scores Saved",v:scores.length,s:"all subjects",c:"#ffd60a"},
          {l:"Avg Score",v:avgSc+"%",s:"performance",c:"#a855f7"},
        ].map((x,i)=>(
          <div key={i} className="fadeUp" style={{...S.scard,animationDelay:`${i*0.07}s`}}>
            <div style={S.scLbl}>{x.l}</div>
            <div style={{...S.scVal,color:x.c}}>{x.v}</div>
            <div style={S.scSub}>{x.s}</div>
          </div>
        ))}
      </div>

      <div style={S.secLabel}>Year Progress</div>
      {yearStats.map(({yr,tot,don,color,emoji},i)=>(
        <div key={yr} className="fadeUp" style={{...S.ycard,animationDelay:`${i*0.08}s`}}>
          <div style={S.ycardRow}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:22}}>{emoji}</span>
              <div>
                <div style={{fontWeight:800,fontSize:14}}>{yr}</div>
                <div style={{fontSize:12,color:"rgba(240,238,255,.45)"}}>{don}/{tot} topics</div>
              </div>
            </div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:22,fontWeight:700,color}}>{pct(don,tot)}%</div>
          </div>
          <div style={S.pbarTrack}><div style={{...S.pbarFill,width:`${pct(don,tot)}%`,background:color}}/></div>
        </div>
      ))}

      {sessions.length>0 && <>
        <div style={{...S.secLabel,marginTop:8}}>Recent Sessions</div>
        {sessions.slice(0,3).map(s=>(
          <div key={s.id} className="fadeUp" style={S.lcard}>
            <span style={{fontSize:22,flexShrink:0}}>📚</span>
            <div style={{flex:1,minWidth:0}}>
              <div style={S.lcName}>{s.subjectName}</div>
              <div style={S.lcMeta}>{s.topic||"General"} · {new Date(s.date).toLocaleDateString("en-IN",{month:"short",day:"numeric"})}</div>
            </div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:18,fontWeight:700,color:"#00f5d4"}}>{s.hours}h</div>
          </div>
        ))}
      </>}
    </div>
  );
}

// ── SUBJECTS TAB ──────────────────────────────────────────────────────────────
function SubjectsTab({year,data,progress,onSelect}) {
  const isFinal = year==="Final Year";
  const pctFor = sub => pct(Object.keys(progress[sub.id]?.done||{}).length, sub.topics.length);

  return (
    <div>
      {/* Hero */}
      <div className="fadeUp" style={{...S.yhero,background:data.bg,border:`1px solid ${data.color}30`}}>
        <span style={{fontSize:36}}>{data.emoji}</span>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,color:data.color,letterSpacing:1,marginTop:4}}>{year}</div>
        <div style={{fontSize:13,color:"rgba(240,238,255,.5)",marginTop:2}}>
          {data.subjects.length} subjects · {data.subjects.reduce((a,s)=>a+s.topics.length,0)} topics
        </div>
        <div style={{...S.pbarTrack,marginTop:12}}>
          <div style={{...S.pbarFill,background:data.color,width:`${pct(
            data.subjects.reduce((a,s)=>a+Object.keys(progress[s.id]?.done||{}).length,0),
            data.subjects.reduce((a,s)=>a+s.topics.length,0)
          )}%`}}/>
        </div>
      </div>

      {isFinal ? (
        <div style={S.sgrid}>
          {data.subjects.map((sub,i)=>{
            const p=pctFor(sub);
            return (
              <div key={sub.id} className="fadeUp sgcard" style={{...S.sgCard,animationDelay:`${i*0.05}s`,"--sc":sub.color}} onClick={()=>onSelect(sub)}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <span style={{fontSize:22}}>{sub.icon}</span>
                  <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,fontWeight:700,color:sub.color}}>{p}%</span>
                </div>
                <div style={{fontSize:12,fontWeight:800,lineHeight:1.25,marginTop:8}}>{sub.name}</div>
                <div style={{...S.pbarTrack,marginTop:8}}><div style={{...S.pbarFill,width:`${p}%`,background:sub.color}}/></div>
              </div>
            );
          })}
        </div>
      ) : (
        data.subjects.map((sub,i)=>{
          const p=pctFor(sub), done=Object.keys(progress[sub.id]?.done||{}).length;
          return (
            <div key={sub.id} className="fadeUp subcard" style={{...S.subCard,animationDelay:`${i*0.08}s`,"--sc":sub.color}} onClick={()=>onSelect(sub)}>
              <div style={{...S.subIcon,background:`${sub.color}18`}}>{sub.icon}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:800,fontSize:15}}>{sub.name}</div>
                <div style={{fontSize:12,color:"rgba(240,238,255,.45)",marginTop:2}}>{done}/{sub.topics.length} topics · {p}% done</div>
                <div style={{...S.pbarTrack,marginTop:8}}><div style={{...S.pbarFill,width:`${p}%`,background:sub.color}}/></div>
              </div>
              <span style={{color:"rgba(240,238,255,.3)",fontSize:20}}>›</span>
            </div>
          );
        })
      )}
    </div>
  );
}

// ── SUBJECT DETAIL ────────────────────────────────────────────────────────────
function SubjectDetail({subject,prog,sessions,scores,onToggle,onBack,onLog,onScore}) {
  const [dtab,setDtab]=useState("topics");
  const done=Object.keys(prog.done||{}).length, total=subject.topics.length, p=pct(done,total);

  return (
    <div>
      <button style={S.backBtn} onClick={onBack}>← Back to Subjects</button>
      <div className="fadeUp" style={{...S.dhero,background:`linear-gradient(135deg,${subject.color}18,${subject.color}06)`,border:`1px solid ${subject.color}30`}}>
        <div style={{fontSize:38,marginBottom:4}}>{subject.icon}</div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:34,color:subject.color,letterSpacing:1}}>{subject.name}</div>
        <div style={{fontSize:13,color:"rgba(240,238,255,.5)",marginTop:2}}>{done}/{total} topics completed</div>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:54,fontWeight:700,color:subject.color,lineHeight:1,marginTop:8}}>{p}%</div>
        <div style={{...S.pbarTrack,marginTop:10}}><div style={{...S.pbarFill,width:`${p}%`,background:subject.color}}/></div>
        <div style={{display:"flex",gap:10,marginTop:14}}>
          <button style={{...S.actBtn,borderColor:`${subject.color}50`,background:`${subject.color}18`,color:subject.color}} onClick={onLog}>+ Log Study</button>
          <button style={{...S.actBtn,borderColor:"rgba(255,255,255,.12)",background:"rgba(255,255,255,.06)",color:"rgba(240,238,255,.8)"}} onClick={onScore}>+ Add Score</button>
        </div>
      </div>

      {/* Sub-tabs */}
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {[["topics",`Topics (${done}/${total})`],["sessions",`Sessions (${sessions.length})`],["scores",`Scores (${scores.length})`]].map(([id,lbl])=>(
          <button key={id} style={{...S.dtabBtn,...(dtab===id?{borderColor:subject.color,background:`${subject.color}18`,color:subject.color}:{})}} onClick={()=>setDtab(id)}>{lbl}</button>
        ))}
      </div>

      {dtab==="topics" && subject.topics.map((t,i)=>{
        const isDone=!!(prog.done||{})[t];
        return (
          <div key={t} className={`fadeUp topicrow${isDone?" tdone":""}`} style={{...S.topicRow,...(isDone?{borderColor:`${subject.color}60`,opacity:.65}:{}),animationDelay:`${i*0.04}s`,"--tc":subject.color}} onClick={()=>onToggle(t)}>
            <div style={{...S.tcheck,...(isDone?{background:subject.color,border:"none",color:"#000"}:{})}}>{isDone?"✓":""}</div>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:"rgba(240,238,255,.3)",flexShrink:0}}>{String(i+1).padStart(2,"0")}</span>
            <span style={{fontSize:14,fontWeight:600,flex:1,...(isDone?{textDecoration:"line-through"}:{})}}>{t}</span>
          </div>
        );
      })}

      {dtab==="sessions" && (sessions.length===0
        ?<Empty icon="📚" msg="No sessions yet. Hit + Log Study to track your grind."/>
        :sessions.map(s=>(
          <div key={s.id} className="fadeUp" style={S.lcard}>
            <span style={{fontSize:22,flexShrink:0}}>⏱️</span>
            <div style={{flex:1,minWidth:0}}>
              <div style={S.lcName}>{s.topic||"General Study"}</div>
              <div style={S.lcMeta}>{new Date(s.date).toLocaleDateString("en-IN",{weekday:"short",month:"short",day:"numeric"})}{s.notes?` · ${s.notes}`:""}</div>
            </div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:18,fontWeight:700,color:subject.color}}>{s.hours}h</div>
          </div>
        ))
      )}

      {dtab==="scores" && (scores.length===0
        ?<Empty icon="🏆" msg="No scores yet. Add exam results to track your performance."/>
        :scores.map(s=>{
          const g=s.grade||"B",gc=GRADE_COLORS[g]||"#fff";
          return (
            <div key={s.id} className="fadeUp" style={S.lcard}>
              <div style={{width:38,height:38,borderRadius:10,background:`${gc}20`,color:gc,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:20,flexShrink:0}}>{g}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={S.lcName}>{s.examName}</div>
                <div style={S.lcMeta}>{new Date(s.date).toLocaleDateString("en-IN",{month:"short",day:"numeric"})} · Out of {s.maxMarks}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:18,fontWeight:700,color:gc}}>{s.marks}/{s.maxMarks}</div>
                <div style={{fontSize:11,color:"rgba(240,238,255,.4)"}}>{Math.round((s.marks/s.maxMarks)*100)}%</div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

// ── LOGBOOK ───────────────────────────────────────────────────────────────────
function LogbookTab({sessions,scores}) {
  const [view,setView]=useState("sessions");
  const allSubs=Object.values(CURRICULUM).flatMap(d=>d.subjects);
  const totalH=sessions.reduce((a,s)=>a+Number(s.hours),0);
  const avgSc=scores.length?Math.round(scores.reduce((a,s)=>a+Math.round((s.marks/s.maxMarks)*100),0)/scores.length):0;

  return (
    <div>
      <div style={{display:"flex",gap:12,marginBottom:16}}>
        {[{l:"Total Hours",v:totalH+"h",c:"#00f5d4"},{l:"Sessions",v:sessions.length,c:"#ffd60a"},{l:"Avg Score",v:avgSc+"%",c:"#f72585"}].map((x,i)=>(
          <div key={i} className="fadeUp" style={{...S.miniStat,animationDelay:`${i*0.06}s`}}>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:22,fontWeight:700,color:x.c}}>{x.v}</div>
            <div style={{fontSize:10,color:"rgba(240,238,255,.4)",letterSpacing:1,textTransform:"uppercase",marginTop:2}}>{x.l}</div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        {[["sessions","📚 Study Log"],["scores","🏆 Scores"]].map(([id,lbl])=>(
          <button key={id} style={{...S.dtabBtn,...(view===id?{borderColor:"#00f5d4",background:"rgba(0,245,212,.1)",color:"#00f5d4"}:{})}} onClick={()=>setView(id)}>
            {lbl} ({id==="sessions"?sessions.length:scores.length})
          </button>
        ))}
      </div>

      {view==="sessions" && (sessions.length===0
        ?<Empty icon="📖" msg={"No study sessions yet.\nTap 📝 to log your first session."}/>
        :sessions.map(s=>{
          const sub=allSubs.find(x=>x.id===s.subjectId);
          return (
            <div key={s.id} className="fadeUp" style={S.lcard}>
              <span style={{fontSize:22,flexShrink:0}}>{sub?.icon||"📚"}</span>
              <div style={{flex:1,minWidth:0}}>
                <div style={S.lcName}>{s.subjectName}</div>
                <div style={S.lcMeta}>{s.topic||"General"} · {new Date(s.date).toLocaleDateString("en-IN",{weekday:"short",month:"short",day:"numeric"})}</div>
                {s.notes&&<div style={{fontSize:11,color:"rgba(240,238,255,.35)",marginTop:2,fontStyle:"italic"}}>"{s.notes}"</div>}
              </div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:18,fontWeight:700,color:"#00f5d4"}}>{s.hours}h</div>
            </div>
          );
        })
      )}

      {view==="scores" && (scores.length===0
        ?<Empty icon="🎯" msg={"No scores recorded yet.\nOpen any subject to add exam results."}/>
        :scores.map(s=>{
          const sub=allSubs.find(x=>x.id===s.subjectId);
          const g=s.grade||"B",gc=GRADE_COLORS[g]||"#fff";
          return (
            <div key={s.id} className="fadeUp" style={S.lcard}>
              <div style={{width:38,height:38,borderRadius:10,background:`${gc}20`,color:gc,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Bebas Neue',sans-serif",fontSize:20,flexShrink:0}}>{g}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={S.lcName}>{s.examName}</div>
                <div style={S.lcMeta}>{sub?.name} · {new Date(s.date).toLocaleDateString("en-IN",{month:"short",day:"numeric",year:"numeric"})}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:18,fontWeight:700,color:gc}}>{s.marks}/{s.maxMarks}</div>
                <div style={{fontSize:11,color:"rgba(240,238,255,.4)"}}>{Math.round((s.marks/s.maxMarks)*100)}%</div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

// ── LOG SESSION MODAL ─────────────────────────────────────────────────────────
function LogModal({curriculum,defaultSub,onSave,onClose}) {
  const allSubs=Object.entries(curriculum).flatMap(([yr,d])=>d.subjects.map(s=>({...s,yr})));
  const [subId,setSubId]=useState(defaultSub?.id||allSubs[0]?.id);
  const [topic,setTopic]=useState("");
  const [hours,setHours]=useState("1");
  const [notes,setNotes]=useState("");
  const sel=allSubs.find(s=>s.id===subId);

  return (
    <div style={S.overlay} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={S.modal}>
        <div style={S.modalTitle}>📚 Log Study Session</div>
        <Fg label="Subject">
          <select style={S.fi} value={subId} onChange={e=>setSubId(e.target.value)}>
            {Object.entries(curriculum).map(([yr,d])=>(
              <optgroup key={yr} label={yr}>{d.subjects.map(s=><option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}</optgroup>
            ))}
          </select>
        </Fg>
        <Fg label="Topic / Chapter">
          <select style={S.fi} value={topic} onChange={e=>setTopic(e.target.value)}>
            <option value="">— General Study —</option>
            {sel?.topics.map(t=><option key={t} value={t}>{t}</option>)}
          </select>
        </Fg>
        <Fg label="Hours Studied">
          <input style={S.fi} type="number" min="0.5" max="16" step="0.5" value={hours} onChange={e=>setHours(e.target.value)} placeholder="e.g. 2.5"/>
        </Fg>
        <Fg label="Notes (optional)">
          <textarea style={{...S.fi,resize:"vertical",minHeight:68}} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Key takeaways, what you covered..."/>
        </Fg>
        <button style={S.submitBtn} onClick={()=>{if(!subId||!hours)return;onSave({subjectId:subId,subjectName:sel?.name,topic,hours:Number(hours),notes});}}>Save Session</button>
      </div>
    </div>
  );
}

// ── SCORE MODAL ───────────────────────────────────────────────────────────────
function ScoreModal({subject,onSave,onClose}) {
  const [exam,setExam]=useState(""), [marks,setMarks]=useState(""), [maxM,setMaxM]=useState("100"), [grade,setGrade]=useState("B");
  return (
    <div style={S.overlay} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={S.modal}>
        <div style={S.modalTitle}>🏆 Add Score — {subject?.name}</div>
        <Fg label="Exam / Test Name">
          <input style={S.fi} value={exam} onChange={e=>setExam(e.target.value)} placeholder="e.g. Unit Test 1, Viva, Internals"/>
        </Fg>
        <div style={{display:"flex",gap:10}}>
          <Fg label="Marks Obtained" style={{flex:1}}>
            <input style={S.fi} type="number" value={marks} onChange={e=>setMarks(e.target.value)} placeholder="78"/>
          </Fg>
          <Fg label="Out Of" style={{flex:1}}>
            <input style={S.fi} type="number" value={maxM} onChange={e=>setMaxM(e.target.value)} placeholder="100"/>
          </Fg>
        </div>
        <Fg label="Grade">
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {Object.entries(GRADE_COLORS).map(([g,c])=>(
              <button key={g} onClick={()=>setGrade(g)} style={{padding:"8px 14px",borderRadius:10,border:"2px solid",borderColor:grade===g?c:"rgba(255,255,255,.1)",background:grade===g?`${c}20`:"#18181f",color:grade===g?c:"rgba(240,238,255,.4)",fontFamily:"'Bebas Neue',sans-serif",fontSize:20,cursor:"pointer",transition:"all .15s"}}>
                {g}
              </button>
            ))}
          </div>
        </Fg>
        <button style={S.submitBtn} onClick={()=>{if(!exam||!marks)return;onSave({subjectId:subject.id,subjectName:subject.name,examName:exam,marks:Number(marks),maxMarks:Number(maxM),grade});}}>Save Score</button>
      </div>
    </div>
  );
}

function Fg({label,children,style}) {
  return <div style={{marginBottom:14,...style}}><label style={{fontSize:10,color:"rgba(240,238,255,.4)",letterSpacing:1.5,textTransform:"uppercase",fontWeight:700,marginBottom:6,display:"block"}}>{label}</label>{children}</div>;
}
function Empty({icon,msg}) {
  return <div style={{textAlign:"center",padding:"44px 16px",color:"rgba(240,238,255,.4)"}}>
    <div style={{fontSize:44,marginBottom:10}}>{icon}</div>
    <p style={{fontSize:14,lineHeight:1.8,whiteSpace:"pre-line"}}>{msg}</p>
  </div>;
}

// ── STYLES ────────────────────────────────────────────────────────────────────
const mu = "rgba(240,238,255,.45)";
const bd = "rgba(255,255,255,.09)";
const bg3 = "#18181f";

const S = {
  app:{background:"#0a0a0f",fontFamily:"'Syne',sans-serif",color:"#f0eeff",maxWidth:440,margin:"0 auto",minHeight:"100vh",display:"flex",flexDirection:"column",position:"relative"},
  header:{padding:"20px 18px 0",background:"#0a0a0f",position:"sticky",top:0,zIndex:40,borderBottom:`1px solid ${bd}`},
  headerInner:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12},
  brand:{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,letterSpacing:1,lineHeight:1},
  brandFor:{color:"rgba(240,238,255,.5)"},
  brandBad:{background:"linear-gradient(90deg,#00f5d4,#e879f9)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},
  brandSub:{fontSize:10,color:mu,letterSpacing:1.2,textTransform:"uppercase",marginTop:2},
  headerStats:{display:"flex",gap:14,flexShrink:0},
  hStat:{textAlign:"right"},
  hVal:{fontFamily:"'JetBrains Mono',monospace",fontSize:20,fontWeight:700,display:"block"},
  hLbl:{fontSize:9,color:mu,letterSpacing:1,textTransform:"uppercase"},
  yearRow:{display:"flex",gap:7,padding:"12px 0 0",overflowX:"auto",scrollbarWidth:"none"},
  yrBtn:{flexShrink:0,padding:"6px 12px",borderRadius:99,border:"1.5px solid rgba(255,255,255,.1)",background:bg3,fontFamily:"'Syne',sans-serif",fontSize:12,fontWeight:700,color:mu,cursor:"pointer",transition:"all .2s",whiteSpace:"nowrap"},
  content:{flex:1,padding:"16px 18px 84px",overflowY:"auto"},
  nav:{display:"flex",background:"#0d0d14",borderTop:`1px solid ${bd}`,position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:440,zIndex:50},
  navBtn:{flex:1,padding:"11px 0",border:"none",background:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,fontFamily:"'Syne',sans-serif",fontSize:10,fontWeight:700,color:mu,letterSpacing:.5,textTransform:"uppercase",transition:"color .15s"},
  navActive:{color:"#00f5d4"},
  fab:{position:"fixed",bottom:68,right:16,zIndex:40,width:50,height:50,borderRadius:16,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,background:"linear-gradient(135deg,#00f5d4,#a855f7)",boxShadow:"0 6px 20px rgba(0,245,212,.35)",transition:"transform .2s"},
  toast:{position:"fixed",bottom:86,left:"50%",transform:"translateX(-50%)",background:bg3,border:`1px solid ${bd}`,color:"#f0eeff",padding:"10px 20px",borderRadius:99,fontSize:14,fontWeight:700,zIndex:300,whiteSpace:"nowrap",boxShadow:"0 8px 24px rgba(0,0,0,.6)"},
  stat4:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18},
  scard:{background:bg3,border:`1px solid ${bd}`,borderRadius:18,padding:16},
  scLbl:{fontSize:10,color:mu,letterSpacing:1,textTransform:"uppercase",marginBottom:4},
  scVal:{fontFamily:"'Bebas Neue',sans-serif",fontSize:36,lineHeight:1},
  scSub:{fontSize:11,color:mu,marginTop:2},
  secLabel:{fontFamily:"'Bebas Neue',sans-serif",fontSize:12,letterSpacing:3,color:mu,marginBottom:10,textTransform:"uppercase"},
  ycard:{background:bg3,border:`1px solid ${bd}`,borderRadius:18,padding:16,marginBottom:10},
  ycardRow:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},
  pbarTrack:{height:5,background:"rgba(255,255,255,.07)",borderRadius:99,overflow:"hidden"},
  pbarFill:{height:"100%",borderRadius:99,transition:"width .6s cubic-bezier(.34,1.56,.64,1)"},
  lcard:{background:bg3,border:`1px solid ${bd}`,borderRadius:14,padding:13,marginBottom:8,display:"flex",alignItems:"center",gap:12},
  lcName:{fontWeight:700,fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},
  lcMeta:{fontSize:12,color:mu,marginTop:2},
  yhero:{borderRadius:20,padding:20,marginBottom:16},
  sgrid:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10},
  sgCard:{background:bg3,border:`1px solid ${bd}`,borderRadius:16,padding:14,cursor:"pointer",transition:"all .15s"},
  subCard:{background:bg3,border:`1px solid ${bd}`,borderRadius:16,padding:14,marginBottom:10,cursor:"pointer",display:"flex",alignItems:"center",gap:14,transition:"all .15s"},
  subIcon:{width:48,height:48,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0},
  backBtn:{display:"inline-flex",alignItems:"center",gap:6,background:bg3,border:`1px solid ${bd}`,borderRadius:99,padding:"7px 14px",marginBottom:14,cursor:"pointer",fontSize:13,fontWeight:700,color:mu,fontFamily:"'Syne',sans-serif"},
  dhero:{borderRadius:20,padding:20,marginBottom:16},
  actBtn:{flex:1,padding:"10px",borderRadius:12,border:"1px solid",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,cursor:"pointer",transition:"all .15s"},
  dtabBtn:{flex:1,padding:9,borderRadius:10,border:`1.5px solid ${bd}`,background:bg3,color:mu,fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,cursor:"pointer",transition:"all .15s"},
  topicRow:{display:"flex",alignItems:"center",gap:10,padding:"11px 13px",background:bg3,border:`1px solid ${bd}`,borderRadius:12,marginBottom:7,cursor:"pointer",transition:"all .15s"},
  tcheck:{width:24,height:24,borderRadius:8,border:`2px solid ${bd}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:12,transition:"all .2s"},
  miniStat:{flex:1,background:bg3,border:`1px solid ${bd}`,borderRadius:16,padding:14,textAlign:"center"},
  overlay:{position:"fixed",inset:0,background:"rgba(0,0,0,.8)",backdropFilter:"blur(4px)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:200},
  modal:{background:"#111118",borderRadius:"28px 28px 0 0",width:"100%",maxWidth:440,padding:"24px 20px 44px",maxHeight:"88vh",overflowY:"auto",border:`1px solid ${bd}`,borderBottom:"none"},
  modalTitle:{fontFamily:"'Bebas Neue',sans-serif",fontSize:26,letterSpacing:1,marginBottom:18},
  fi:{width:"100%",padding:"11px 14px",borderRadius:12,border:`1.5px solid ${bd}`,background:bg3,color:"#f0eeff",fontFamily:"'Syne',sans-serif",fontSize:14,outline:"none"},
  submitBtn:{width:"100%",padding:16,borderRadius:14,border:"none",cursor:"pointer",fontFamily:"'Bebas Neue',sans-serif",fontSize:20,letterSpacing:1,background:"linear-gradient(135deg,#00f5d4,#a855f7)",color:"#000",marginTop:6},
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap');
  * { box-sizing: border-box; }
  body { margin: 0; }
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,.08); border-radius: 99px; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
  .fadeUp { animation: fadeUp 0.35s ease both; }
  .sgcard:hover { border-color: var(--sc) !important; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,.4); }
  .subcard:hover { border-color: var(--sc) !important; transform: translateY(-2px); }
  .topicrow:hover { background: #111118 !important; }
  select option, select optgroup { background: #18181f; color: #f0eeff; }
`;