/* ===== Mestria — shared data + helpers ===== */
const COURSES=[
  {id:"jus-enk-as",cat:"jus",dep:"Jus & selskap",lvl:"Mester",t:"Selskapsrett: ENK vs AS",d:"Velg riktig selskapsform fra dag én — ansvar, skatt og struktur, av en skattejurist.",i:"Martin Teigstad Moe",r:5.0,rc:842,p:2490,pop:99,tag:"Bestselger"},
  {id:"jus-arbeidsrett",cat:"jus",dep:"Jus & selskap",lvl:"Viderekommen",t:"Arbeidsrett for ledere",d:"Ansettelse, oppsigelse og konflikthåndtering uten dyre tabber.",i:"Silje Brekke",r:4.8,rc:398,p:2890,pop:84},
  {id:"jus-skatt",cat:"jus",dep:"Jus & selskap",lvl:"Mester",t:"Skatt & MVA for små selskaper",d:"Praktisk skatte- og avgiftshåndtering for AS og enkeltpersonforetak.",i:"Martin Teigstad Moe",r:4.9,rc:511,p:3200,pop:91},
  {id:"oko-regnskap",cat:"okonomi",dep:"Økonomi",lvl:"Grunn",t:"Regnskap fra A til Å",d:"Før ditt eget regnskap med trygghet — bilag, MVA og årsoppgjør.",i:"Anne Lie",r:4.7,rc:1203,p:1990,pop:95,tag:"Bestselger"},
  {id:"oko-verdi",cat:"okonomi",dep:"Økonomi",lvl:"Mester",t:"Verdivurdering & kapitalallokering",d:"Tenk som en langsiktig eier — owner earnings, moats og allokering.",i:"Martin Teigstad Moe",r:5.0,rc:267,p:4200,pop:79},
  {id:"oko-privat",cat:"okonomi",dep:"Økonomi",lvl:"Grunn",t:"Personlig økonomi & sparing",d:"Budsjett, gjeld, fond og pensjon — kontroll på egne penger.",i:"Per Aamodt",r:4.7,rc:980,p:990,pop:82},
  {id:"tek-ai",cat:"teknologi",dep:"Teknologi & AI",lvl:"Viderekommen",t:"Bygg AI-apper fra idé til lansering",d:"Lag og publiser AI-drevne web-apper — uten et team i ryggen.",i:"Martin Teigstad Moe",r:4.9,rc:356,p:3900,pop:93,tag:"Nytt"},
  {id:"tek-python",cat:"teknologi",dep:"Teknologi & AI",lvl:"Grunn",t:"Python for nybegynnere",d:"Automatiser arbeid og analyser data fra bunnen av.",i:"Ola Nilsen",r:4.8,rc:2140,p:1490,pop:97},
  {id:"tek-sikkerhet",cat:"teknologi",dep:"Teknologi & AI",lvl:"Viderekommen",t:"Datasikkerhet i praksis",d:"Beskytt virksomheten mot phishing, lekkasjer og ransomware.",i:"Mona Vik",r:4.7,rc:432,p:2690,pop:72},
  {id:"led-ai",cat:"ledelse",dep:"Ledelse",lvl:"Viderekommen",t:"KI for ledere",d:"Forstå mulighetene og risikoene — og ta gode beslutninger om AI.",i:"Jonas Aas",r:4.8,rc:298,p:2990,pop:88,tag:"Nytt"},
  {id:"led-prosjekt",cat:"ledelse",dep:"Ledelse",lvl:"Grunn",t:"Prosjektledelse i praksis",d:"Planlegg, styr og lever i tide og innenfor budsjett.",i:"Kari Stene",r:4.6,rc:740,p:3490,pop:80},
  {id:"akv-drift",cat:"akvakultur",dep:"Akvakultur",lvl:"Mester",t:"Drift & fiskevelferd",d:"Daglig drift av oppdrettsanlegg med vekt på velferd og biologi.",i:"Ingrid Hauge",r:4.9,rc:188,p:4900,pop:74,tag:"Nytt"},
  {id:"akv-miljo",cat:"akvakultur",dep:"Akvakultur",lvl:"Mester",t:"Lokalitet, miljø & rømmingssikring",d:"Miljøpåvirkning, lusehåndtering og krav til lokaliteter.",i:"Ingrid Hauge",r:4.8,rc:96,p:5400,pop:58},
  {id:"mar-batforer",cat:"maritimt",dep:"Maritimt",lvl:"Grunn",t:"Båtførerprøven",d:"Teori og prøveforberedelse for det obligatoriske båtførerbeviset.",i:"Kari Nordvik",r:4.9,rc:3120,p:1290,pop:98},
  {id:"hel-forstehjelp",cat:"helse",dep:"Helse",lvl:"Grunn",t:"Førstehjelp & hjertestarter",d:"Lovpålagt grunnopplæring — redde liv når sekundene teller.",i:"Røde Fjord",r:4.9,rc:1880,p:990,pop:96},
  {id:"spr-spansk",cat:"sprak",dep:"Språk",lvl:"Grunn",t:"Spansk fra start",d:"Snakk spansk i hverdagssituasjoner etter åtte uker.",i:"Lucía Roca",r:4.8,rc:1450,p:1190,pop:86}
];
const CATS={jus:"Jus & selskap",okonomi:"Økonomi",teknologi:"Teknologi & AI",ledelse:"Ledelse",akvakultur:"Akvakultur",maritimt:"Maritimt",helse:"Helse",sprak:"Språk"};

const kr=n=>n.toLocaleString('nb-NO');
const initials=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
function stars(r){let s='';for(let i=0;i<5;i++)s+=`<svg width="12" height="12" viewBox="0 0 24 24" style="opacity:${i<Math.round(r)?1:.25}"><path d="M12 2l3 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.9 21l1.2-6.8-5-4.9 6.9-1z"/></svg>`;return s;}

function courseCard(c){
  return `<article class="card" onclick="location.href='kurs.html'">
    <div class="thumb"><span class="dep">${c.dep}</span><span class="ply"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></div>
    <div class="top">${c.tag?`<span class="tag">${c.tag}</span>·`:''}<span>${c.lvl}</span><span class="lvl">${c.r.toFixed(1).replace('.',',')} ★</span></div>
    <h3>${c.t}</h3>
    <p class="d">${c.d}</p>
    <div class="foot">
      <span class="by"><span class="av">${initials(c.i)}</span>${c.i}</span>
      <span class="rate"><span class="stars">${stars(c.r)}</span><span class="rc">${kr(c.rc)}</span></span>
    </div>
    <div class="price">${kr(c.p)} <small>kr</small></div>
  </article>`;
}

function goSearch(v){location.href='katalog.html?q='+encodeURIComponent((v||'').trim());}
function bindHeaderSearch(){
  document.querySelectorAll('[data-headersearch]').forEach(inp=>{
    inp.addEventListener('keydown',e=>{if(e.key==='Enter')goSearch(inp.value);});
  });
}
document.addEventListener('DOMContentLoaded',bindHeaderSearch);
