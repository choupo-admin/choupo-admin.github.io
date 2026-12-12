import{hr as j,fO as ee,gm as e,bc as ae,O as Qe,f as C,bg as d,b7 as me,b8 as Yt,bf as i,d as Xt,q as Zt,gk as pe,g as Qt,b as en,ag as tn,bk as nn}from"./index-CQbO06gj.js";import{u as te}from"./methodRun-BFZD64Qg.js";import{a as an,_ as sn}from"./Na-Cl-B9wDceZj.js";import{a as jt}from"./origin-CVnMu0s1.js";import{L as on}from"./lessonDocument-_IB1N41S.js";import{c as We,E as rn,b as ln,a as cn}from"./electrolyteModelsLesson-D03ceSA3.js";import"./engineCaveats-Byj2jDiW.js";import"./chapters-B5arrc2V.js";const fe=(t,a,o,n,r,l,c,u)=>({id:t,label:a,cation:o,anion:n,zc:r,za:l,nuC:c,nuA:u}),ye=[fe("NaCl","NaCl (1-1)","Na","Cl",1,1,1,1),fe("KCl","KCl (1-1)","K","Cl",1,1,1,1),fe("CaCl2","CaCl2 (2-1)","Ca","Cl",2,1,1,2),fe("Na2SO4","Na2SO4 (1-2)","Na","SO4",1,2,2,1)],Je=fe("MgSO4","MgSO4 (2-2)","Mg","SO4",2,2,1,1),He=[.1,.5,1],hn=t=>ye.find(a=>a.id===t)??(t==="MgSO4"?Je:ye[0]),Re=t=>t.nuC+t.nuA,k=(t,a)=>.5*a*(t.nuC*t.zc*t.zc+t.nuA*t.za*t.za),J=.3915,_e=.018015,Ct=1807e-8,_t=8.314462618,ie=298.15,dn=t=>t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,"");function mn(t,a,o){const n=dn(o),l=[...(/\bcolumns\s*\(([\s\S]*?)\)\s*;/.exec(n)?.[1]??"").matchAll(/name\s+(\w+)\s*;/g)].map(g=>g[1]);if(l.join(",")!=="m,gamma,phi")throw new Error(`${a}: columns are (${l.join(" ")}), the page reads (m gamma phi)`);const c=Number(/\btemperature\s+([-0-9.eE]+)\s*;/.exec(n)?.[1]);if(c!==ie)throw new Error(`${a}: temperature ${c}, the page works at ${ie} K`);const u=/\bdata\s*\(([\s\S]*?)\)\s*;/.exec(n)?.[1];if(!u)throw new Error(`${a}: no data ( ... ); block`);const p=u.trim().split(/\s+/).map(Number);if(p.length%3!==0||p.some(g=>!Number.isFinite(g)))throw new Error(`${a}: the data block is not rows of three numbers`);const x=[];for(let g=0;g<p.length;g+=3)x.push({m:p[g],gamma:p[g+1],phi:p[g+2],index:g/3});const y=g=>new RegExp(`\\b${g}\\s+"([^"]*)"\\s*;`).exec(o)?.[1]??"";return{salt:t,file:a,source:y("source"),doi:y("doi"),location:y("location"),rows:x}}function un(t,a=24){const o=t.rows[t.rows.length-1].m,n=.001,r=new Set(t.rows.map(l=>l.m));for(let l=0;l<a;l++)r.add(Number((n*Math.pow(o/n,l/(a-1))).toPrecision(4)));return[...r].sort((l,c)=>l-c)}const B="electrolyteModels",be=(t,a)=>`${t.id}_${a}`,et=(t,a)=>`em_${t}_${a}`,ve=(t,a)=>`em_${t}_${a}.csv`,Se=t=>t.toPrecision(10).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"");function St(t){return["application   choupoProps;",`description   "Choosing an electrolyte model EduTool: ${t}";`,"verbosity     0;",""].join(`
`)}function Rt(t,a){return["recordType    thermophysicalPropertySystem;","schemaVersion 1;","",`components    ( water ${t.id} );`,"","equilibrium","{","    formulation electrolyteGammaPhi;",`    aqueous { activityModel { model ${a}; } compositionBasis molality; }`,"    vapour  { fugacityModel idealGas; }","}","","caloric","{","    energyBasis elementsDatum;","    aqueous { enthalpyRoute ionicReferencePlusExcess; }","    vapour  { enthalpyRoute idealGasCp; }","}",""].join(`
`)}const pn=["recordType    thermophysicalPropertySystem;","schemaVersion 1;","","components    ( water );","","aqueousProperties","{","    activityCoefficients { model Davies; referenceBasis aqueousMolality; }","}",""].join(`
`);function Ye(t,a,o){const n=be(t,a),r=o.map((l,c)=>`    { name ${et(n,c)}; type electrolyteActivity; temperature ${ie}; molality { from ${Se(l)}; to ${Se(l)}; n 2; } output { file ${ve(n,c)}; } }`);return{[`${B}.cho`]:"","system/controlDict":St(`${a}, ${t.id}, ${o.length} molalities at 25 C`),"system/propsDict":`operations
(
${r.join(`
`)}
);
`,"constant/thermoPhysPropDict":Rt(t,a)}}const I=2,Mt=(t,a)=>a.filter(o=>k(t,o)<=I+1e-12);function fn(t,a,o){const n=be(t,o?"DaviesPairs":"Davies"),r=c=>`analyticalTotals { ${t.cation} ${Se(t.nuC*c)} mol/kg; ${t.anion} ${Se(t.nuA*c)} mol/kg; }`,l=a.map((c,u)=>`    { name ${et(n,u)}; type speciate; activityModel davies; temperature ${ie}; ${r(c)} pH 7.0; `+(o?"":'networkScope restricted; network ( water-dissociation ); reason "EduTool: one fully dissociated salt, no ion pair -- Davies on free ions only"; ')+`diagMeanIonic ( { cation ${t.cation}; anion ${t.anion}; } ); output { file ${ve(n,u)}; } }`);return{[`${B}.cho`]:"","system/controlDict":St(`Davies ${o?"with the catalogue's ion pairs":"on free ions"}, ${t.id}, ${a.length} molalities at 25 C`),"system/propsDict":`operations
(
${l.join(`
`)}
);
`,"constant/thermoPhysPropDict":pn}}function je(t,a,o){return o==="Davies"||o==="DaviesPairs"?fn(t,Mt(t,a),o==="DaviesPairs"):Ye(t,o,a)}function gn(t){if(!t)return null;const a=t.trim().split(/\r?\n/);if(a.length<2)return null;const o=a[0].split(",").map(l=>l.trim()),n=a[1].split(",").map(l=>Number(l)),r={};return o.forEach((l,c)=>{r[l]=n[c]}),r}function tt(t,a){const o=t.csvFiles??{};if(o[a]!==void 0)return o[a];const n=Object.keys(o).find(r=>r===a||r.endsWith(`/${a}`));return n?o[n]:void 0}function qe(t,a,o,n){if(!t)return[];const r=be(a,o),l=[];return n.forEach((c,u)=>{const p=gn(tt(t,ve(r,u)));if(!p)return;const x={m:c,gamma:p.gamma_pm,phi:p.phi,aw:p.a_w};[x.gamma,x.phi,x.aw].every(Number.isFinite)&&Math.abs(p.m-c)<=1e-9*Math.max(1,c)&&l.push(x)}),l}function ft(t,a,o,n){const r=[];if(!t)return r;const l=be(a,n?"DaviesPairs":"Davies"),c=new Map((t.operationResults??[]).map(p=>[p.name,p.diagnostics])),u=Re(a);return o.forEach((p,x)=>{const y=c.get(et(l,x)),g=y?.aw;if(!y||!Number.isFinite(g))return;const _=-Math.log(g)/(_e*u*p);if(!n){const w=y[`gamma_pm_${a.cation}_${a.anion}`];Number.isFinite(w)&&r.push({m:p,gamma:w,aw:g,phi:_});return}const S=yn(tt(t,ve(l,x))),z=S[a.cation],K=S[a.anion];if(!Number.isFinite(z)||!Number.isFinite(K))return;const A=Math.pow(Math.pow(z,a.nuC)*Math.pow(K,a.nuA)/(Math.pow(a.nuC*p,a.nuC)*Math.pow(a.nuA*p,a.nuA)),1/u);r.push({m:p,gamma:A,aw:g,phi:_})}),r}function yn(t){const a={};if(!t)return a;const o=t.trim().split(/\r?\n/),n=o[0].split(",").map(c=>c.trim()),r=n.indexOf("species"),l=n.indexOf("activity");if(r<0||l<0)return a;for(const c of o.slice(1)){const u=c.split(",");u[r]&&(a[u[r].trim()]=Number(u[l]))}return a}function xn(t,a,o){if(!t||o.length===0)return[];const n=tt(t,ve(be(a,"DaviesPairs"),o.length-1));if(!n)return[];const r=new Set([a.cation,a.anion,"H","OH","water","H2O"]);return n.trim().split(/\r?\n/).slice(1).map(l=>l.split(",")[0].trim()).filter(l=>l&&!r.has(l))}function gt(t,a){const o=Math.sqrt(k(t,a)),n=t.zc*t.za;return{gamma:Math.exp(-3*J*n*o),phi:1-J*n*o}}function bn(t,a){const o=k(t,a),n=Math.sqrt(o);return Math.pow(10,-.51*t.zc*t.za*(n/(1+n)-.3*o))}function vn(t,a,o){const n=k(t,o),r=Math.sqrt(n),l=1.2,c=Re(t),u=-J*(r/(1+l*r)+2/l*Math.log(1+l*r)),p=(g,_)=>{if(_===0)return 0;const S=g*g*n,z=g*r;return 2*_/S*(1-(1+z-.5*S)*Math.exp(-z))},x=2*a.beta0+p(a.alpha1,a.beta1)+p(a.alpha2,a.beta2),y=1.5*a.Cphi;return Math.exp(t.zc*t.za*u+o*(2*t.nuC*t.nuA/c)*x+o*o*(2*Math.pow(t.nuC*t.nuA,1.5)/c)*y)}const yt=(t,a,o)=>Math.exp(-o*Re(t)*a*_e),Ge=(t,a=ie,o=Ct)=>-_t*a/o*Math.log(t)/1e5,Nt=(t,a)=>100*(t-a)/a;function Be(t,a,o,n=()=>!0){const r=new Map(t.map(y=>[y.m,y]));let l=0,c=0,u=-1,p=NaN,x=NaN;for(const y of a.rows){if(!n(y))continue;const g=r.get(y.m);if(!g)continue;const _=Nt(g[o],y[o]);l++,c+=Math.abs(_),Math.abs(_)>u&&(u=Math.abs(_),p=_,x=y.m)}return l?{n:l,aadPct:c/l,maxPct:u,worstSigned:p,worstM:x}:null}function Ke(t,a,o,n){const r=new Map(t.map(c=>[c.m,c]));let l=null;for(const c of a.rows){const u=r.get(c.m);if(!u)continue;const p=k(o,c.m);(!l||Math.abs(Math.log(p/n))<Math.abs(Math.log(l.I/n)))&&(l={m:c.m,I:p,pct:Nt(u.gamma,c.gamma)})}return l}function wn(t){return t.acidGases?{model:"edwardsPitzer",declare:"activityModel edwardsPitzer; (speciate) or model EdwardsPitzer; (aqueousProperties)",because:["NH3, CO2 and H2S dissolve partly as neutral molecules, and a neutral solute is salted out by the ions around it.  Davies gives a neutral species a coefficient of exactly 1 at every ionic strength, so it cannot express that.","The Edwards-Maurer-Newman-Prausnitz truncation of Pitzer's expansion carries molecule-ion terms and was built for these volatile weak electrolytes."],seeTool:"sour-water"}:t.otherSolvent?{model:"eNRTL",declare:"a mixed-solvent eNRTL declaration (Theory Guide, eNRTL with a second solvent)",because:["eNRTL is a local-composition model: the solvent is a species with its own interaction parameters, so a second solvent is a second set of pairs, not a new model.","Pitzer's virial coefficients are fitted in water; nothing in them says what an ethanol-water solvent does.","The mixed-solvent route is not compared with measurements on this page."]}:t.severalSalts?{model:"pitzerHMW",declare:"activityModel pitzerHMW; (speciate)",because:["With two salts the ions of one meet the ions of the other: Pitzer's mixing parameters theta and psi carry that, and the Harvie-Moller-Weare assembly sums them with the single-salt binaries.","Its binaries are the same records as single-salt Pitzer: on one salt the two agree to round-off."],seeTool:"salt-mixing"}:t.ionicStrength==="below0.1"?{model:"davies",declare:"activityModel davies; (speciate) or model Davies; (aqueousProperties)",because:["Below about I = 0.1 mol/kg the charge of an ion decides almost all of its non-ideality, and Davies needs no parameter beyond the charge.","Pitzer is equally valid there, and is the alternative when its pair record exists and the solution may concentrate."]}:{model:"pitzer",declare:"aqueous { activityModel { model Pitzer; } } (formulation electrolyteGammaPhi)",because:["Above I = 0.1 mol/kg the specific short-range interactions of each ion pair matter, and Davies does not carry them; Pitzer's binary coefficients do.","Its coefficients are fitted to each salt's own measurements; the catalogue holds one record per cation-anion pair (the section on pair records lists where they are kept).","eNRTL is the alternative where a Pitzer pair is missing and an eNRTL pair exists."]}}const Tn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Ca-Cl: mean ionic activity coefficient gamma_pm and osmotic coefficient
  phi of the salt (Ca)1(Cl)2 in water at 298.15 K -- the EVALUATED
  (recommended) values of
    R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310,
    doi:10.1063/1.555569, Table 20, p. 291 (m, gamma, phi, a_w), the recommended values.
  The evaluation is the primary source of these recommended values (its
  own references are the measurements behind them).
  TRANSCRIBED 2026-11-11 (DEV.md 4c C311) from the NIST reprint
  (nist-jpcrd-1.555569.pdf): every row read by eye from the page image; phi checked against the printed water activity (ln a_w = -nu m phi M_w, to 2.5e-4) and gamma against its neighbours by the Gibbs-Duhem relation.
  Rows kept: 0.1 mol/kg up to ionic strength 6 mol/kg; a row the
  source marks saturated, supersaturated or from another author is not
  here.  Every 4th row (0-based index % 4 == 3, never the first or the
  last) is HELD OUT by the case (system/propsDict), not by this file.
\\*-----------------------------------------------------------------------------*/
provenance
{
    source        "R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310";
    doi           "10.1063/1.555569";
    location      "Table 20, p. 291 (m, gamma, phi, a_w), the recommended values";
    reviewStatus  transcribed;
}

temperature 298.15;   // K, every row

columns
(
    { name m;     unit mol/kg; }
    { name gamma; unit -; }       // gamma_pm, molality scale
    { name phi;   unit -; }       // molal osmotic coefficient
);

data
(
    0.1     0.5171   0.8516  
    0.2     0.4692   0.8568  
    0.3     0.4508   0.8721  
    0.4     0.4442   0.8915  
    0.5     0.4442   0.9134  
    0.6     0.4486   0.937   
    0.7     0.4564   0.9621  
    0.8     0.467    0.9884  
    0.9     0.4801   1.0159  
    1       0.4956   1.0444  
    1.25    0.544    1.1198  
    1.5     0.607    1.2004  
    1.75    0.6861   1.2857  
    2       0.7842   1.3754  
);
`,jn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  K-Cl: mean ionic activity coefficient gamma_pm and osmotic coefficient
  phi of the salt (K)1(Cl)1 in water at 298.15 K -- the EVALUATED
  (recommended) values of
    W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100,
    doi:10.1063/1.3253108, Table 28, p. 1073 (m, phi, gamma), the recommended values.
  The evaluation is the primary source of these recommended values (its
  own references are the measurements behind them).
  TRANSCRIBED 2026-11-11 (DEV.md 4c C311) from the NIST reprint
  (nist-jpcrd-1.3253108.pdf): rows read by optical character recognition of the reprint's text layer and each row accepted only where it agrees, to 0.0012, with a smooth Gibbs-Duhem-consistent curve through the same table (the Hamer-Wu equation form with the table's printed B*); the rows that disagreed were dropped, not guessed.
  Rows kept: 0.1 mol/kg up to ionic strength 6 mol/kg; a row the
  source marks saturated, supersaturated or from another author is not
  here.  Every 4th row (0-based index % 4 == 3, never the first or the
  last) is HELD OUT by the case (system/propsDict), not by this file.
\\*-----------------------------------------------------------------------------*/
provenance
{
    source        "W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100";
    doi           "10.1063/1.3253108";
    location      "Table 28, p. 1073 (m, phi, gamma), the recommended values";
    reviewStatus  transcribed;
}

temperature 298.15;   // K, every row

columns
(
    { name m;     unit mol/kg; }
    { name gamma; unit -; }       // gamma_pm, molality scale
    { name phi;   unit -; }       // molal osmotic coefficient
);

data
(
    0.1     0.768    0.927   
    0.2     0.717    0.913   
    0.3     0.687    0.906   
    0.4     0.665    0.902   
    0.5     0.649    0.9     
    0.6     0.636    0.899   
    0.7     0.626    0.898   
    0.8     0.617    0.898   
    0.9     0.61     0.898   
    1       0.604    0.898   
    1.2     0.594    0.9     
    1.4     0.586    0.902   
    1.6     0.58     0.905   
    1.8     0.576    0.908   
    2       0.573    0.912   
    2.5     0.568    0.923   
    3       0.568    0.936   
    3.5     0.571    0.95    
    4       0.576    0.965   
    4.5     0.584    0.981   
);
`,Cn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Na-Cl: mean ionic activity coefficient gamma_pm and osmotic coefficient
  phi of the salt (Na)1(Cl)1 in water at 298.15 K -- the EVALUATED
  (recommended) values of
    W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100,
    doi:10.1063/1.3253108, Table 16, p. 1067 (m, phi, gamma), the recommended values.
  The evaluation is the primary source of these recommended values (its
  own references are the measurements behind them).
  TRANSCRIBED 2026-11-11 (DEV.md 4c C311) from the NIST reprint
  (nist-jpcrd-1.3253108.pdf): rows read by optical character recognition of the reprint's text layer and each row accepted only where it agrees, to 0.0012, with a smooth Gibbs-Duhem-consistent curve through the same table (the Hamer-Wu equation form with the table's printed B*); the rows that disagreed were dropped, not guessed.
  Rows kept: 0.1 mol/kg up to ionic strength 6 mol/kg; a row the
  source marks saturated, supersaturated or from another author is not
  here.  Every 4th row (0-based index % 4 == 3, never the first or the
  last) is HELD OUT by the case (system/propsDict), not by this file.
\\*-----------------------------------------------------------------------------*/
provenance
{
    source        "W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100";
    doi           "10.1063/1.3253108";
    location      "Table 16, p. 1067 (m, phi, gamma), the recommended values";
    reviewStatus  transcribed;
}

temperature 298.15;   // K, every row

columns
(
    { name m;     unit mol/kg; }
    { name gamma; unit -; }       // gamma_pm, molality scale
    { name phi;   unit -; }       // molal osmotic coefficient
);

data
(
    0.1     0.779    0.933   
    0.2     0.734    0.924   
    0.3     0.709    0.921   
    0.4     0.693    0.92    
    0.5     0.681    0.921   
    0.6     0.673    0.923   
    0.7     0.667    0.926   
    0.8     0.662    0.929   
    0.9     0.659    0.932   
    1       0.657    0.936   
    1.2     0.655    0.944   
    1.4     0.656    0.953   
    1.6     0.658    0.962   
    1.8     0.662    0.973   
    2       0.668    0.984   
    2.5     0.688    1.013   
    3       0.714    1.045   
    3.5     0.746    1.08    
    4       0.783    1.116   
    4.5     0.826    1.153   
    5       0.874    1.191   
    5.5     0.928    1.231   
    6       0.986    1.27    
);
`,_n=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Na-SO4: mean ionic activity coefficient gamma_pm and osmotic coefficient
  phi of the salt (Na)2(SO4)1 in water at 298.15 K -- the EVALUATED
  (recommended) values of
    R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764,
    doi:10.1063/1.555646, the Na2SO4 table of recommended values, p. 695 (m, gamma, phi, a_w).
  The evaluation is the primary source of these recommended values (its
  own references are the measurements behind them).
  TRANSCRIBED 2026-11-11 (DEV.md 4c C311) from the NIST reprint
  (nist-jpcrd-1.555646.pdf): every row read by eye from the page image; phi checked against the printed water activity (ln a_w = -nu m phi M_w, to 2.5e-4) and gamma against its neighbours by the Gibbs-Duhem relation.
  Rows kept: 0.1 mol/kg up to ionic strength 6 mol/kg; a row the
  source marks saturated, supersaturated or from another author is not
  here.  Every 4th row (0-based index % 4 == 3, never the first or the
  last) is HELD OUT by the case (system/propsDict), not by this file.
\\*-----------------------------------------------------------------------------*/
provenance
{
    source        "R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764";
    doi           "10.1063/1.555646";
    location      "the Na2SO4 table of recommended values, p. 695 (m, gamma, phi, a_w)";
    reviewStatus  transcribed;
}

temperature 298.15;   // K, every row

columns
(
    { name m;     unit mol/kg; }
    { name gamma; unit -; }       // gamma_pm, molality scale
    { name phi;   unit -; }       // molal osmotic coefficient
);

data
(
    0.1     0.4457   0.7869  
    0.2     0.3656   0.7494  
    0.3     0.3212   0.7262  
    0.4     0.291    0.7088  
    0.5     0.2684   0.6945  
    0.6     0.2506   0.6824  
    0.7     0.2359   0.672   
    0.8     0.2236   0.6629  
    0.9     0.2131   0.655   
    1       0.204    0.6481  
    1.25    0.1859   0.6351  
    1.5     0.1725   0.6273  
    1.75    0.1623   0.6243  
);
`,Sn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Electrolyte-NRTL binary energy parameters --- (Ca)1(Cl)2 in water.
  Role: the water / (Ca)(Cl) pair taus of the Chen local-composition model,
  alpha 0.2 fixed, consumed by the eNRTL activity engine.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569 (Table 20, p. 291 (m, gamma, phi, a_w), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 4.59 % -> warning;
  the held-out points 3.4 % (warning).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Ca-Cl; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolyteNRTLParameters;
schemaVersion 1;

model eNRTL;

pair { cation Ca; anion Cl; }

parameters
{
    tau_m_ca 8.949902167;
    tau_ca_m -4.724147742;
    alpha    0.2;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569, Table 20, p. 291 (m, gamma, phi, a_w), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(eNRTL): ln gamma_pm and phi, equal weight, Levenberg-Marquardt from 4 starts";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Ca-Cl";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeMaxRelativeError_pct 4.5898;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Ca-Cl.dat";
            doi       "10.1063/1.555569";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 2.4243;
        phiAAD_pct   2.0959;
        max_pct      4.5898;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 2.0436;
        phiAAD_pct   1.9454;
        max_pct      3.4047;
        nPoints      3;
        grade        warning;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 2; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Rn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Electrolyte-NRTL binary energy parameters --- water / K(+)Cl(-).
  Role: the molecule-electrolyte pair taus of the Chen local-composition
  model, tau_m_ca (water -> K+Cl- pair) and tau_ca_m (K+Cl- pair -> water)
  with nonrandomness alpha 0.2 -- the short-range half of the eNRTL excess
  Gibbs energy, consumed by the eNRTL activity engine for aqueous KCl.
  Provenance: an in-house curation REFIT to the Hamer & Wu (1972) critically
  evaluated gamma_pm of KCl(aq) at 25 C (AAD 0.27 %), landing within 0.2 %
  of the original Chen & Evans (1986) Table 1 regression -- see the refit
  note and the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolyteNRTLParameters;
schemaVersion 1;

model eNRTL;

pair { cation K; anion Cl; }

parameters
{
    tau_m_ca 8.1162;
    tau_ca_m -4.1275;
    alpha 0.2;
}

// REFIT (curation, 2026-07-02, bin/curate note in the multi-salt tutorial):
// 2-parameter fit of the validated ENRTLSingleSalt closed form to the NBS
// critically-evaluated gamma_pm of KCl(aq), 25 C, m = 0.1-4.5 mol/kg
// (7 points) -- AAD 0.27 %.  Replaces the earlier water-NaCl PROXY entry.
// CROSS-CHECK: Chen & Evans 1986 Table 1 (Literature/aic.690320311.pdf)
// gives 8.1354/-4.1341 -- this independent refit lands within 0.2 % of the
// original values.  Two roads, one answer.
source "REFIT to Hamer & Wu 1972, J. Phys. Chem. Ref. Data 1, 1047, Table 28 (gamma_pm, 25 C); cross-checked vs Chen & Evans 1986 Table 1";

provenance
{
    origin  regressed;
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "the temperature of the fitted values (298.15 K); off it the temperature scaling is the engine's own 298.15/T, not a fitted dependence";
    }
}

`,Mn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Electrolyte-NRTL binary energy parameters --- water / Na(+)Cl(-).
  Role: the molecule-electrolyte pair taus of the Chen local-composition
  model, tau_m_ca (water -> Na+Cl- pair, 8.885) and tau_ca_m (Na+Cl- pair ->
  water, -4.549) with nonrandomness alpha 0.2 -- the short-range half of the
  eNRTL excess Gibbs energy (the long-range Pitzer-Debye-Huckel part is
  parameter-free), consumed by the eNRTL activity engine for aqueous NaCl.
  Source: Chen, Britt, Boston & Evans, AIChE J. 28 (1982) 588, Table 1
  (p. 592), the fit to the molality mean ionic activity coefficient of
  NaCl(aq) at 298.15 K -- full string in the source entry below.  (Chen &
  Evans 1986 Table 1 is the OSMOTIC-coefficient fit of the same salt and
  carries other numbers, 9.0234 / -4.5916; these are not those.)
  Temperature: the pair was fitted at 298.15 K only and the record carries no
  temperature dependence; the engine scales tau by 298.15/T off that point,
  which is its own simplification, not a fitted law (the validity block
  below; Theory Guide, eNRTL temperature statement).
\\*-----------------------------------------------------------------------------*/
recordType electrolyteNRTLParameters;
schemaVersion 1;

model eNRTL;

pair { cation Na; anion Cl; }

parameters
{
    tau_m_ca 8.885;
    tau_ca_m -4.549;
    alpha 0.2;
}

source "Chen, Britt, Boston & Evans, AIChE J. 28 (1982) 588, Table 1, p. 592 (water-NaCl, mean ionic activity coefficient fit at 298.15 K)";

provenance
{
    origin  literature;
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "the temperature of the fit (298.15 K); off it the temperature scaling is the engine's own 298.15/T, not a fitted dependence";
    }
}

`,Nn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Electrolyte-NRTL binary energy parameters --- (Na)2(SO4)1 in water.
  Role: the water / (Na)(SO4) pair taus of the Chen local-composition model,
  alpha 0.2 fixed, consumed by the eNRTL activity engine.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646 (the Na2SO4 table of recommended values, p. 695 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.75 mol/kg at 298.15 K
  (10 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.788 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.675 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Na-SO4; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolyteNRTLParameters;
schemaVersion 1;

model eNRTL;

pair { cation Na; anion SO4; }

parameters
{
    tau_m_ca 7.372993343;
    tau_ca_m -3.61147427;
    alpha    0.2;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646, the Na2SO4 table of recommended values, p. 695 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(eNRTL): ln gamma_pm and phi, equal weight, Levenberg-Marquardt from 4 starts";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Na-SO4";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.7881;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Na-SO4.dat";
            doi       "10.1063/1.555646";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.2238;
        phiAAD_pct   0.3261;
        max_pct      0.7881;
        nPoints      10;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1165;
        phiAAD_pct   0.3765;
        max_pct      0.6747;
        nPoints      3;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.75; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,zn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ca(2+) / Cl(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ca-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Carries a nonzero beta2 term (with alpha2) -- the extra short-range virial
  used for strongly associating pairs.
  Source: Appelo, Appl. Geochem. 55 (2015) 62 -- full provenance string in
  the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ca; anion Cl; }

parameters
{
    beta0 0.3159;
    beta1 1.614;
    beta2 -1.13;
    Cphi 0.00014;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";
`,Pn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mg(2+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mg-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Carries a nonzero beta2 term (with alpha2) -- the extra short-range virial
  used for strongly associating pairs.
  Source: Appelo, Appl. Geochem. 55 (2015) 62 -- full provenance string in
  the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Mg; anion SO4; }

parameters
{
    beta0 0.2135;
    beta1 3.367;
    beta2 -32.45;
    Cphi 0.02875;
    alpha1 1.4;
    alpha2 12.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";
`,En=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na(+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Appl. Geochem. 55 (2015) 62 -- full provenance string in
  the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion SO4; }

parameters
{
    beta0 0.0273;
    beta1 0.956;
    beta2 0.0;
    Cphi 0.003418;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";
`,xt=Object.assign({"../../../../data/curation/electrolytes/Ca-Cl/constant/experiments/Ca-Cl.dat":Tn,"../../../../data/curation/electrolytes/K-Cl/constant/experiments/K-Cl.dat":jn,"../../../../data/curation/electrolytes/Na-Cl/constant/experiments/Na-Cl.dat":Cn,"../../../../data/curation/electrolytes/Na-SO4/constant/experiments/Na-SO4.dat":_n}),kn=Object.assign({"../../../../data/standards/parameters/eNRTL/Ca-Cl.dat":Sn,"../../../../data/standards/parameters/eNRTL/K-Cl.dat":Rn,"../../../../data/standards/parameters/eNRTL/Na-Cl.dat":Mn,"../../../../data/standards/parameters/eNRTL/Na-SO4.dat":Nn}),Xe=Object.assign({"../../../../data/standards/parameters/Pitzer/pairs/Ca-Cl.dat":zn,"../../../../data/standards/parameters/Pitzer/pairs/K-Cl.dat":sn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-SO4.dat":Pn,"../../../../data/standards/parameters/Pitzer/pairs/Na-Cl.dat":an,"../../../../data/standards/parameters/Pitzer/pairs/Na-SO4.dat":En}),zt=t=>t.replace(/^(\.\.\/)+/,""),se=t=>`${t.cation}-${t.anion}`;function An(t){const a=se(t),o=Object.keys(xt).find(n=>n.endsWith(`/${a}/constant/experiments/${a}.dat`));if(!o)throw new Error(`electrolyteModelsData: no measured table bundled for ${a}`);return mn(t.id,zt(o),xt[o])}const Dn=t=>t.file.replace(/\/constant\/experiments\/[^/]+$/,"");function Ce(t,a){const o=a==="eNRTL"?kn:Xe,n=se(t),r=Object.keys(o).find(u=>u.endsWith(`/${n}.dat`));if(!r)return null;const l=o[r].replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,""),c=u=>new RegExp(`\\b${u}\\s+"([^"]*)"\\s*;`).exec(l)?.[1]??"";return{model:a,file:zt(r),source:c("source"),fittedInCase:c("fittedInCase")}}function bt(t,a){if(!t)return{inSample:!1,heldOutRows:!1,why:"no record"};if(t.fittedInCase&&t.fittedInCase===Dn(a))return{inSample:!0,heldOutRows:!0,why:`regressed in ${t.fittedInCase} to this table, every fourth row held out`};const o=/^(?:[A-Z][.-]\s*)*(?:[A-Z]\.\s*)*([A-Z][a-z]+)/.exec(a.source.replace(/^\s+/,""))?.[1]??"";return o&&new RegExp(`\\b${o}\\b`).test(t.source)?{inSample:!0,heldOutRows:!1,why:`its source line names ${o}, the author of this table: a refit to it`}:{inSample:!1,heldOutRows:!1,why:"not regressed to this table in the tree; but the source it names fitted the parameters to measurements of this salt at 25 °C, so the error is the quality of a fit, not a prediction"}}function $n(t){const a=se(t),o=Object.keys(Xe).find(c=>c.endsWith(`/${a}.dat`));if(!o)return null;const n=Xe[o].replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,""),r=c=>Number(new RegExp(`\\b${c}\\s+([-0-9.eE+]+)\\s*;`).exec(n)?.[1]),l={beta0:r("beta0"),beta1:r("beta1"),beta2:r("beta2"),Cphi:r("Cphi"),alpha1:r("alpha1"),alpha2:r("alpha2")};return Object.values(l).every(Number.isFinite)?l:null}const xe="var(--mantine-color-default-border)",Ze="var(--mantine-color-dimmed)",ge="var(--mantine-color-text)";function Ln(){return{pitzer:{key:"pitzer",label:"Pitzer",color:pe("info")},enrtl:{key:"enrtl",label:"eNRTL",color:pe("success"),dash:"10 4"},davies:{key:"davies",label:"Davies, free ions",color:pe("error")},daviesPairs:{key:"daviesPairs",label:"Davies + catalogue ion pairs",color:pe("warning"),dash:"4 3"},dh:{key:"dh",label:"Debye-Hückel limit",color:Ze,dash:"2 3"},dhAlone:{key:"dhAlone",label:"Debye-Hückel limit",color:ge}}}const h=(t,a=3)=>{if(!Number.isFinite(t))return"—";const o=t.toFixed(a);return/^-0\.?0*$/.test(o)?o.slice(1):o},E=(t,a=2)=>Number.isFinite(t)?`${t>0?"+":""}${h(t,a)} %`:"—";function Fe({lines:t,dots:a,xLabel:o,yLabel:n,logX:r,x0:l,x1:c,y0:u,y1:p,aria:x}){const A=m=>r?Math.log10(m):m,w=m=>64+540*(A(m)-A(l))/(A(c)-A(l)),R=m=>14+294*(1-(m-u)/(p-u)),P=[];if(r)for(let m=Math.ceil(Math.log10(l)-1e-9);m<=Math.log10(c)+1e-9;m++)P.push(10**m);else{const m=vt((c-l)/6);for(let v=Math.ceil(l/m)*m;v<=c+1e-9;v+=m)P.push(v)}const M=vt((p-u)/6),Y=[];for(let m=Math.ceil(u/M)*M;m<=p+1e-9;m+=M)Y.push(Number(m.toFixed(10)));const X=m=>m.filter(([v])=>v>=l&&v<=c).map(([v,F],oe)=>`${oe?"L":"M"}${w(v).toFixed(1)},${R(F).toFixed(1)}`).join(" "),W=`clip-${x.replace(/\W/g,"")}`;return e.jsx(C,{style:{width:"100%",maxWidth:680,margin:"0 auto"},children:e.jsxs("svg",{viewBox:"0 0 620 360",width:"100%",role:"img","aria-label":x,style:{display:"block"},children:[e.jsx("defs",{children:e.jsx("clipPath",{id:W,children:e.jsx("rect",{x:64,y:14,width:540,height:294})})}),e.jsx("rect",{x:64,y:14,width:540,height:294,fill:"none",stroke:xe}),P.map(m=>e.jsxs("g",{children:[e.jsx("line",{x1:w(m),x2:w(m),y1:14,y2:308,stroke:xe,strokeWidth:.6}),e.jsx("text",{x:w(m),y:326,fontSize:13,textAnchor:"middle",fill:Ze,children:wt(m)})]},`x${m}`)),Y.map(m=>e.jsxs("g",{children:[e.jsx("line",{x1:64,x2:604,y1:R(m),y2:R(m),stroke:xe,strokeWidth:.6}),e.jsx("text",{x:58,y:R(m)+4,fontSize:13,textAnchor:"end",fill:Ze,children:wt(m)})]},`y${m}`)),e.jsx("text",{x:668/2,y:352,fontSize:14,textAnchor:"middle",fill:ge,children:o}),e.jsx("text",{x:16,y:322/2,fontSize:14,textAnchor:"middle",fill:ge,transform:`rotate(-90 16 ${322/2})`,children:n}),e.jsxs("g",{clipPath:`url(#${W})`,children:[t.map(m=>e.jsx("path",{d:X(m.pts),fill:"none",stroke:m.style.color,strokeWidth:2.2,strokeDasharray:m.style.dash},m.style.key)),a.pts.map(([m,v],F)=>e.jsx("circle",{cx:w(m),cy:R(v),r:4,fill:ge},`d${F}`)),(a.open??[]).map(([m,v],F)=>e.jsx("circle",{cx:w(m),cy:R(v),r:5,fill:"var(--mantine-color-body)",stroke:ge,strokeWidth:1.6},`o${F}`))]})]})})}function vt(t){const a=10**Math.floor(Math.log10(t)),o=t/a;return(o<1.5?1:o<3?2:o<7?5:10)*a}function wt(t){return t===0?"0":Math.abs(t)>=1e3||Math.abs(t)<.01?t.toExponential(0):String(Number(t.toPrecision(3)))}function Ve({items:t,dotLabel:a,openLabel:o}){return e.jsxs(Qe,{gap:14,wrap:"wrap",children:[e.jsxs(d,{size:"xs",children:[e.jsx(d,{span:!0,fw:700,children:"●"})," ",a]}),o&&e.jsxs(d,{size:"xs",children:[e.jsx(d,{span:!0,fw:700,children:"○"})," ",o]}),t.map(n=>e.jsxs(d,{size:"xs",children:[e.jsx(d,{span:!0,c:n.color,fw:700,children:n.dash?"╌╌":"——"})," ",n.label]},n.key))]})}function Tt({title:t,origin:a,originNote:o,children:n}){return e.jsxs(C,{px:"sm",py:"sm",style:{border:`1px solid ${xe}`,borderRadius:6,minWidth:0},children:[e.jsx(d,{size:"xs",c:"dimmed",fw:700,tt:"uppercase",mb:4,children:t}),e.jsx(C,{mb:8,children:e.jsx(jt,{of:a,note:o})}),e.jsx(ae,{gap:10,children:n})]})}function G({n:t,title:a,origin:o,originNote:n,children:r}){return e.jsxs(C,{p:"xs","data-example":t,style:{border:`1px solid ${xe}`,borderRadius:6,minWidth:0},children:[e.jsxs(nn,{order:5,children:["Example ",t,". ",a]}),e.jsx(C,{mt:4,mb:6,children:e.jsx(jt,{of:o,note:n})}),e.jsx(ae,{gap:8,children:r})]})}function ue({children:t}){return e.jsx(C,{style:{overflowX:"auto",maxWidth:"100%"},children:t})}function ne({busy:t,err:a,what:o}){return a?e.jsx(en,{color:"red",variant:"light",title:"the engine run did not finish",children:e.jsx(d,{size:"sm",style:{overflowWrap:"anywhere"},children:a})}):t?e.jsxs(Qe,{gap:8,wrap:"nowrap",children:[e.jsx(tn,{size:"xs"}),e.jsx(d,{size:"sm",c:"dimmed",children:o})]}):null}const On={NaCl:"NaCl",KCl:"KCl",CaCl2:"CaCl₂",Na2SO4:"Na₂SO₄"};function Vn(){const t=Ln(),[a,o]=j.useState(ye[0].id),n=hn(a),r=j.useMemo(()=>An(n),[n]),l=j.useMemo(()=>un(r),[r]),c=j.useMemo(()=>Mt(n,l),[n,l]),u=te(()=>ee(B,je(n,l,"Pitzer")),`P|${n.id}`,"choupoProps"),p=te(()=>ee(B,je(n,l,"eNRTL")),`E|${n.id}`,"choupoProps"),x=te(()=>ee(B,je(n,l,"Davies")),`D|${n.id}`,"choupoProps"),y=te(()=>ee(B,je(n,l,"DaviesPairs")),`DP|${n.id}`,"choupoProps"),g=j.useMemo(()=>qe(u.result,n,"Pitzer",l),[u.result,n,l]),_=j.useMemo(()=>qe(p.result,n,"eNRTL",l),[p.result,n,l]),S=j.useMemo(()=>ft(x.result,n,c,!1),[x.result,n,c]),z=j.useMemo(()=>ft(y.result,n,c,!0),[y.result,n,c]),K=j.useMemo(()=>xn(y.result,n,c),[y.result,n,c]),A=Ce(n,"Pitzer"),w=Ce(n,"eNRTL"),R=bt(A,r),P=bt(w,r),M=[{key:"pitzer",label:"Pitzer",style:t.pitzer,pts:g,inSample:R.inSample?`yes: ${R.why}`:`no: ${R.why}`,heldOut:R.heldOutRows},{key:"enrtl",label:"eNRTL",style:t.enrtl,pts:_,inSample:P.inSample?`yes: ${P.why}`:`no: ${P.why}`,heldOut:P.heldOutRows},{key:"davies",label:"Davies, free ions",style:t.davies,pts:S,inSample:"no: Davies has no fitted parameter",heldOut:!1},{key:"daviesPairs",label:"Davies + ion pairs",style:t.daviesPairs,pts:z,inSample:"no: the ion pairs' constants are the catalogue's",heldOut:!1}],Y=j.useMemo(()=>z.some(s=>{const f=S.find(b=>b.m===s.m);return f!==void 0&&Math.abs(s.gamma/f.gamma-1)>.005}),[S,z]),X=r.rows[r.rows.length-1].m,W=k(n,X),m=s=>s.index%4===3&&s.index!==0&&s.index!==r.rows.length-1,v=M.some(s=>s.heldOut),F=j.useMemo(()=>{const s=[];for(let f=0;f<=60;f++){const b=Math.sqrt(W)*f/60;s.push([b,-3*J*n.zc*n.za*b])}return s},[n,W]),oe=r.rows.map(s=>[Math.sqrt(k(n,s.m)),Math.log(s.gamma)]),Pt=Math.min(...oe.map(s=>s[1])),Et=Math.max(...oe.map(s=>s[1]),0),V=r.rows[0],Me=gt(n,V.m),Z=M.filter(s=>s.key!=="daviesPairs"||Y),nt=(s,f)=>({style:s.style,pts:s.pts.map(b=>[b.m,b[f]])}),kt={style:t.dh,pts:l.map(s=>[s,gt(n,s).gamma])},at=r.rows.map(s=>s.gamma),st=r.rows.map(s=>s.phi),it=Math.max(0,Math.min(...at)*.7),ot=Math.max(1.05,Math.max(...at)*1.25),At=Math.min(.5,Math.min(...st)-.1),Dt=Math.max(1.1,Math.max(...st)+.1),rt=s=>{const f=[],b=[];for(const N of r.rows)(v&&m(N)?b:f).push([N.m,N[s]]);return{closed:f,open:b}},lt=rt("gamma"),ct=rt("phi"),Ne=M.filter(s=>s.pts.some(f=>f.gamma>ot||f.gamma<it)).map(s=>s.label),ht=r.rows.map(s=>String(s.m)),[dt,$t]=j.useState("0.5"),T=ht.includes(dt)?Number(dt):r.rows[Math.min(4,r.rows.length-1)].m,H=r.rows.find(s=>s.m===T),D=k(n,T),mt=yt(n,T,H.phi),re=Ge(mt),we=s=>s.pts.find(f=>f.m===T),Q=s=>s===void 0?"—":E(100*(s-H.gamma)/H.gamma,2),[$,Te]=j.useState({ionicStrength:"0.1to0.5",severalSalts:!1,otherSolvent:!1,acidGases:!1}),q=wn($),ze=Ke(S,r,n,.1),Pe=Ke(S,r,n,.5),Ee=Ke(g,r,n,.5),ke=Je,[Ae,Lt]=j.useState(!1),De=te(Ae?()=>ee(B,Ye(ke,"Pitzer",He)):null,"R|Pitzer|MgSO4","choupoProps"),le=te(Ae?()=>ee(B,Ye(ke,"eNRTL",He)):null,"R|eNRTL|MgSO4","choupoProps"),ut=qe(De.result,ke,"Pitzer",He),pt=(le.log??"").split(`
`).map(s=>s.trim()).find(s=>/fatal error|no parameters/i.test(s))??null,Ot=u.busy||p.busy||x.busy||y.busy,L=$n(n),ce=L?vn(n,L,T):NaN,$e=bn(n,T),It=e.jsxs(ae,{gap:"sm","data-card":"bench",children:[e.jsxs(Tt,{title:"Salt and molality",origin:"assumption",originNote:"the salt and the molality of the worked examples are set here; every figure and example follows them",children:[e.jsxs(Qe,{gap:16,align:"flex-end",wrap:"wrap",children:[e.jsxs(C,{style:{flex:"1 1 320px"},children:[e.jsx(d,{size:"xs",mb:2,children:"salt"}),e.jsx(me,{fullWidth:!0,data:ye.map(s=>({value:s.id,label:On[s.id]??s.id})),value:a,onChange:o})]}),e.jsx(Yt,{label:"molality of the worked examples, mol/kg",data:ht,value:String(T),onChange:s=>{s&&$t(s)},allowDeselect:!1,style:{maxWidth:220}})]}),e.jsxs(d,{size:"sm",children:[n.label,": ",n.nuC," ",n.cation,e.jsx("sup",{children:n.zc>1?`${n.zc}+`:"+"})," and ",n.nuA," ",n.anion,e.jsx("sup",{children:n.za>1?`${n.za}−`:"−"})," per formula unit, so I = ",h(k(n,1),0)," m. Measured table: ",r.rows.length," rows from ",h(r.rows[0].m,2)," to ",h(X,2)," mol/kg (I up to ",h(W,2)," mol/kg)."]})]}),e.jsxs(Tt,{title:"Mean activity coefficient: four engine runs against the measured table",origin:["engine","page","reference"],originNote:"each model's γ± is computed by choupoProps in the browser; the Debye-Hückel curve, Davies' mean with ion pairs and every deviation are this chapter's arithmetic; the dots are the evaluated table",children:[e.jsxs(ae,{gap:4,children:[e.jsx(ne,{busy:u.busy,err:u.err,what:"Pitzer: engine run in progress"}),e.jsx(ne,{busy:p.busy,err:p.err,what:"eNRTL: engine run in progress"}),e.jsx(ne,{busy:x.busy,err:x.err,what:"Davies, free ions: speciation run in progress"}),e.jsx(ne,{busy:y.busy,err:y.err,what:"Davies with the catalogue's ion pairs: run in progress"})]}),e.jsx(Fe,{aria:"mean activity coefficient plot",logX:!0,x0:.001,x1:X*1.05,y0:it,y1:ot,xLabel:"m, mol/kg (log scale)",yLabel:"γ±",lines:[kt,...[...Z].reverse().map(s=>nt(s,"gamma"))],dots:{label:"measured",pts:lt.closed,open:lt.open}}),e.jsx(Ve,{items:[...Z.map(s=>s.style),t.dh],dotLabel:`measured: ${Ue(r)}`,openLabel:v?"a row the eNRTL regression held out":void 0}),!Ot&&Ne.length>0&&e.jsxs(d,{size:"xs",c:"dimmed",children:[Ne.join(" and ")," ",Ne.length===1?"leaves":"leave"," the frame, which is set by the measurements; the comparison table has the numbers. Davies is run only up to I = ",I," mol/kg."]})]})]}),Wt=e.jsxs(G,{n:1,title:"Limiting law against the measured table",origin:["page","reference"],originNote:"the line is this chapter's arithmetic with the engine's A_phi = 0.3915; the dots are the evaluated table",children:[e.jsx(Fe,{aria:"limiting law plot",logX:!1,x0:0,x1:Math.sqrt(W)*1.02,y0:Math.min(Pt,-3*J*n.zc*n.za*Math.sqrt(W))*1.05-.05,y1:Math.max(.1,Et+.1),xLabel:"√I, (mol/kg)^½",yLabel:"ln γ±",lines:[{style:t.dhAlone,pts:F}],dots:{label:"measured",pts:oe}}),e.jsx(Ve,{items:[t.dhAlone],dotLabel:`measured: ${Ue(r)}`}),e.jsxs(d,{size:"sm",children:["For ",n.label," the line is ln γ± = −3 × ",J," × |",n.zc," × ",n.za,"| × √I. At the first row of the table, m = ",h(V.m,2)," mol/kg (I = ",h(k(n,V.m),2)," mol/kg), it gives γ± = ",h(Me.gamma,4)," against the measured ",h(V.gamma,4),"(",E(100*(Me.gamma-V.gamma)/V.gamma,1),"), and φ = ",h(Me.phi,4)," against"," ",h(V.phi,4),". A straight line in √I is all the limit contains; the measured coefficient turns and, for most salts, rises again."]})]}),Le=we(M[2]),Oe=we(M[3]),Ht=e.jsxs(G,{n:2,title:`Davies' equation for ${n.label} at ${h(T,2)} mol/kg`,origin:["engine","page","reference"],originNote:"the free-ion and ion-pair rows are speciation runs of the engine; the equation row is this chapter's arithmetic with A = 0.51; the measured row is the evaluated table",children:[e.jsx(ue,{children:e.jsxs(i,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:520},children:[e.jsx(i.Thead,{children:e.jsxs(i.Tr,{children:[e.jsx(i.Th,{children:"from"}),e.jsx(i.Th,{children:"γ±"}),e.jsx(i.Th,{children:"δ against measured"})]})}),e.jsxs(i.Tbody,{children:[e.jsxs(i.Tr,{children:[e.jsxs(i.Td,{children:["measured, I = ",h(D,3)," mol/kg"]}),e.jsx(i.Td,{children:h(H.gamma,4)}),e.jsx(i.Td,{children:"—"})]}),e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:"equation of the section, A = 0.51"}),e.jsx(i.Td,{children:h($e,4)}),e.jsx(i.Td,{children:Q($e)})]}),e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:"engine, free ions"}),e.jsx(i.Td,{children:Le?h(Le.gamma,4):D>I?`not run above I = ${I}`:"—"}),e.jsx(i.Td,{children:Q(Le?.gamma)})]}),e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:"engine, with the catalogue's ion pairs"}),e.jsx(i.Td,{children:Oe?h(Oe.gamma,4):D>I?`not run above I = ${I}`:"—"}),e.jsx(i.Td,{children:Q(Oe?.gamma)})]})]})]})}),e.jsxs(d,{size:"sm",children:["With I = ",h(D,3)," mol/kg: √I/(1 + √I) − 0.3 I = ",h(Math.sqrt(D)/(1+Math.sqrt(D))-.3*D,4),", so log₁₀ γ± = −0.51 × |",n.zc," × ",n.za,"| × that = ",h(Math.log10($e),4),". The free-ion run of the engine evaluates the same equation through the speciation solver; the ion-pair run lets the catalogue's equilibria remove ions from solution.",Y?` Here the solver forms ${K.join(", ")}, and the stoichiometric mean γ± of that run is the chapter's arithmetic on the free-ion activities the engine wrote, ((a₊^ν₊ a₋^ν₋)/((ν₊m)^ν₊ (ν₋m)^ν₋))^(1/ν).`:K.length?` The solver forms ${K.join(", ")} only in traces: the runs with and without ion pairs agree to 0.5 % at every molality, and one Davies curve is drawn in the figure.`:" The catalogue holds no ion pair for these ions."," ","The osmotic coefficient of a Davies run is −ln a_w /(M_w ν m) with M_w = ",_e," kg/mol, from the engine's a_w.",n.id==="Na2SO4"&&Y?" For this salt Davies comes within a few per cent at low ionic strength only with the NaSO4− ion pair, which is chemistry the catalogue declares and Davies does not contain.":""]})]}),he=we(M[0]),qt=e.jsxs(G,{n:3,title:`Pitzer's equation for ${n.label} at ${h(T,2)} mol/kg`,origin:["engine","page","reference"],originNote:"the engine row is a choupoProps run; the equation row is this chapter's arithmetic on the 25 °C parameters of the catalogue record; the measured row is the evaluated table",children:[L?e.jsxs(d,{size:"sm",children:["Record ",se(n),".dat at 25 °C: β⁽⁰⁾ = ",L.beta0,", β⁽¹⁾ = ",L.beta1,", β⁽²⁾ = ",L.beta2," kg/mol, C",e.jsx("sup",{children:"φ"})," = ",L.Cphi," (kg/mol)², α₁ = ",L.alpha1,", α₂ = ",L.alpha2,"; A",e.jsx("sub",{children:"φ"})," = ",J," and b = 1.2. At m = ",h(T,2)," mol/kg, I = ",h(D,3)," mol/kg."]}):null,e.jsx(ue,{children:e.jsxs(i,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:520},children:[e.jsx(i.Thead,{children:e.jsxs(i.Tr,{children:[e.jsx(i.Th,{children:"from"}),e.jsx(i.Th,{children:"γ±"}),e.jsx(i.Th,{children:"δ against measured"})]})}),e.jsxs(i.Tbody,{children:[e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:"measured"}),e.jsx(i.Td,{children:h(H.gamma,4)}),e.jsx(i.Td,{children:"—"})]}),e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:"equation of the section, parameters of the record"}),e.jsx(i.Td,{children:h(ce,4)}),e.jsx(i.Td,{children:Q(ce)})]}),e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:"engine"}),e.jsx(i.Td,{children:he?h(he.gamma,4):"—"}),e.jsx(i.Td,{children:Q(he?.gamma)})]})]})]})}),e.jsxs(d,{size:"sm",children:["The equation row and the engine row evaluate one relation with one set of parameters; their difference is",he&&Number.isFinite(ce)?` ${E(100*(he.gamma-ce)/ce,3)}`:" —",". The difference from the measured row is the quality of the fit of the record."]})]}),de=we(M[1]),Gt=e.jsxs(G,{n:4,title:`eNRTL for ${n.label} at ${h(T,2)} mol/kg`,origin:["engine","reference"],originNote:"the eNRTL value is a choupoProps run; the measured value is the evaluated table; the record lines are the catalogue's files as bundled",children:[e.jsxs(d,{size:"sm",children:["Engine: γ± = ",de?h(de.gamma,4):"—"," (",Q(de?.gamma)," against the measured ",h(H.gamma,4),"), φ = ",de?h(de.phi,4):"—"," against ",h(H.phi,4),"."," ","In-sample: ",P.inSample?"yes":"no",", ",P.why,"."]}),w&&e.jsxs(d,{size:"xs",c:"dimmed",style:{overflowWrap:"anywhere"},children:[w.file,': source "',w.source,'"']})]}),Bt=e.jsxs(G,{n:5,title:`Models against the whole table of ${n.label}`,origin:["engine","page","reference"],originNote:"each model's γ± and φ is computed by choupoProps; Davies' φ, the mean with ion pairs and every deviation are this chapter's arithmetic; the dots are the evaluated table",children:[e.jsx(Fe,{aria:"osmotic coefficient plot",logX:!0,x0:.001,x1:X*1.05,y0:At,y1:Dt,xLabel:"m, mol/kg (log scale)",yLabel:"φ",lines:[...Z].reverse().map(s=>nt(s,"phi")),dots:{label:"measured",pts:ct.closed,open:ct.open}}),e.jsx(Ve,{items:Z.map(s=>s.style),dotLabel:`measured: ${Ue(r)}`,openLabel:v?"a row the eNRTL regression held out":void 0}),e.jsx(ue,{children:e.jsxs(i,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:720},children:[e.jsx(i.Thead,{children:e.jsxs(i.Tr,{children:[e.jsx(i.Th,{children:"model"}),e.jsx(i.Th,{children:"γ±: mean |δ|"}),e.jsx(i.Th,{children:"γ±: worst δ (at m)"}),e.jsx(i.Th,{children:"φ: mean |δ|"}),e.jsx(i.Th,{children:"φ: worst δ"}),e.jsx(i.Th,{children:"held-out rows: mean |δ γ±|"}),e.jsx(i.Th,{children:"fitted to this table"})]})}),e.jsx(i.Tbody,{children:Z.map(s=>{const f=Be(s.pts,r,"gamma"),b=Be(s.pts,r,"phi"),N=s.heldOut?Be(s.pts,r,"gamma",m):null,Ie=s.key==="pitzer"?A:s.key==="enrtl"?w:null;return e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:e.jsx(d,{span:!0,size:"xs",c:s.style.color,fw:700,children:s.label})}),e.jsx(i.Td,{children:f?`${h(f.aadPct,2)} % (${f.n} rows)`:"—"}),e.jsx(i.Td,{children:f?`${E(f.worstSigned)} (${h(f.worstM,2)})`:"—"}),e.jsx(i.Td,{children:b?`${h(b.aadPct,2)} %`:"—"}),e.jsx(i.Td,{children:b?`${E(b.worstSigned)} (${h(b.worstM,2)})`:"—"}),e.jsx(i.Td,{children:N?`${h(N.aadPct,2)} % (${N.n} rows)`:"—"}),e.jsxs(i.Td,{children:[e.jsx(Xt,{size:"xs",variant:"light",color:s.inSample.startsWith("yes")?"yellow":"gray",children:s.inSample.startsWith("yes")?"in-sample":"not regressed in this tree"})," ",e.jsx(d,{span:!0,size:"xs",children:s.inSample.replace(/^(yes|no): /,"")}),Ie&&e.jsxs(d,{size:"xs",c:"dimmed",style:{overflowWrap:"anywhere"},children:[Ie.file,': source "',Ie.source,'"']})]})]},s.key)})})]})}),e.jsxs(d,{size:"xs",c:"dimmed",children:["δ = 100 (model − measured)/measured at each row of the table; every model was run at exactly those molalities. Davies is compared on the rows with I ≤ ",I," mol/kg. A model marked in-sample was regressed to this table: its δ shows that the fit worked.",v?" The held-out rows were left out of that regression (every fourth row); they are interleaved points of the same source and cannot contradict it.":""]}),e.jsxs("details",{children:[e.jsx("summary",{style:{cursor:"pointer"},children:e.jsx(d,{span:!0,size:"xs",children:"Declaration passed to the engine for Pitzer and eNRTL"})}),e.jsx(Zt,{block:!0,fz:"xs",style:{overflowX:"auto"},children:Rt(n,"Pitzer")}),e.jsxs(d,{size:"xs",mt:4,children:["eNRTL: the same file with ",e.jsx(d,{span:!0,ff:"monospace",size:"xs",children:"model eNRTL;"}),". Davies: a ",e.jsx(d,{span:!0,ff:"monospace",size:"xs",children:"speciate"})," operation with"," ",e.jsx(d,{span:!0,ff:"monospace",size:"xs",children:"activityModel davies;"})," on an aqueous surface declaring"," ",e.jsx(d,{span:!0,ff:"monospace",size:"xs",children:"model Davies;"}),"."]})]})]}),Kt=e.jsxs(G,{n:6,title:`Osmotic pressure of ${n.label} at ${h(T,2)} mol/kg`,origin:["engine","page","assumption"],originNote:"a_w comes from each engine run; Π from a_w is this chapter's arithmetic; the molality is set in the bench",children:[e.jsx(ue,{children:e.jsxs(i,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:340},children:[e.jsx(i.Thead,{children:e.jsxs(i.Tr,{children:[e.jsx(i.Th,{children:"from"}),e.jsx(i.Th,{children:"a_w"}),e.jsx(i.Th,{children:"Π, bar"}),e.jsx(i.Th,{children:"against measured"})]})}),e.jsxs(i.Tbody,{children:[e.jsxs(i.Tr,{children:[e.jsxs(i.Td,{children:["measured, φ = ",h(H.phi,4)]}),e.jsx(i.Td,{children:h(mt,6)}),e.jsx(i.Td,{children:h(re,2)}),e.jsx(i.Td,{children:"—"})]}),(()=>{const s=yt(n,T,1),f=Ge(s);return e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:"ideal, φ = 1"}),e.jsx(i.Td,{children:h(s,6)}),e.jsx(i.Td,{children:h(f,2)}),e.jsx(i.Td,{children:E(100*(f-re)/re,1)})]})})(),Z.map(s=>{const f=s.pts.find(N=>N.m===T),b=f?Ge(f.aw):NaN;return e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:e.jsx(d,{span:!0,size:"xs",c:s.style.color,fw:700,children:s.label})}),e.jsx(i.Td,{children:f?h(f.aw,6):s.key.startsWith("davies")&&D>I?`not run above I = ${I}`:"—"}),e.jsx(i.Td,{children:f?h(b,2):"—"}),e.jsx(i.Td,{children:f?E(100*(b-re)/re,1):"—"})]},s.key)})]})]})}),e.jsxs(d,{size:"xs",c:"dimmed",children:["The a_w of the models are the engine's; the a_w of the measured row is computed from the table's φ by ln a_w = −ν m M_w φ with ν = ",Re(n)," and M_w = ",_e," kg/mol; the ideal row is φ = 1, van 't Hoff's law in its molality form (molar volume of pure water, not the molarity of the solution). Π = −(R T / V̄_w) ln a_w with R = ",_t," J/(mol K), T = ",ie," K and V̄_w = ",(Ct*1e5).toFixed(3)," × 10⁻⁵ m³/mol, the engine's molar volume of water at 25 °C; 1 bar = 10⁵ Pa."]})]}),Ft=e.jsxs(G,{n:7,title:"Model declared for a solution of given composition",origin:["engine","page","assumption"],originNote:"the four facts are inputs; the deviations quoted are this chapter's arithmetic on the engine runs of the bench",children:[e.jsxs(ae,{gap:8,children:[e.jsxs(C,{children:[e.jsx(d,{size:"sm",fw:500,mb:4,children:"Dissolved NH₃, CO₂ or H₂S present"}),e.jsx(me,{size:"xs",data:["no","yes"],value:$.acidGases?"yes":"no",onChange:s=>Te({...$,acidGases:s==="yes"})})]}),e.jsxs(C,{children:[e.jsx(d,{size:"sm",fw:500,mb:4,children:"Solvent besides water present (an alcohol, a glycol)"}),e.jsx(me,{size:"xs",data:["no","yes"],value:$.otherSolvent?"yes":"no",onChange:s=>Te({...$,otherSolvent:s==="yes"})})]}),e.jsxs(C,{children:[e.jsx(d,{size:"sm",fw:500,mb:4,children:"More than one salt present"}),e.jsx(me,{size:"xs",data:["no","yes"],value:$.severalSalts?"yes":"no",onChange:s=>Te({...$,severalSalts:s==="yes"})})]}),e.jsxs(C,{children:[e.jsx(d,{size:"sm",fw:500,mb:4,children:"Highest ionic strength reached, mol/kg"}),e.jsx(me,{size:"xs",data:[{value:"below0.1",label:"below 0.1"},{value:"0.1to0.5",label:"0.1 to 0.5"},{value:"above0.5",label:"above 0.5"}],value:$.ionicStrength,onChange:s=>Te({...$,ionicStrength:s})})]})]}),e.jsxs(C,{px:"sm",py:"xs",style:{borderLeft:`3px solid ${pe("info")}`},children:[e.jsxs(d,{size:"sm",fw:700,children:["Model: ",q.model==="pitzer"?"Pitzer":q.model==="davies"?"Davies":q.model==="pitzerHMW"?"pitzerHMW":q.model==="eNRTL"?"eNRTL":"edwardsPitzer"]}),e.jsx(d,{size:"xs",ff:"monospace",style:{overflowWrap:"anywhere"},children:q.declare}),e.jsx(ae,{gap:2,mt:4,children:q.because.map(s=>e.jsx(d,{size:"sm",children:s},s))}),q.seeTool&&e.jsxs(d,{size:"xs",c:"dimmed",mt:4,children:["Related EduTool: ",e.jsx(d,{span:!0,ff:"monospace",size:"xs",children:q.seeTool}),"."]})]}),e.jsxs(d,{size:"sm",children:["Measured on ",n.label,": Davies on free ions is"," ",ze?`${E(ze.pct,1)} from the table at I = ${h(ze.I,2)}`:"not yet run",Pe?` and ${E(Pe.pct,1)} at I = ${h(Pe.I,2)} mol/kg`:"","; Pitzer is"," ",Ee?`${E(Ee.pct,2)} at I = ${h(Ee.I,2)}`:"not yet run","."]})]}),Vt=e.jsxs(G,{n:8,title:"MgSO₄ under Pitzer and under eNRTL",origin:["engine","reference"],originNote:"two runs of choupoProps; the record list is the catalogue's files as bundled",children:[!Ae&&e.jsx(Qt,{size:"xs",variant:"default","data-engine-run":"electrolyteModels-MgSO4",onClick:()=>Lt(!0),style:{alignSelf:"flex-start"},children:"Engine run: MgSO₄ under Pitzer and under eNRTL"}),e.jsx(ne,{busy:De.busy,err:null,what:"Pitzer on MgSO4: engine run in progress"}),e.jsx(ne,{busy:le.busy,err:null,what:"eNRTL on MgSO4: engine run in progress"}),e.jsxs(C,{children:[e.jsx(d,{size:"sm",fw:700,children:"Pitzer"}),e.jsx(d,{size:"sm",children:ut.length?ut.map(s=>`γ± = ${h(s.gamma,4)} at ${s.m} mol/kg`).join("; "):De.err??"—"})]}),e.jsxs(C,{children:[e.jsx(d,{size:"sm",fw:700,children:"eNRTL"}),le.err||pt?e.jsx(d,{size:"xs",ff:"monospace",c:"red",style:{overflowWrap:"anywhere"},children:pt??le.err}):e.jsx(d,{size:"sm",children:le.result?"an answer: the catalogue now holds an eNRTL record for Mg-SO4":"—"})]}),e.jsx(d,{size:"xs",c:"dimmed",children:"The tree holds no MgSO4 table, so the Pitzer values are compared with nothing; one model answers and the other refuses, naming the file it searched for."}),e.jsx(ue,{children:e.jsxs(i,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:300},children:[e.jsx(i.Thead,{children:e.jsxs(i.Tr,{children:[e.jsx(i.Th,{children:"salt"}),e.jsx(i.Th,{children:"Pitzer record"}),e.jsx(i.Th,{children:"eNRTL record"})]})}),e.jsx(i.Tbody,{children:[...ye,Je].map(s=>{const f=Ce(s,"Pitzer"),b=Ce(s,"eNRTL");return e.jsxs(i.Tr,{children:[e.jsx(i.Td,{children:s.id}),e.jsx(i.Td,{children:f?`${se(s)}.dat`:"none"}),e.jsx(i.Td,{children:b?`${se(s)}.dat`:e.jsx(d,{span:!0,size:"xs",c:"red",children:"none"})})]},s.id)})})]})})]}),O=s=>({kind:"bench",node:s}),U=(s,f,...b)=>({id:s,title:We.find(N=>N.n===f).title,pieces:[{kind:"step",n:f},...b]}),Ut=[{id:"limiting-law",title:We[0].title,pieces:[O(It),{kind:"step",n:1},O(Wt)]},U("davies",2,O(Ht)),U("pitzer",3,O(qt)),U("enrtl",4,O(Gt)),U("comparison",5,O(Bt)),U("osmotic-pressure",6,O(Kt)),U("selection",7,O(Ft)),U("pair-records",8,O(Vt))],Jt={form:"handbook",title:"Activity models for aqueous electrolytes",question:cn,steps:We,quiz:ln,limits:rn,blocks:Ut};return e.jsx(on,{tool:"electrolyte-models",doc:Jt})}function Ue(t){const a=(/^(.*?),\s*(?:Osmotic|Evaluated)/.exec(t.source)?.[1]??t.source).replace(/\b[A-Z]\.\s*(?:-?[A-Z]\.\s*)*/g,"").replace(/\s+/g," ").trim(),o=/\((\d{4})\)/.exec(t.source)?.[1]??"";return`${a} (${o}), ${t.location.split(",")[0]}`}export{Vn as ElectrolyteModelsTool,Vn as default,Ue as tableCite};
