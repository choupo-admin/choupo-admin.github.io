import{fp as en,fo as tn,hZ as T,ge as te,gT as e,bi as se,Q as nt,f as C,bo as h,bc as ue,bd as nn,bl as o,d as an,r as sn,gO as fe,g as on,b as rn,am as ln,bs as cn}from"./index-B4uNpJ67.js";import{u as ne}from"./methodRun-DHX3iqhm.js";import{a as dn,_ as hn}from"./Na-Cl-B9wDceZj.js";import{a as Rt}from"./origin-DWi0L9Qp.js";import{L as mn}from"./lessonDocument-BBuyaLN_.js";import{c as Be,E as pn,b as un,a as fn}from"./electrolyteModelsLesson-BZDIpZQJ.js";const ge=(t,a,i,n,r,l,c,p)=>({id:t,label:a,cation:i,anion:n,zc:r,za:l,nuC:c,nuA:p}),xe=[ge("NaCl","NaCl (1-1)","Na","Cl",1,1,1,1),ge("KCl","KCl (1-1)","K","Cl",1,1,1,1),ge("CaCl2","CaCl2 (2-1)","Ca","Cl",2,1,1,2),ge("Na2SO4","Na2SO4 (1-2)","Na","SO4",1,2,2,1)],Ye=ge("MgSO4","MgSO4 (2-2)","Mg","SO4",2,2,1,1),Ve=[.1,.5,1],gn=t=>xe.find(a=>a.id===t)??(t==="MgSO4"?Ye:xe[0]),ze=t=>t.nuC+t.nuA,k=(t,a)=>.5*a*(t.nuC*t.zc*t.zc+t.nuA*t.za*t.za),Z=.3915,Me=.018015,Mt=1807e-8,Nt=8.314462618,oe=298.15,yn=t=>t.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,"");function xn(t,a,i){const n=yn(i),l=[...(/\bcolumns\s*\(([\s\S]*?)\)\s*;/.exec(n)?.[1]??"").matchAll(/name\s+(\w+)\s*;/g)].map(y=>y[1]);if(l.join(",")!=="m,gamma,phi")throw new Error(`${a}: columns are (${l.join(" ")}), the page reads (m gamma phi)`);const c=Number(/\btemperature\s+([-0-9.eE]+)\s*;/.exec(n)?.[1]);if(c!==oe)throw new Error(`${a}: temperature ${c}, the page works at ${oe} K`);const p=/\bdata\s*\(([\s\S]*?)\)\s*;/.exec(n)?.[1];if(!p)throw new Error(`${a}: no data ( ... ); block`);const u=p.trim().split(/\s+/).map(Number);if(u.length%3!==0||u.some(y=>!Number.isFinite(y)))throw new Error(`${a}: the data block is not rows of three numbers`);const x=[];for(let y=0;y<u.length;y+=3)x.push({m:u[y],gamma:u[y+1],phi:u[y+2],index:y/3});const g=y=>new RegExp(`\\b${y}\\s+"([^"]*)"\\s*;`).exec(i)?.[1]??"";return{salt:t,file:a,source:g("source"),doi:g("doi"),location:g("location"),rows:x}}function bn(t,a=24){const i=t.rows[t.rows.length-1].m,n=.001,r=new Set(t.rows.map(l=>l.m));for(let l=0;l<a;l++)r.add(Number((n*Math.pow(i/n,l/(a-1))).toPrecision(4)));return[...r].sort((l,c)=>l-c)}const K="electrolyteModels",be=(t,a)=>`${t.id}_${a}`,at=(t,a)=>`em_${t}_${a}`,ve=(t,a)=>`em_${t}_${a}.csv`,Ne=t=>t.toPrecision(10).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"");function Et(t){return["application   choupoProps;",`description   "Choosing an electrolyte model EduTool: ${t}";`,"verbosity     0;",""].join(`
`)}function zt(t,a){return["recordType    thermophysicalPropertySystem;","schemaVersion 1;","",`components    ( water ${t.id} );`,"","equilibrium","{","    formulation electrolyteGammaPhi;",`    aqueous { activityModel { model ${a}; } compositionBasis molality; }`,"    vapour  { fugacityModel idealGas; }","}","","caloric","{","    energyBasis elementsDatum;","    aqueous { enthalpyRoute ionicReferencePlusExcess; }","    vapour  { enthalpyRoute idealGasCp; }","}",""].join(`
`)}const vn=["recordType    thermophysicalPropertySystem;","schemaVersion 1;","","components    ( water );","","aqueousProperties","{","    activityCoefficients { model Davies; referenceBasis aqueousMolality; }","}",""].join(`
`);function Ze(t,a,i){const n=be(t,a),r=i.map((l,c)=>`    { name ${at(n,c)}; type electrolyteActivity; temperature ${oe}; molality { from ${Ne(l)}; to ${Ne(l)}; n 2; } output { file ${ve(n,c)}; } }`);return{[`${K}.cho`]:"","system/controlDict":Et(`${a}, ${t.id}, ${i.length} molalities at 25 C`),"system/propsDict":`operations
(
${r.join(`
`)}
);
`,"constant/thermoPhysPropDict":zt(t,a)}}const I=2,Pt=(t,a)=>a.filter(i=>k(t,i)<=I+1e-12);function wn(t,a,i){const n=be(t,i?"DaviesPairs":"Davies"),r=c=>`analyticalTotals { ${t.cation} ${Ne(t.nuC*c)} mol/kg; ${t.anion} ${Ne(t.nuA*c)} mol/kg; }`,l=a.map((c,p)=>`    { name ${at(n,p)}; type speciate; activityModel davies; temperature ${oe}; ${r(c)} pH 7.0; `+(i?"":'networkScope restricted; network ( water-dissociation ); reason "EduTool: one fully dissociated salt, no ion pair -- Davies on free ions only"; ')+`diagMeanIonic ( { cation ${t.cation}; anion ${t.anion}; } ); output { file ${ve(n,p)}; } }`);return{[`${K}.cho`]:"","system/controlDict":Et(`Davies ${i?"with the catalogue's ion pairs":"on free ions"}, ${t.id}, ${a.length} molalities at 25 C`),"system/propsDict":`operations
(
${l.join(`
`)}
);
`,"constant/thermoPhysPropDict":vn}}function Ce(t,a,i){return i==="Davies"||i==="DaviesPairs"?wn(t,Pt(t,a),i==="DaviesPairs"):Ze(t,i,a)}function Tn(t){if(!t)return null;const a=t.trim().split(/\r?\n/);if(a.length<2)return null;const i=a[0].split(",").map(l=>l.trim()),n=a[1].split(",").map(l=>Number(l)),r={};return i.forEach((l,c)=>{r[l]=n[c]}),r}function st(t,a){const i=t.csvFiles??{};if(i[a]!==void 0)return i[a];const n=Object.keys(i).find(r=>r===a||r.endsWith(`/${a}`));return n?i[n]:void 0}function Fe(t,a,i,n){if(!t)return[];const r=be(a,i),l=[];return n.forEach((c,p)=>{const u=Tn(st(t,ve(r,p)));if(!u)return;const x={m:c,gamma:u.gamma_pm,phi:u.phi,aw:u.a_w};[x.gamma,x.phi,x.aw].every(Number.isFinite)&&Math.abs(u.m-c)<=1e-9*Math.max(1,c)&&l.push(x)}),l}function bt(t,a,i,n){const r=[];if(!t)return r;const l=be(a,n?"DaviesPairs":"Davies"),c=new Map((t.operationResults??[]).map(u=>[u.name,u.diagnostics])),p=ze(a);return i.forEach((u,x)=>{const g=c.get(at(l,x)),y=g?.aw;if(!g||!Number.isFinite(y))return;const j=-Math.log(y)/(Me*p*u);if(!n){const _=g[`gamma_pm_${a.cation}_${a.anion}`];Number.isFinite(_)&&r.push({m:u,gamma:_,aw:y,phi:j});return}const M=Cn(st(t,ve(l,x))),P=M[a.cation],B=M[a.anion];if(!Number.isFinite(P)||!Number.isFinite(B))return;const re=Math.pow(Math.pow(P,a.nuC)*Math.pow(B,a.nuA)/(Math.pow(a.nuC*u,a.nuC)*Math.pow(a.nuA*u,a.nuA)),1/p);r.push({m:u,gamma:re,aw:y,phi:j})}),r}function Cn(t){const a={};if(!t)return a;const i=t.trim().split(/\r?\n/),n=i[0].split(",").map(c=>c.trim()),r=n.indexOf("species"),l=n.indexOf("activity");if(r<0||l<0)return a;for(const c of i.slice(1)){const p=c.split(",");p[r]&&(a[p[r].trim()]=Number(p[l]))}return a}function jn(t,a,i){if(!t||i.length===0)return[];const n=st(t,ve(be(a,"DaviesPairs"),i.length-1));if(!n)return[];const r=new Set([a.cation,a.anion,"H","OH","water","H2O"]);return n.trim().split(/\r?\n/).slice(1).map(l=>l.split(",")[0].trim()).filter(l=>l&&!r.has(l))}function vt(t,a){const i=Math.sqrt(k(t,a)),n=t.zc*t.za;return{gamma:Math.exp(-3*Z*n*i),phi:1-Z*n*i}}function _n(t,a){const i=k(t,a),n=Math.sqrt(i);return Math.pow(10,-.51*t.zc*t.za*(n/(1+n)-.3*i))}function Sn(t,a,i){const n=k(t,i),r=Math.sqrt(n),l=1.2,c=ze(t),p=-Z*(r/(1+l*r)+2/l*Math.log(1+l*r)),u=(y,j)=>{if(j===0)return 0;const M=y*y*n,P=y*r;return 2*j/M*(1-(1+P-.5*M)*Math.exp(-P))},x=2*a.beta0+u(a.alpha1,a.beta1)+u(a.alpha2,a.beta2),g=1.5*a.Cphi;return Math.exp(t.zc*t.za*p+i*(2*t.nuC*t.nuA/c)*x+i*i*(2*Math.pow(t.nuC*t.nuA,1.5)/c)*g)}const wt=(t,a,i)=>Math.exp(-i*ze(t)*a*Me),Ue=(t,a=oe,i=Mt)=>-Nt*a/i*Math.log(t)/1e5,kt=(t,a)=>100*(t-a)/a;function Je(t,a,i,n=()=>!0){const r=new Map(t.map(g=>[g.m,g]));let l=0,c=0,p=-1,u=NaN,x=NaN;for(const g of a.rows){if(!n(g))continue;const y=r.get(g.m);if(!y)continue;const j=kt(y[i],g[i]);l++,c+=Math.abs(j),Math.abs(j)>p&&(p=Math.abs(j),u=j,x=g.m)}return l?{n:l,aadPct:c/l,maxPct:p,worstSigned:u,worstM:x}:null}function Xe(t,a,i,n){const r=new Map(t.map(c=>[c.m,c]));let l=null;for(const c of a.rows){const p=r.get(c.m);if(!p)continue;const u=k(i,c.m);(!l||Math.abs(Math.log(u/n))<Math.abs(Math.log(l.I/n)))&&(l={m:c.m,I:u,pct:kt(p.gamma,c.gamma)})}return l}function Rn(t){return t.acidGases?{model:"edwardsPitzer",declare:"activityModel edwardsPitzer; (speciate) or model EdwardsPitzer; (aqueousProperties)",because:["NH3, CO2 and H2S dissolve partly as neutral molecules, and a neutral solute is salted out by the ions around it.  Davies gives a neutral species a coefficient of exactly 1 at every ionic strength, so it cannot express that.","The Edwards-Maurer-Newman-Prausnitz truncation of Pitzer's expansion carries molecule-ion terms and was built for these volatile weak electrolytes."],seeTool:"sour-water"}:t.otherSolvent?{model:"eNRTL",declare:"a mixed-solvent eNRTL declaration (Theory Guide, eNRTL with a second solvent)",because:["eNRTL is a local-composition model: the solvent is a species with its own interaction parameters, so a second solvent is a second set of pairs, not a new model.","Pitzer's virial coefficients are fitted in water; nothing in them says what an ethanol-water solvent does.","The mixed-solvent route is not compared with measurements on this page."]}:t.severalSalts?{model:"pitzerHMW",declare:"activityModel pitzerHMW; (speciate)",because:["With two salts the ions of one meet the ions of the other: Pitzer's mixing parameters theta and psi carry that, and the Harvie-Moller-Weare assembly sums them with the single-salt binaries.","Its binaries are the same records as single-salt Pitzer: on one salt the two agree to round-off."],seeTool:"salt-mixing"}:t.ionicStrength==="below0.1"?{model:"davies",declare:"activityModel davies; (speciate) or model Davies; (aqueousProperties)",because:["Below about I = 0.1 mol/kg the charge of an ion decides almost all of its non-ideality, and Davies needs no parameter beyond the charge.","Pitzer is equally valid there, and is the alternative when its pair record exists and the solution may concentrate."]}:{model:"pitzer",declare:"aqueous { activityModel { model Pitzer; } } (formulation electrolyteGammaPhi)",because:["Above I = 0.1 mol/kg the specific short-range interactions of each ion pair matter, and Davies does not carry them; Pitzer's binary coefficients do.","Its coefficients are fitted to each salt's own measurements; the catalogue holds one record per cation-anion pair (the section on pair records lists where they are kept).","eNRTL is the alternative where a Pitzer pair is missing and an eNRTL pair exists."]}}const Mn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation Ca; anion Cl; }

parameters
{
    beta0 0.3159;
    beta1 1.614;
    beta2 -1.13;
    Cphi 0.00014;
    alpha1 2.0;
    alpha2 12.0;
    dbeta0_dT -0.0001725;
    dbeta1_dT 0.0039;
    lphiValidityMax 0.1;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";

provenance
{
    origin        literature;
    source        "25 C values: see the record's source line; temperature slopes: Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337 (Thermodynamics of Electrolytes X), Table II, p. 333: CaCl2, printed (4/3)dbeta/dT x1e3 = -0.230 and 5.20, DIVIDED by 4/3; the paper gives no dCphi/dT";
    method        "slopes transcribed from the paper's table page image (200 dpi); no calculation beyond the stated division";
    fitBasis      inSample;   // the paper's own calorimetric fit
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.0; max 0.1; }   // mol/kg: the paper's max m for the SLOPES
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters) -- DILUTE ONLY: the paper's data stop at 0.1 mol/kg and give no dCphi/dT, so Cphi stays at its 25 C value at every T; above 0.1 mol/kg the slopes are an extrapolation in molality.";
    }
}
`,Nn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation Mg; anion SO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.2135;
    beta1 3.367;
    beta2 -32.45;
    Cphi 0.02875;
    alpha1 1.4;
    alpha2 12.0;
    dbeta0_dT -0.00069;
    dbeta1_dT 0.0153;
    dbeta2_dT -0.253;
    dCphi_dT 0.000523;
    lphiValidityMax 2.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";

provenance
{
    origin        literature;
    source        "25 C values: see the record's source line; temperature slopes: Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337 (Thermodynamics of Electrolytes X), Table III, p. 334: MgSO4, printed x1e3, x1e2, x10 (beta2), x1e3 (as printed); alpha1 = 1.4 as this record";
    method        "slopes transcribed from the paper's table page image (200 dpi); no calculation beyond the stated division";
    fitBasis      inSample;   // the paper's own calorimetric fit
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.0; max 2.0; }   // mol/kg: the paper's max m for the SLOPES
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters) -- The 25 C set of this record (0.2135, 3.367, -32.45, 0.02875, alpha1 1.4) is the 2-2 sulfate set the paper's alpha1 = 1.4 footnote prescribes.";
    }
}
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
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation Na; anion SO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.0273;
    beta1 0.956;
    beta2 0.0;
    Cphi 0.003418;
    alpha1 2.0;
    alpha2 12.0;
    dbeta0_dT 0.002367;
    dbeta1_dT 0.0056325;
    dCphi_dT -0.000487904;
    lphiValidityMax 3.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";

provenance
{
    origin        literature;
    source        "25 C values: see the record's source line; temperature slopes: Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337 (Thermodynamics of Electrolytes X), Table II, p. 333: Na2SO4, printed 3.156, 7.51 (x1e3, times 4/3) and -9.20 (x1e4, times 2^(5/2)/3), DIVIDED here";
    method        "slopes transcribed from the paper's table page image (200 dpi); no calculation beyond the stated division";
    fitBasis      inSample;   // the paper's own calorimetric fit
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.0; max 3.0; }   // mol/kg: the paper's max m for the SLOPES
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters)";
    }
}
`,zn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Pn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,kn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Dn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,An=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,$n=`/*--------------------------------*- Choupo -*--------------------------------*\\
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

`,Ln=`/*--------------------------------*- Choupo -*--------------------------------*\\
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

`,On=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ee=Object.assign({"../../../../data/curation/electrolytes/Ca-Cl/constant/experiments/Ca-Cl.dat":zn,"../../../../data/curation/electrolytes/K-Cl/constant/experiments/K-Cl.dat":Pn,"../../../../data/curation/electrolytes/Na-Cl/constant/experiments/Na-Cl.dat":kn,"../../../../data/curation/electrolytes/Na-SO4/constant/experiments/Na-SO4.dat":Dn}),In=Object.assign({"../../../../data/standards/parameters/eNRTL/Ca-Cl.dat":An,"../../../../data/standards/parameters/eNRTL/K-Cl.dat":$n,"../../../../data/standards/parameters/eNRTL/Na-Cl.dat":Ln,"../../../../data/standards/parameters/eNRTL/Na-SO4.dat":On}),Qe=Object.assign({"../../../../data/standards/parameters/Pitzer/pairs/Ca-Cl.dat":Mn,"../../../../data/standards/parameters/Pitzer/pairs/K-Cl.dat":hn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-SO4.dat":Nn,"../../../../data/standards/parameters/Pitzer/pairs/Na-Cl.dat":dn,"../../../../data/standards/parameters/Pitzer/pairs/Na-SO4.dat":En}),it=t=>t.replace(/^(\.\.\/)+/,""),G=t=>`${t.cation}-${t.anion}`;function Dt(t){const a=G(t),i=Object.keys(Ee).find(n=>n.endsWith(`/${a}/constant/experiments/${a}.dat`));if(!i)throw new Error(`electrolyteModelsData: no measured table bundled for ${a}`);return xn(t.id,it(i),Ee[i])}function Wn(t){const a=G(t),i=Object.keys(Ee).find(n=>n.endsWith(`/${a}/constant/experiments/${a}.dat`));if(!i)throw new Error(`electrolyteModelsData: no measured table bundled for ${a}`);return Ee[i]}const Tt=Object.assign({"../../../../tutorials/props/electrolyte/bromley_gamma_hamer_wu/constant/experiments/goldberg_nuttall_1978_CaCl2.dat":tn,"../../../../tutorials/props/electrolyte/bromley_gamma_hamer_wu/constant/experiments/hamer_wu_1972.dat":en});function Xn(t){const a=i=>{const n=Object.keys(Tt).find(r=>r.endsWith(`/${i}`));if(!n)throw new Error(`electrolyteModelsData: ${i} is not bundled`);return[it(n),Tt[n]]};if(t.id==="NaCl"||t.id==="KCl"){const[i,n]=a("hamer_wu_1972.dat");return{file:i,raw:n,series:t.id==="NaCl"?"nacl":"kcl",source:"Hamer and Wu (1972)"}}if(t.id==="CaCl2"){const[i,n]=a("goldberg_nuttall_1978_CaCl2.dat");return{file:i,raw:n,source:"Goldberg and Nuttall (1978)"}}return{file:`${At(Dt(t))}/constant/experiments/${G(t)}.dat`,raw:Wn(t),source:"Goldberg (1981)"}}const At=t=>t.file.replace(/\/constant\/experiments\/[^/]+$/,"");function je(t,a){const i=a==="eNRTL"?In:Qe,n=G(t),r=Object.keys(i).find(p=>p.endsWith(`/${n}.dat`));if(!r)return null;const l=i[r].replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,""),c=p=>new RegExp(`\\b${p}\\s+"([^"]*)"\\s*;`).exec(l)?.[1]??"";return{model:a,file:it(r),source:c("source"),fittedInCase:c("fittedInCase")}}function Ct(t,a){if(!t)return{inSample:!1,heldOutRows:!1,why:"no record"};if(t.fittedInCase&&t.fittedInCase===At(a))return{inSample:!0,heldOutRows:!0,why:`regressed in ${t.fittedInCase} to this table, every fourth row held out`};const i=/^(?:[A-Z][.-]\s*)*(?:[A-Z]\.\s*)*([A-Z][a-z]+)/.exec(a.source.replace(/^\s+/,""))?.[1]??"";return i&&new RegExp(`\\b${i}\\b`).test(t.source)?{inSample:!0,heldOutRows:!1,why:`its source line names ${i}, the author of this table: a refit to it`}:{inSample:!1,heldOutRows:!1,why:"not regressed to this table in the tree; but the source it names fitted the parameters to measurements of this salt at 25 °C, so the error is the quality of a fit, not a prediction"}}function Hn(t){const a=G(t),i=Object.keys(Qe).find(c=>c.endsWith(`/${a}.dat`));if(!i)return null;const n=Qe[i].replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,""),r=c=>Number(new RegExp(`\\b${c}\\s+([-0-9.eE+]+)\\s*;`).exec(n)?.[1]),l={beta0:r("beta0"),beta1:r("beta1"),beta2:r("beta2"),Cphi:r("Cphi"),alpha1:r("alpha1"),alpha2:r("alpha2")};return Object.values(l).every(Number.isFinite)?l:null}const ie="var(--mantine-color-default-border)",et="var(--mantine-color-dimmed)",ye="var(--mantine-color-text)";function qn(){return{pitzer:{key:"pitzer",label:"Pitzer",color:fe("info")},enrtl:{key:"enrtl",label:"eNRTL",color:fe("success"),dash:"10 4"},davies:{key:"davies",label:"Davies, free ions",color:fe("error")},daviesPairs:{key:"daviesPairs",label:"Davies + catalogue ion pairs",color:fe("warning"),dash:"4 3"},dh:{key:"dh",label:"Debye-Hückel limit",color:et,dash:"2 3"},dhAlone:{key:"dhAlone",label:"Debye-Hückel limit",color:ye}}}const d=(t,a=3)=>{if(!Number.isFinite(t))return"—";const i=t.toFixed(a);return/^-0\.?0*$/.test(i)?i.slice(1):i},z=(t,a=2)=>Number.isFinite(t)?`${t>0?"+":""}${d(t,a)} %`:"—";function _e({lines:t,dots:a,xLabel:i,yLabel:n,logX:r,x0:l,x1:c,y0:p,y1:u,aria:x,shadeFrom:g}){const _=m=>r?Math.log10(m):m,S=m=>64+540*(_(m)-_(l))/(_(c)-_(l)),R=m=>14+294*(1-(m-p)/(u-p)),N=[];if(r)for(let m=Math.ceil(Math.log10(l)-1e-9);m<=Math.log10(c)+1e-9;m++)N.push(10**m);else{const m=jt((c-l)/6);for(let v=Math.ceil(l/m)*m;v<=c+1e-9;v+=m)N.push(v)}const V=jt((u-p)/6),F=[];for(let m=Math.ceil(p/V)*V;m<=u+1e-9;m+=V)F.push(Number(m.toFixed(10)));const U=m=>m.filter(([v])=>v>=l&&v<=c).map(([v,D],Pe)=>`${Pe?"L":"M"}${S(v).toFixed(1)},${R(D).toFixed(1)}`).join(" "),le=`clip-${x.replace(/\W/g,"")}`;return e.jsx(C,{style:{width:"100%",maxWidth:680,margin:"0 auto"},children:e.jsxs("svg",{viewBox:"0 0 620 360",width:"100%",role:"img","aria-label":x,style:{display:"block"},children:[e.jsx("defs",{children:e.jsx("clipPath",{id:le,children:e.jsx("rect",{x:64,y:14,width:540,height:294})})}),e.jsx("rect",{x:64,y:14,width:540,height:294,fill:"none",stroke:ie}),N.map(m=>e.jsxs("g",{children:[e.jsx("line",{x1:S(m),x2:S(m),y1:14,y2:308,stroke:ie,strokeWidth:.6}),e.jsx("text",{x:S(m),y:326,fontSize:13,textAnchor:"middle",fill:et,children:_t(m)})]},`x${m}`)),F.map(m=>e.jsxs("g",{children:[e.jsx("line",{x1:64,x2:604,y1:R(m),y2:R(m),stroke:ie,strokeWidth:.6}),e.jsx("text",{x:58,y:R(m)+4,fontSize:13,textAnchor:"end",fill:et,children:_t(m)})]},`y${m}`)),e.jsx("text",{x:668/2,y:352,fontSize:14,textAnchor:"middle",fill:ye,children:i}),e.jsx("text",{x:16,y:322/2,fontSize:14,textAnchor:"middle",fill:ye,transform:`rotate(-90 16 ${322/2})`,children:n}),e.jsxs("g",{clipPath:`url(#${le})`,children:[g!==void 0&&g<c&&e.jsx("rect",{x:S(g),y:14,width:604-S(g),height:294,fill:ie,opacity:.35,"data-shade":"beyond-table","data-shade-from":g}),t.map(m=>e.jsx("path",{d:U(m.pts),fill:"none",stroke:m.style.color,strokeWidth:2.2,strokeDasharray:m.style.dash},m.style.key)),a.pts.map(([m,v],D)=>e.jsx("circle",{cx:S(m),cy:R(v),r:4,fill:ye},`d${D}`)),(a.open??[]).map(([m,v],D)=>e.jsx("circle",{cx:S(m),cy:R(v),r:5,fill:"var(--mantine-color-body)",stroke:ye,strokeWidth:1.6},`o${D}`))]})]})})}function jt(t){const a=10**Math.floor(Math.log10(t)),i=t/a;return(i<1.5?1:i<3?2:i<7?5:10)*a}function _t(t){return t===0?"0":Math.abs(t)>=1e3||Math.abs(t)<.01?t.toExponential(0):String(Number(t.toPrecision(3)))}function Se({items:t,dotLabel:a,openLabel:i}){return e.jsxs(nt,{gap:14,wrap:"wrap",children:[e.jsxs(h,{size:"xs",children:[e.jsx(h,{span:!0,fw:700,children:"●"})," ",a]}),i&&e.jsxs(h,{size:"xs",children:[e.jsx(h,{span:!0,fw:700,children:"○"})," ",i]}),t.map(n=>e.jsxs(h,{size:"xs",children:[e.jsx(h,{span:!0,c:n.color,fw:700,children:n.dash?"╌╌":"——"})," ",n.label]},n.key))]})}function tt({title:t,origin:a,originNote:i,children:n}){return e.jsxs(C,{px:"sm",py:"sm",style:{border:`1px solid ${ie}`,borderRadius:6,minWidth:0},children:[e.jsx(h,{size:"xs",c:"dimmed",fw:700,tt:"uppercase",mb:4,children:t}),e.jsx(C,{mb:8,children:e.jsx(Rt,{of:a,note:i})}),e.jsx(se,{gap:10,children:n})]})}function q({n:t,title:a,origin:i,originNote:n,children:r}){return e.jsxs(C,{p:"xs","data-example":t,style:{border:`1px solid ${ie}`,borderRadius:6,minWidth:0},children:[e.jsxs(cn,{order:5,children:["Example ",t,". ",a]}),e.jsx(C,{mt:4,mb:6,children:e.jsx(Rt,{of:i,note:n})}),e.jsx(se,{gap:8,children:r})]})}function ae({children:t}){return e.jsx(C,{style:{overflowX:"auto",maxWidth:"100%"},children:t})}function Y({busy:t,err:a,what:i}){return a?e.jsx(rn,{color:"red",variant:"light",title:"the engine run did not finish",children:e.jsx(h,{size:"sm",style:{overflowWrap:"anywhere"},children:a})}):t?e.jsxs(nt,{gap:8,wrap:"nowrap",children:[e.jsx(ln,{size:"xs"}),e.jsx(h,{size:"sm",c:"dimmed",children:i})]}):null}const Kn={NaCl:"NaCl",KCl:"KCl",CaCl2:"CaCl₂",Na2SO4:"Na₂SO₄"};function St(){const t=qn(),[a,i]=T.useState(xe[0].id),n=gn(a),r=T.useMemo(()=>Dt(n),[n]),l=T.useMemo(()=>bn(r),[r]),c=T.useMemo(()=>Pt(n,l),[n,l]),p=ne(()=>te(K,Ce(n,l,"Pitzer")),`P|${n.id}`,"choupoProps"),u=ne(()=>te(K,Ce(n,l,"eNRTL")),`E|${n.id}`,"choupoProps"),x=ne(()=>te(K,Ce(n,l,"Davies")),`D|${n.id}`,"choupoProps"),g=ne(()=>te(K,Ce(n,l,"DaviesPairs")),`DP|${n.id}`,"choupoProps"),y=T.useMemo(()=>Fe(p.result,n,"Pitzer",l),[p.result,n,l]),j=T.useMemo(()=>Fe(u.result,n,"eNRTL",l),[u.result,n,l]),M=T.useMemo(()=>bt(x.result,n,c,!1),[x.result,n,c]),P=T.useMemo(()=>bt(g.result,n,c,!0),[g.result,n,c]),B=T.useMemo(()=>jn(g.result,n,c),[g.result,n,c]),re=je(n,"Pitzer"),_=je(n,"eNRTL"),S=Ct(re,r),R=Ct(_,r),N=[{key:"pitzer",label:"Pitzer",style:t.pitzer,pts:y,inSample:S.inSample?`yes: ${S.why}`:`no: ${S.why}`,heldOut:S.heldOutRows},{key:"enrtl",label:"eNRTL",style:t.enrtl,pts:j,inSample:R.inSample?`yes: ${R.why}`:`no: ${R.why}`,heldOut:R.heldOutRows},{key:"davies",label:"Davies, free ions",style:t.davies,pts:M,inSample:"no: Davies has no fitted parameter",heldOut:!1},{key:"daviesPairs",label:"Davies + ion pairs",style:t.daviesPairs,pts:P,inSample:"no: the ion pairs' constants are the catalogue's",heldOut:!1}],V=T.useMemo(()=>P.some(s=>{const f=M.find(b=>b.m===s.m);return f!==void 0&&Math.abs(s.gamma/f.gamma-1)>.005}),[M,P]),F=r.rows[r.rows.length-1].m,U=k(n,F),le=s=>s.index%4===3&&s.index!==0&&s.index!==r.rows.length-1,m=N.some(s=>s.heldOut),v=T.useMemo(()=>{const s=[];for(let f=0;f<=60;f++){const b=Math.sqrt(U)*f/60;s.push([b,-3*Z*n.zc*n.za*b])}return s},[n,U]),D=r.rows.map(s=>[Math.sqrt(k(n,s.m)),Math.log(s.gamma)]),Pe=Math.min(...D.map(s=>s[1])),$t=Math.max(...D.map(s=>s[1]),0),J=r.rows[0],ke=vt(n,J.m),Q=N.filter(s=>s.key!=="daviesPairs"||V),ot=(s,f)=>({style:s.style,pts:s.pts.map(b=>[b.m,b[f]])}),Lt={style:t.dh,pts:l.map(s=>[s,vt(n,s).gamma])},rt=r.rows.map(s=>s.gamma),lt=r.rows.map(s=>s.phi),ct=Math.max(0,Math.min(...rt)*.7),dt=Math.max(1.05,Math.max(...rt)*1.25),Ot=Math.min(.5,Math.min(...lt)-.1),It=Math.max(1.1,Math.max(...lt)+.1),ht=s=>{const f=[],b=[];for(const E of r.rows)(m&&le(E)?b:f).push([E.m,E[s]]);return{closed:f,open:b}},mt=ht("gamma"),pt=ht("phi"),De=N.filter(s=>s.pts.some(f=>f.gamma>dt||f.gamma<ct)).map(s=>s.label),ut=r.rows.map(s=>String(s.m)),[ft,Wt]=T.useState("0.5"),w=ut.includes(ft)?Number(ft):r.rows[Math.min(4,r.rows.length-1)].m,W=r.rows.find(s=>s.m===w),A=k(n,w),gt=wt(n,w,W.phi),ce=Ue(gt),we=s=>s.pts.find(f=>f.m===w),ee=s=>s===void 0?"—":z(100*(s-W.gamma)/W.gamma,2),[$,Te]=T.useState({ionicStrength:"0.1to0.5",severalSalts:!1,otherSolvent:!1,acidGases:!1}),H=Rn($),Ae=Xe(M,r,n,.1),$e=Xe(M,r,n,.5),Le=Xe(y,r,n,.5),Oe=Ye,[Ie,Ht]=T.useState(!1),We=ne(Ie?()=>te(K,Ze(Oe,"Pitzer",Ve)):null,"R|Pitzer|MgSO4","choupoProps"),de=ne(Ie?()=>te(K,Ze(Oe,"eNRTL",Ve)):null,"R|eNRTL|MgSO4","choupoProps"),yt=Fe(We.result,Oe,"Pitzer",Ve),xt=(de.log??"").split(`
`).map(s=>s.trim()).find(s=>/fatal error|no parameters/i.test(s))??null,qt=p.busy||u.busy||x.busy||g.busy,L=Hn(n),he=L?Sn(n,L,w):NaN,He=_n(n,w),Kt=e.jsxs(se,{gap:"sm","data-card":"bench",children:[e.jsxs(tt,{title:"Salt and molality",origin:"assumption",originNote:"the salt and the molality of the worked examples are set here; every figure and example follows them",children:[e.jsxs(nt,{gap:16,align:"flex-end",wrap:"wrap",children:[e.jsxs(C,{style:{flex:"1 1 320px"},children:[e.jsx(h,{size:"xs",mb:2,children:"salt"}),e.jsx(ue,{fullWidth:!0,data:xe.map(s=>({value:s.id,label:Kn[s.id]??s.id})),value:a,onChange:i})]}),e.jsx(nn,{label:"molality of the worked examples, mol/kg",data:ut,value:String(w),onChange:s=>{s&&Wt(s)},allowDeselect:!1,style:{maxWidth:220}})]}),e.jsxs(h,{size:"sm",children:[n.label,": ",n.nuC," ",n.cation,e.jsx("sup",{children:n.zc>1?`${n.zc}+`:"+"})," and ",n.nuA," ",n.anion,e.jsx("sup",{children:n.za>1?`${n.za}−`:"−"})," per formula unit, so I = ",d(k(n,1),0)," m. Measured table: ",r.rows.length," rows from ",d(r.rows[0].m,2)," to ",d(F,2)," mol/kg (I up to ",d(U,2)," mol/kg)."]})]}),e.jsxs(tt,{title:"Mean activity coefficient: four engine runs against the measured table",origin:["engine","page","reference"],originNote:"each model's γ± is computed by choupoProps in the browser; the Debye-Hückel curve, Davies' mean with ion pairs and every deviation are this chapter's arithmetic; the dots are the evaluated table",children:[e.jsxs(se,{gap:4,children:[e.jsx(Y,{busy:p.busy,err:p.err,what:"Pitzer: engine run in progress"}),e.jsx(Y,{busy:u.busy,err:u.err,what:"eNRTL: engine run in progress"}),e.jsx(Y,{busy:x.busy,err:x.err,what:"Davies, free ions: speciation run in progress"}),e.jsx(Y,{busy:g.busy,err:g.err,what:"Davies with the catalogue's ion pairs: run in progress"})]}),e.jsx(_e,{aria:"mean activity coefficient plot",logX:!0,x0:.001,x1:F*1.05,y0:ct,y1:dt,xLabel:"m, mol/kg (log scale)",yLabel:"γ±",lines:[Lt,...[...Q].reverse().map(s=>ot(s,"gamma"))],dots:{label:"measured",pts:mt.closed,open:mt.open}}),e.jsx(Se,{items:[...Q.map(s=>s.style),t.dh],dotLabel:`measured: ${Re(r)}`,openLabel:m?"a row the eNRTL regression held out":void 0}),!qt&&De.length>0&&e.jsxs(h,{size:"xs",c:"dimmed",children:[De.join(" and ")," ",De.length===1?"leaves":"leave"," the frame, which is set by the measurements; the comparison table has the numbers. Davies is run only up to I = ",I," mol/kg."]})]})]}),Gt=e.jsxs(q,{n:1,title:"Limiting law against the measured table",origin:["page","reference"],originNote:"the line is this chapter's arithmetic with the engine's A_phi = 0.3915; the dots are the evaluated table",children:[e.jsx(_e,{aria:"limiting law plot",logX:!1,x0:0,x1:Math.sqrt(U)*1.02,y0:Math.min(Pe,-3*Z*n.zc*n.za*Math.sqrt(U))*1.05-.05,y1:Math.max(.1,$t+.1),xLabel:"√I, (mol/kg)^½",yLabel:"ln γ±",lines:[{style:t.dhAlone,pts:v}],dots:{label:"measured",pts:D}}),e.jsx(Se,{items:[t.dhAlone],dotLabel:`measured: ${Re(r)}`}),e.jsxs(h,{size:"sm",children:["For ",n.label," the line is ln γ± = −3 × ",Z," × |",n.zc," × ",n.za,"| × √I. At the first row of the table, m = ",d(J.m,2)," mol/kg (I = ",d(k(n,J.m),2)," mol/kg), it gives γ± = ",d(ke.gamma,4)," against the measured ",d(J.gamma,4),"(",z(100*(ke.gamma-J.gamma)/J.gamma,1),"), and φ = ",d(ke.phi,4)," against"," ",d(J.phi,4),". A straight line in √I is all the limit contains; the measured coefficient turns and, for most salts, rises again."]})]}),qe=we(N[2]),Ke=we(N[3]),Bt=e.jsxs(q,{n:2,title:`Davies' equation for ${n.label} at ${d(w,2)} mol/kg`,origin:["engine","page","reference"],originNote:"the free-ion and ion-pair rows are speciation runs of the engine; the equation row is this chapter's arithmetic with A = 0.51; the measured row is the evaluated table",children:[e.jsx(ae,{children:e.jsxs(o,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:520},children:[e.jsx(o.Thead,{children:e.jsxs(o.Tr,{children:[e.jsx(o.Th,{children:"from"}),e.jsx(o.Th,{children:"γ±"}),e.jsx(o.Th,{children:"δ against measured"})]})}),e.jsxs(o.Tbody,{children:[e.jsxs(o.Tr,{children:[e.jsxs(o.Td,{children:["measured, I = ",d(A,3)," mol/kg"]}),e.jsx(o.Td,{children:d(W.gamma,4)}),e.jsx(o.Td,{children:"—"})]}),e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:"equation of the section, A = 0.51"}),e.jsx(o.Td,{children:d(He,4)}),e.jsx(o.Td,{children:ee(He)})]}),e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:"engine, free ions"}),e.jsx(o.Td,{children:qe?d(qe.gamma,4):A>I?`not run above I = ${I}`:"—"}),e.jsx(o.Td,{children:ee(qe?.gamma)})]}),e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:"engine, with the catalogue's ion pairs"}),e.jsx(o.Td,{children:Ke?d(Ke.gamma,4):A>I?`not run above I = ${I}`:"—"}),e.jsx(o.Td,{children:ee(Ke?.gamma)})]})]})]})}),e.jsxs(h,{size:"sm",children:["With I = ",d(A,3)," mol/kg: √I/(1 + √I) − 0.3 I = ",d(Math.sqrt(A)/(1+Math.sqrt(A))-.3*A,4),", so log₁₀ γ± = −0.51 × |",n.zc," × ",n.za,"| × that = ",d(Math.log10(He),4),". The free-ion run of the engine evaluates the same equation through the speciation solver; the ion-pair run lets the catalogue's equilibria remove ions from solution.",V?` Here the solver forms ${B.join(", ")}, and the stoichiometric mean γ± of that run is the chapter's arithmetic on the free-ion activities the engine wrote, ((a₊^ν₊ a₋^ν₋)/((ν₊m)^ν₊ (ν₋m)^ν₋))^(1/ν).`:B.length?` The solver forms ${B.join(", ")} only in traces: the runs with and without ion pairs agree to 0.5 % at every molality, and one Davies curve is drawn in the figure.`:" The catalogue holds no ion pair for these ions."," ","The osmotic coefficient of a Davies run is −ln a_w /(M_w ν m) with M_w = ",Me," kg/mol, from the engine's a_w.",n.id==="Na2SO4"&&V?" For this salt Davies comes within a few per cent at low ionic strength only with the NaSO4− ion pair, which is chemistry the catalogue declares and Davies does not contain.":""]})]}),me=we(N[0]),Vt=e.jsxs(q,{n:3,title:`Pitzer's equation for ${n.label} at ${d(w,2)} mol/kg`,origin:["engine","page","reference"],originNote:"the engine row is a choupoProps run; the equation row is this chapter's arithmetic on the 25 °C parameters of the catalogue record; the measured row is the evaluated table",children:[L?e.jsxs(h,{size:"sm",children:["Record ",G(n),".dat at 25 °C: β⁽⁰⁾ = ",L.beta0,", β⁽¹⁾ = ",L.beta1,", β⁽²⁾ = ",L.beta2," kg/mol, C",e.jsx("sup",{children:"φ"})," = ",L.Cphi," (kg/mol)², α₁ = ",L.alpha1,", α₂ = ",L.alpha2,"; A",e.jsx("sub",{children:"φ"})," = ",Z," and b = 1.2. At m = ",d(w,2)," mol/kg, I = ",d(A,3)," mol/kg."]}):null,e.jsx(ae,{children:e.jsxs(o,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:520},children:[e.jsx(o.Thead,{children:e.jsxs(o.Tr,{children:[e.jsx(o.Th,{children:"from"}),e.jsx(o.Th,{children:"γ±"}),e.jsx(o.Th,{children:"δ against measured"})]})}),e.jsxs(o.Tbody,{children:[e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:"measured"}),e.jsx(o.Td,{children:d(W.gamma,4)}),e.jsx(o.Td,{children:"—"})]}),e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:"equation of the section, parameters of the record"}),e.jsx(o.Td,{children:d(he,4)}),e.jsx(o.Td,{children:ee(he)})]}),e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:"engine"}),e.jsx(o.Td,{children:me?d(me.gamma,4):"—"}),e.jsx(o.Td,{children:ee(me?.gamma)})]})]})]})}),e.jsxs(h,{size:"sm",children:["The equation row and the engine row evaluate one relation with one set of parameters; their difference is",me&&Number.isFinite(he)?` ${z(100*(me.gamma-he)/he,3)}`:" —",". The difference from the measured row is the quality of the fit of the record."]})]}),pe=we(N[1]),Ft=e.jsxs(q,{n:4,title:`eNRTL for ${n.label} at ${d(w,2)} mol/kg`,origin:["engine","reference"],originNote:"the eNRTL value is a choupoProps run; the measured value is the evaluated table; the record lines are the catalogue's files as bundled",children:[e.jsxs(h,{size:"sm",children:["Engine: γ± = ",pe?d(pe.gamma,4):"—"," (",ee(pe?.gamma)," against the measured ",d(W.gamma,4),"), φ = ",pe?d(pe.phi,4):"—"," against ",d(W.phi,4),"."," ","In-sample: ",R.inSample?"yes":"no",", ",R.why,"."]}),_&&e.jsxs(h,{size:"xs",c:"dimmed",style:{overflowWrap:"anywhere"},children:[_.file,': source "',_.source,'"']})]}),Ut=e.jsxs(q,{n:5,title:`Models against the whole table of ${n.label}`,origin:["engine","page","reference"],originNote:"each model's γ± and φ is computed by choupoProps; Davies' φ, the mean with ion pairs and every deviation are this chapter's arithmetic; the dots are the evaluated table",children:[e.jsx(_e,{aria:"osmotic coefficient plot",logX:!0,x0:.001,x1:F*1.05,y0:Ot,y1:It,xLabel:"m, mol/kg (log scale)",yLabel:"φ",lines:[...Q].reverse().map(s=>ot(s,"phi")),dots:{label:"measured",pts:pt.closed,open:pt.open}}),e.jsx(Se,{items:Q.map(s=>s.style),dotLabel:`measured: ${Re(r)}`,openLabel:m?"a row the eNRTL regression held out":void 0}),e.jsx(ae,{children:e.jsxs(o,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:720},children:[e.jsx(o.Thead,{children:e.jsxs(o.Tr,{children:[e.jsx(o.Th,{children:"model"}),e.jsx(o.Th,{children:"γ±: mean |δ|"}),e.jsx(o.Th,{children:"γ±: worst δ (at m)"}),e.jsx(o.Th,{children:"φ: mean |δ|"}),e.jsx(o.Th,{children:"φ: worst δ"}),e.jsx(o.Th,{children:"held-out rows: mean |δ γ±|"}),e.jsx(o.Th,{children:"fitted to this table"})]})}),e.jsx(o.Tbody,{children:Q.map(s=>{const f=Je(s.pts,r,"gamma"),b=Je(s.pts,r,"phi"),E=s.heldOut?Je(s.pts,r,"gamma",le):null,Ge=s.key==="pitzer"?re:s.key==="enrtl"?_:null;return e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:e.jsx(h,{span:!0,size:"xs",c:s.style.color,fw:700,children:s.label})}),e.jsx(o.Td,{children:f?`${d(f.aadPct,2)} % (${f.n} rows)`:"—"}),e.jsx(o.Td,{children:f?`${z(f.worstSigned)} (${d(f.worstM,2)})`:"—"}),e.jsx(o.Td,{children:b?`${d(b.aadPct,2)} %`:"—"}),e.jsx(o.Td,{children:b?`${z(b.worstSigned)} (${d(b.worstM,2)})`:"—"}),e.jsx(o.Td,{children:E?`${d(E.aadPct,2)} % (${E.n} rows)`:"—"}),e.jsxs(o.Td,{children:[e.jsx(an,{size:"xs",variant:"light",color:s.inSample.startsWith("yes")?"yellow":"gray",children:s.inSample.startsWith("yes")?"in-sample":"not regressed in this tree"})," ",e.jsx(h,{span:!0,size:"xs",children:s.inSample.replace(/^(yes|no): /,"")}),Ge&&e.jsxs(h,{size:"xs",c:"dimmed",style:{overflowWrap:"anywhere"},children:[Ge.file,': source "',Ge.source,'"']})]})]},s.key)})})]})}),e.jsxs(h,{size:"xs",c:"dimmed",children:["δ = 100 (model − measured)/measured at each row of the table; every model was run at exactly those molalities. Davies is compared on the rows with I ≤ ",I," mol/kg. A model marked in-sample was regressed to this table: its δ shows that the fit worked.",m?" The held-out rows were left out of that regression (every fourth row); they are interleaved points of the same source and cannot contradict it.":""]}),e.jsxs("details",{children:[e.jsx("summary",{style:{cursor:"pointer"},children:e.jsx(h,{span:!0,size:"xs",children:"Declaration passed to the engine for Pitzer and eNRTL"})}),e.jsx(sn,{block:!0,fz:"xs",style:{overflowX:"auto"},children:zt(n,"Pitzer")}),e.jsxs(h,{size:"xs",mt:4,children:["eNRTL: the same file with ",e.jsx(h,{span:!0,ff:"monospace",size:"xs",children:"model eNRTL;"}),". Davies: a ",e.jsx(h,{span:!0,ff:"monospace",size:"xs",children:"speciate"})," operation with"," ",e.jsx(h,{span:!0,ff:"monospace",size:"xs",children:"activityModel davies;"})," on an aqueous surface declaring"," ",e.jsx(h,{span:!0,ff:"monospace",size:"xs",children:"model Davies;"}),"."]})]})]}),Jt=e.jsxs(q,{n:6,title:`Osmotic pressure of ${n.label} at ${d(w,2)} mol/kg`,origin:["engine","page","assumption"],originNote:"a_w comes from each engine run; Π from a_w is this chapter's arithmetic; the molality is set in the bench",children:[e.jsx(ae,{children:e.jsxs(o,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:340},children:[e.jsx(o.Thead,{children:e.jsxs(o.Tr,{children:[e.jsx(o.Th,{children:"from"}),e.jsx(o.Th,{children:"a_w"}),e.jsx(o.Th,{children:"Π, bar"}),e.jsx(o.Th,{children:"against measured"})]})}),e.jsxs(o.Tbody,{children:[e.jsxs(o.Tr,{children:[e.jsxs(o.Td,{children:["measured, φ = ",d(W.phi,4)]}),e.jsx(o.Td,{children:d(gt,6)}),e.jsx(o.Td,{children:d(ce,2)}),e.jsx(o.Td,{children:"—"})]}),(()=>{const s=wt(n,w,1),f=Ue(s);return e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:"ideal, φ = 1"}),e.jsx(o.Td,{children:d(s,6)}),e.jsx(o.Td,{children:d(f,2)}),e.jsx(o.Td,{children:z(100*(f-ce)/ce,1)})]})})(),Q.map(s=>{const f=s.pts.find(E=>E.m===w),b=f?Ue(f.aw):NaN;return e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:e.jsx(h,{span:!0,size:"xs",c:s.style.color,fw:700,children:s.label})}),e.jsx(o.Td,{children:f?d(f.aw,6):s.key.startsWith("davies")&&A>I?`not run above I = ${I}`:"—"}),e.jsx(o.Td,{children:f?d(b,2):"—"}),e.jsx(o.Td,{children:f?z(100*(b-ce)/ce,1):"—"})]},s.key)})]})]})}),e.jsxs(h,{size:"xs",c:"dimmed",children:["The a_w of the models are the engine's; the a_w of the measured row is computed from the table's φ by ln a_w = −ν m M_w φ with ν = ",ze(n)," and M_w = ",Me," kg/mol; the ideal row is φ = 1, van 't Hoff's law in its molality form (molar volume of pure water, not the molarity of the solution). Π = −(R T / V̄_w) ln a_w with R = ",Nt," J/(mol K), T = ",oe," K and V̄_w = ",(Mt*1e5).toFixed(3)," × 10⁻⁵ m³/mol, the engine's molar volume of water at 25 °C; 1 bar = 10⁵ Pa."]})]}),Xt=e.jsxs(q,{n:7,title:"Model declared for a solution of given composition",origin:["engine","page","assumption"],originNote:"the four facts are inputs; the deviations quoted are this chapter's arithmetic on the engine runs of the bench",children:[e.jsxs(se,{gap:8,children:[e.jsxs(C,{children:[e.jsx(h,{size:"sm",fw:500,mb:4,children:"Dissolved NH₃, CO₂ or H₂S present"}),e.jsx(ue,{size:"xs",data:["no","yes"],value:$.acidGases?"yes":"no",onChange:s=>Te({...$,acidGases:s==="yes"})})]}),e.jsxs(C,{children:[e.jsx(h,{size:"sm",fw:500,mb:4,children:"Solvent besides water present (an alcohol, a glycol)"}),e.jsx(ue,{size:"xs",data:["no","yes"],value:$.otherSolvent?"yes":"no",onChange:s=>Te({...$,otherSolvent:s==="yes"})})]}),e.jsxs(C,{children:[e.jsx(h,{size:"sm",fw:500,mb:4,children:"More than one salt present"}),e.jsx(ue,{size:"xs",data:["no","yes"],value:$.severalSalts?"yes":"no",onChange:s=>Te({...$,severalSalts:s==="yes"})})]}),e.jsxs(C,{children:[e.jsx(h,{size:"sm",fw:500,mb:4,children:"Highest ionic strength reached, mol/kg"}),e.jsx(ue,{size:"xs",data:[{value:"below0.1",label:"below 0.1"},{value:"0.1to0.5",label:"0.1 to 0.5"},{value:"above0.5",label:"above 0.5"}],value:$.ionicStrength,onChange:s=>Te({...$,ionicStrength:s})})]})]}),e.jsxs(C,{px:"sm",py:"xs",style:{borderLeft:`3px solid ${fe("info")}`},children:[e.jsxs(h,{size:"sm",fw:700,children:["Model: ",H.model==="pitzer"?"Pitzer":H.model==="davies"?"Davies":H.model==="pitzerHMW"?"pitzerHMW":H.model==="eNRTL"?"eNRTL":"edwardsPitzer"]}),e.jsx(h,{size:"xs",ff:"monospace",style:{overflowWrap:"anywhere"},children:H.declare}),e.jsx(se,{gap:2,mt:4,children:H.because.map(s=>e.jsx(h,{size:"sm",children:s},s))}),H.seeTool&&e.jsxs(h,{size:"xs",c:"dimmed",mt:4,children:["Related EduTool: ",e.jsx(h,{span:!0,ff:"monospace",size:"xs",children:H.seeTool}),"."]})]}),e.jsxs(h,{size:"sm",children:["Measured on ",n.label,": Davies on free ions is"," ",Ae?`${z(Ae.pct,1)} from the table at I = ${d(Ae.I,2)}`:"not yet run",$e?` and ${z($e.pct,1)} at I = ${d($e.I,2)} mol/kg`:"","; Pitzer is"," ",Le?`${z(Le.pct,2)} at I = ${d(Le.I,2)}`:"not yet run","."]})]}),Yt=e.jsxs(q,{n:8,title:"MgSO₄ under Pitzer and under eNRTL",origin:["engine","reference"],originNote:"two runs of choupoProps; the record list is the catalogue's files as bundled",children:[!Ie&&e.jsx(on,{size:"xs",variant:"default","data-engine-run":"electrolyteModels-MgSO4",onClick:()=>Ht(!0),style:{alignSelf:"flex-start"},children:"Engine run: MgSO₄ under Pitzer and under eNRTL"}),e.jsx(Y,{busy:We.busy,err:null,what:"Pitzer on MgSO4: engine run in progress"}),e.jsx(Y,{busy:de.busy,err:null,what:"eNRTL on MgSO4: engine run in progress"}),e.jsxs(C,{children:[e.jsx(h,{size:"sm",fw:700,children:"Pitzer"}),e.jsx(h,{size:"sm",children:yt.length?yt.map(s=>`γ± = ${d(s.gamma,4)} at ${s.m} mol/kg`).join("; "):We.err??"—"})]}),e.jsxs(C,{children:[e.jsx(h,{size:"sm",fw:700,children:"eNRTL"}),de.err||xt?e.jsx(h,{size:"xs",ff:"monospace",c:"red",style:{overflowWrap:"anywhere"},children:xt??de.err}):e.jsx(h,{size:"sm",children:de.result?"an answer: the catalogue now holds an eNRTL record for Mg-SO4":"—"})]}),e.jsx(h,{size:"xs",c:"dimmed",children:"The tree holds no MgSO4 table, so the Pitzer values are compared with nothing; one model answers and the other refuses, naming the file it searched for."}),e.jsx(ae,{children:e.jsxs(o,{fz:"xs",striped:!0,withTableBorder:!0,style:{minWidth:300},children:[e.jsx(o.Thead,{children:e.jsxs(o.Tr,{children:[e.jsx(o.Th,{children:"salt"}),e.jsx(o.Th,{children:"Pitzer record"}),e.jsx(o.Th,{children:"eNRTL record"})]})}),e.jsx(o.Tbody,{children:[...xe,Ye].map(s=>{const f=je(s,"Pitzer"),b=je(s,"eNRTL");return e.jsxs(o.Tr,{children:[e.jsx(o.Td,{children:s.id}),e.jsx(o.Td,{children:f?`${G(s)}.dat`:"none"}),e.jsx(o.Td,{children:b?`${G(s)}.dat`:e.jsx(h,{span:!0,size:"xs",c:"red",children:"none"})})]},s.id)})})]})})]}),O=s=>({kind:"bench",node:s}),X=(s,f,...b)=>({id:s,title:Be.find(E=>E.n===f).title,pieces:[{kind:"step",n:f},...b]}),Zt=[{id:"limiting-law",title:Be[0].title,pieces:[O(Kt),{kind:"step",n:1},O(Gt)]},X("davies",2,O(Bt)),X("pitzer",3,O(Vt)),X("enrtl",4,O(Ft)),X("comparison",5,O(Ut)),X("osmotic-pressure",6,O(Jt)),X("selection",7,O(Xt)),X("pair-records",8,O(Yt))],Qt={form:"handbook",title:"Activity models for aqueous electrolytes",question:fn,steps:Be,quiz:un,limits:pn,blocks:Zt};return e.jsx(mn,{tool:"electrolyte-models",doc:Qt})}function Re(t){const a=(/^(.*?),\s*(?:Osmotic|Evaluated)/.exec(t.source)?.[1]??t.source).replace(/\b[A-Z]\.\s*(?:-?[A-Z]\.\s*)*/g,"").replace(/\s+/g," ").trim(),i=/\((\d{4})\)/.exec(t.source)?.[1]??"";return`${a} (${i}), ${t.location.split(",")[0]}`}const Yn=Object.freeze(Object.defineProperty({__proto__:null,ElectrolyteModelsTool:St,Legend:Se,Panel:tt,Plot:_e,Status:Y,Wide:ae,default:St,fmt:d,pct:z,tableCite:Re},Symbol.toStringTag,{value:"Module"}));export{xe as E,Se as L,tt as P,Y as S,ae as W,En as _,Yn as a,_e as b,Mn as c,Nn as d,Et as e,d as f,k as i,Dt as m,z as p,Xn as s,Re as t};
