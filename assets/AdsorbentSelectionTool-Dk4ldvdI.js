import{iS as _,hE as e,bA as d,f as u,bt as S,bn as se,bx as s,d as L,bE as Te,by as Ae,g as B,T as X,i4 as Ce,g5 as je}from"./index-CepTt6G7.js";import{Y as ke,X as we,W as Se,V as Re,U as Pe,T as He,R as qe,Q as ze,P as Ne,O as Oe,N as Ee,M as Ie,L as Le,K as Be,J as Ke,I as Me,G as Xe,F as De,E as Ge,D as We,C as $e,B as Ve,A as Je,z as Fe,y as Ue,x as Ye,v as Ze,u as Qe,t as ea,s as aa,r as ta,q as na,p as ra,o as sa,n as ia,m as oa,k as da,j as la,i as ca,h as ha,g as pa,f as ma,e as ua,d as ga,c as ba,b as fa,a1 as _a,a0 as xa,$ as ya,Z as va,S as Ta,H as Aa,w as Ca,l as ja,a as ka,_ as wa}from"./zeolite5A-cuPqhzR2.js";import{A as Sa,b as Ra,c as Pa,a as Ha}from"./adsorbentSelectionLesson-BsdPWLlf.js";import{X as qa,f as h}from"./AdsorptionIsothermsTool-aqpi5Nvd.js";import{P as ie,b as Y}from"./knobPanel-Bw6bBlp0.js";import{L as za}from"./lessonDocument-BmWFrGa_.js";import{a as f}from"./origin-C_Ed9ZRf.js";import{A as E}from"./Accordion-DSHpGVAY.js";import{C as oe}from"./Collapse-DA57KfKa.js";import"./adsorptionIsothermsLesson-C2-Rj_bO.js";import"./axisTicks-CHtnC4ZY.js";import"./get-safe-id-Bp3H8K0-.js";const de={perry:{id:"perry",short:"Perry 9th ed.",cite:"Green, D. W.; Southard, M. Z. (eds.) (2019). Perry's Chemical Engineers' Handbook, 9th ed. McGraw-Hill, Section 16, Adsorption and Ion Exchange.",file:"Handbooks-DataCompilations/perry-chemical-engineers-handbook-9ed.pdf",spread:!1},ruthven84:{id:"ruthven84",short:"Ruthven 1984",cite:"Ruthven, D. M. (1984). Principles of Adsorption and Adsorption Processes. Wiley, New York.",file:"Books/ruthven-principles-of-adsorption-and-adsorption-processes-1ed.pdf",spread:!1},ruthvenPSA:{id:"ruthvenPSA",short:"Ruthven, Farooq & Knaebel 1994",cite:"Ruthven, D. M.; Farooq, S.; Knaebel, K. S. (1994). Pressure Swing Adsorption. VCH, New York.",file:"Books/ruthven-pressure-swing-adsorption-1ed.pdf",spread:!0},wankat:{id:"wankat",short:"Wankat 2nd ed.",cite:"Wankat, P. C. (2007). Separation Process Engineering, 2nd ed. Prentice Hall, chapter 17, Adsorption, Chromatography and Ion Exchange.",file:"Books/wankat-separation-process-engineering-2ed.pdf",spread:!1}},l=(a,t,n)=>({src:"perry",page:a,pdfPage:t,what:n}),k=(a,t)=>({src:"ruthven84",page:String(a),pdfPage:a+20,what:t}),m=(a,t)=>({src:"ruthvenPSA",page:String(a),pdfPage:Math.floor((a+28)/2),what:t}),p=(a,t)=>({src:"wankat",page:String(a),pdfPage:a+31,what:t}),Na=["activatedCarbon","zeolite3A","zeolite4A","zeolite5A","zeolite13X","silicaGel","activatedAlumina","carbonMolecularSieve"],A=[{id:"activatedCarbon",label:"Activated carbon",family:"amorphous carbon, micropores plus meso- and macropores",catalogue:"activatedCarbon",poreNm:{value:{range:[1,4],of:"average pore diameter, the shell-, petroleum-, peat-, lignite- and bituminous-coal-based rows"},cite:l("16-9",1454,"Table 16-5, Carbons, average pore diameter column")},poreAlt:[{value:"typical carbons: micropores (below 2 nm) 0.15-0.5 cm3/g, mesopores (2-50 nm) 0.02-0.1 cm3/g, macropores (above 50 nm) 0.2-0.5 cm3/g",cite:k(8,"Table 1.2, Pore sizes in typical activated carbons")},{value:"bimodal pore-size distribution, specific area 200-2000 m2/g",cite:m(20,"Table 2.3, Act. carbon row")}],polarity:{value:"hydrophobic",cite:l("16-7",1452,"Table 16-3, hydrophobic amorphous column: activated carbon")},bulkDensity:[{value:{range:[400,600],of:"bituminous-coal-based"},cite:l("16-9",1454,"Table 16-5, bulk dry density 0.40-0.60 kg/L")},{value:{range:[500,515],of:"gas-phase and liquid-phase (coal base) carbon, average"},cite:p(614,"Table 17-1, bulk density 515 and 500 kg/m3 (avg)")}],heats:[],reactivationC:{value:{range:[100,140],of:"gas-phase carbon, by steaming"},cite:p(614,"Table 17-1, Reactivation T row")},regeneration:[{value:"Steam regeneration, with slightly superheated steam near 130 deg C countercurrent to adsorption, is most commonly applied to carbon used for solvent recovery from gases.",cite:l("16-49",1494,"the paragraph on steam regeneration")},{value:"Carbon used in water treatment holds 1 to 5 kg of water per kg, so steam regeneration is not usual; spent carbon is sent to a kiln off the column, or discarded in small units.",cite:p(639,"the paragraph on liquid-phase carbon")}]},{id:"zeolite3A",label:"Zeolite 3A",family:"zeolite A, potassium form (KA)",catalogue:null,poreNm:{value:{range:[.3,.3],of:"pore diameter (nominal opening of KA)"},cite:l("16-9",1454,"Table 16-5, Type 3A (dehydration), average pore diameter; the nominal opening 0.3 nm for KA is stated on page 16-7")},poreAlt:[{value:"with K+ in place of Na+ only water and other very small molecules such as NH3 penetrate at an appreciable rate",cite:m(22,"text on the cation form of zeolite A")}],polarity:{value:"hydrophilic",cite:l("16-7",1452,"Table 16-3, hydrophilic structured column: 3A (KA)")},bulkDensity:[{value:{range:[620,680],of:"Type 3A"},cite:l("16-9",1454,"Table 16-5, bulk dry density 0.62-0.68 kg/L")},{value:{range:[670,740],of:"3A"},cite:p(614,"Table 17-1, bulk density 670-740 kg/m3")}],heats:[],reactivationC:{value:{range:[200,350],of:"the four molecular sieves 3A, 4A, 5A and 13X (one range for all)"},cite:p(614,"Table 17-1, Reactivation T row")},regeneration:[{value:"Temperature swing: 3A and pore-closed 4A dry reactive streams such as cracked gas, because they take water and exclude hydrocarbons.",cite:l("16-40",1485,"the TSA applications paragraph on drying")}]},{id:"zeolite4A",label:"Zeolite 4A",family:"zeolite A, sodium form (NaA)",catalogue:null,poreNm:{value:{range:[.4,.4],of:"pore diameter (nominal opening of NaA)"},cite:l("16-9",1454,"Table 16-5, Type 4A (dehydration); the nominal opening 0.4 nm for NaA is stated on page 16-7")},poreAlt:[{value:"the sodium cation partly blocks each window and reduces the effective aperture from about 4.4 to 3.8 angstrom (0.38 nm)",cite:k(13,"text on zeolite A, sodium form")}],polarity:{value:"hydrophilic",cite:l("16-7",1452,"Table 16-3, hydrophilic structured column: 4A (NaA)")},bulkDensity:[{value:{range:[610,670],of:"Type 4A"},cite:l("16-9",1454,"Table 16-5, bulk dry density 0.61-0.67 kg/L")},{value:{range:[660,720],of:"4A"},cite:p(614,"Table 17-1, bulk density 660-720 kg/m3")}],heats:[{sorbate:"O2",kcalPerMol:3.2,cite:m(32,"Table 2.4, O2 on 4A")},{sorbate:"N2",kcalPerMol:4.35,cite:m(32,"Table 2.4, N2 on 4A")}],reactivationC:{value:{range:[200,350],of:"the four molecular sieves 3A, 4A, 5A and 13X (one range for all)"},cite:p(614,"Table 17-1, Reactivation T row")},regeneration:[{value:"Temperature swing: 4A removes CO2 ahead of natural-gas liquefaction, and sulfur compounds from wellhead gas without co-adsorbing CO2.",cite:l("16-40",1485,"the TSA applications paragraphs")},{value:"4A is also named, with a carbon molecular sieve, for nitrogen from air by a pressure-swing cycle that exploits the faster diffusion of oxygen.",cite:m(85,"section 3.4, the only widely used PSA process based on kinetic selectivity")}]},{id:"zeolite5A",label:"Zeolite 5A",family:"zeolite A, calcium form (CaA)",catalogue:"zeolite5A",poreNm:{value:{range:[.5,.5],of:"pore diameter (nominal opening of CaA)"},cite:l("16-9",1454,"Table 16-5, Type 5A (separations); the nominal opening 0.5 nm for CaA is stated on page 16-7")},poreAlt:[{value:"the eight-ring window has a free diameter of about 4.3 angstrom and molecules up to about 5.0 angstrom penetrate it, hence the name 5A",cite:m(21,"text on zeolite A, calcium form")}],polarity:{value:"hydrophilic",cite:l("16-7",1452,"Table 16-3, hydrophilic structured column: 5A (CaA)")},bulkDensity:[{value:{range:[600,660],of:"Type 5A"},cite:l("16-9",1454,"Table 16-5, bulk dry density 0.60-0.66 kg/L")},{value:{range:[670,720],of:"5A"},cite:p(614,"Table 17-1, bulk density 670-720 kg/m3")}],heats:[{sorbate:"O2",kcalPerMol:3.3,cite:m(32,"Table 2.4, O2 on 5A")},{sorbate:"N2",kcalPerMol:5,cite:m(32,"Table 2.4, N2 on 5A")},{sorbate:"Ar",kcalPerMol:3.36,cite:m(32,"Table 2.4, Ar on 5A")},{sorbate:"NH3",kcalPerMol:25,cite:k(41,"Table 2.7, limiting heat of sorption on 5A")}],reactivationC:{value:{range:[200,350],of:"the four molecular sieves 3A, 4A, 5A and 13X (one range for all)"},cite:p(614,"Table 17-1, Reactivation T row")},regeneration:[{value:"Pressure swing: the IsoSiv process separates n-paraffins from branched and cyclic hydrocarbons by size, in one version with an inert hydrogen purge.",cite:l("16-43",1488,"the paragraphs on IsoSiv and on inert purge")}]},{id:"zeolite13X",label:"Zeolite 13X",family:"zeolite X, sodium form (NaX)",catalogue:"zeolite13X",poreNm:{value:{range:[1,1],of:"pore diameter (nominal opening of NaX)"},cite:l("16-9",1454,"Table 16-5, Type 13X (purification); the nominal opening 1.0 nm for NaX is stated on page 16-7")},poreAlt:[{value:"twelve-membered oxygen rings of free diameter about 7.5 angstrom; molecules up to about 8.5 angstrom penetrate with little steric hindrance",cite:m(22,"text on zeolites X and Y")}],polarity:{value:"hydrophilic",cite:l("16-7",1452,"Table 16-3, hydrophilic structured column: 13X (NaX)")},bulkDensity:[{value:{range:[580,640],of:"Type 13X"},cite:l("16-9",1454,"Table 16-5, bulk dry density 0.58-0.64 kg/L")},{value:{range:[610,710],of:"13X"},cite:p(614,"Table 17-1, bulk density 610-710 kg/m3")}],heats:[{sorbate:"N2",kcalPerMol:5,cite:k(41,"Table 2.6, N2 on NaX")},{sorbate:"CO2",kcalPerMol:10,cite:k(41,"Table 2.6, CO2 on NaX")},{sorbate:"H2O",kcalPerMol:18.5,cite:k(41,"Table 2.6, H2O on NaX")},{sorbate:"NH3",kcalPerMol:16,cite:k(41,"Table 2.6, NH3 on NaX")}],reactivationC:{value:{range:[200,350],of:"the four molecular sieves 3A, 4A, 5A and 13X (one range for all)"},cite:p(614,"Table 17-1, Reactivation T row")},regeneration:[{value:"Pressure swing in the enriching cycles the handbook describes: xenon concentrated 80 times from air, nitrogen from air as the heavy product, CO2 from a spacecraft cabin.",cite:l("16-43",1488,"the paragraphs on enriching and dual-reflux cycles")}]},{id:"silicaGel",label:"Silica gel",family:"amorphous silica, unimodal pores",catalogue:null,poreNm:{value:{range:[2,5],of:"average pore diameter"},cite:l("16-9",1454,"Table 16-5, Silica gel (drying, separations)")},poreAlt:[{value:"22 angstrom (2.2 nm) for the high-area gel and 140 angstrom (14 nm) for the low-area gel, both unimodal",cite:m(20,"Table 2.3, Silica gel (1) and (2)")}],polarity:{value:"hydrophilic",cite:l("16-7",1452,"Table 16-3, hydrophilic amorphous column: silica gel")},bulkDensity:[{value:{range:[700,820],of:"silica gel"},cite:l("16-9",1454,"Table 16-5, bulk dry density 0.70-0.82 kg/L")},{value:{range:[700,820],of:"silica gel (720 typical)"},cite:p(614,"Table 17-1, bulk density 700-820 kg/m3")}],heats:[],reactivationC:{value:{range:[120,280],of:"silica gel"},cite:p(614,"Table 17-1, Reactivation T row")},regeneration:[{value:"Regenerated at moderate temperature, 150-200 deg C; above 300 deg C most of the hydroxyls are lost and area and polarity fall.",cite:m(20,"text under Table 2.3")},{value:"Instrument-air dryers still use a pressure-swing cycle of the Skarstrom type with activated alumina or silica gel.",cite:l("16-42",1487,"the paragraph on the Skarstrom cycle")},{value:"The 1994 book says the opposite for PSA in general: silica gel is not commonly used in PSA processes because its physical strength is inferior to that of alumina or zeolite desiccants.  The two sources are shown, not reconciled.",cite:m(21,"text on silica gel")}]},{id:"activatedAlumina",label:"Activated alumina",family:"amorphous Al2O3, unimodal pores",catalogue:null,poreNm:{value:{range:[4,14],of:"average pore diameter, the high-porosity (drying, separations) row; the low-porosity fluoride sorbent is about 7 nm"},cite:l("16-9",1454,"Table 16-5, Aluminas")},poreAlt:[{value:"30-3000 angstrom (3-300 nm), unimodal, specific area 320 m2/g: the two books print different ranges",cite:m(20,"Table 2.3, Act. alumina row")}],polarity:{value:"hydrophilic",cite:l("16-7",1452,"Table 16-3, hydrophilic amorphous column: activated alumina")},bulkDensity:[{value:{range:[850,850],of:"high-porosity alumina"},cite:l("16-9",1454,"Table 16-5, bulk dry density 0.85 kg/L")},{value:{range:[800,800],of:"activated alumina, about"},cite:p(614,"Table 17-1, bulk density about 800 kg/m3")}],heats:[],reactivationC:{value:{range:[150,315],of:"activated alumina"},cite:p(614,"Table 17-1, Reactivation T row")},regeneration:[{value:"The pressure-swing air prepurification unit ahead of a cryogenic plant usually holds activated alumina and regenerates at ambient pressure with a nitrogen purge near 40 percent of the feed.",cite:l("16-43",1488,"the paragraph on PSA prepurification units")},{value:"Instrument-air dryers use a Skarstrom pressure-swing cycle with alumina or silica gel.",cite:l("16-42",1487,"the paragraph on the Skarstrom cycle")}]},{id:"carbonMolecularSieve",label:"Carbon molecular sieve",family:"amorphous carbon with a narrow micropore distribution",catalogue:null,poreNm:{value:{range:[.3,.6],of:"average pore diameter"},cite:l("16-9",1454,"Table 16-5, Carbon molecular sieve (air separation)")},poreAlt:[{value:"effective micropore diameters from about 4 to 9 angstrom (0.4-0.9 nm)",cite:k(8,"text on carbon molecular sieves")}],polarity:{value:"hydrophobic",cite:l("16-7",1452,"Table 16-3, hydrophobic structured column: carbon molecular sieves")},bulkDensity:[{value:{range:[500,700],of:"carbon molecular sieve"},cite:l("16-9",1454,"Table 16-5, bulk dry density 0.5-0.7 kg/L")}],heats:[{sorbate:"O2",kcalPerMol:3.8,cite:m(32,"Table 2.4, O2 on CMS")},{sorbate:"N2",kcalPerMol:3.8,cite:m(32,"Table 2.4, N2 on CMS")},{sorbate:"Ar",kcalPerMol:4,cite:m(32,"Table 2.4, Ar on CMS")}],reactivationC:null,regeneration:[{value:"Pressure swing, rate-selective: nitrogen from air, because oxygen diffuses in much faster than nitrogen although the equilibrium capacities differ little.",cite:l("16-5",1450,"Table 16-1, Rate row: nitrogen from air by PSA using carbon molecular sieve")}]}],le=4.184,Oa={cite:p(640,"the paragraph before Eq. (17-25): the typical range of the heat of adsorption")},G={value:"for the small dipolar molecules H2O and NH3 on zeolite adsorbents the electrostatic contribution is very large and the heat of adsorption reaches 25-30 kcal/mol, a size generally associated with chemisorption",cite:k(30,"section 2.1, opening paragraph")},Z=[{id:"drying",label:"Gas drying",phase:"gas",asks:"Take water from a gas down to a dew point the downstream plant can bear.",notes:[{value:"Zeolites, activated alumina and silica gel all dry pipeline natural gas; alumina and silica gel have the higher equilibrium capacity and are more easily regenerated with waste-level heat, and the low dew point a zeolite reaches matters when the feed goes to a cryogenic plant.  The zeolite type is not named there.",cite:l("16-40",1485,"the TSA applications paragraph on drying")}]},{id:"h2Psa",label:"Hydrogen purification (PSA)",phase:"gas",asks:"Take a 60-70 vol% hydrogen stream to a hydrogen of 99.9 vol% or more.",notes:[{value:"A typical bed has three layers of alumina, activated carbon and zeolites.  The impurities are water vapor, ammonia, carbon oxides, nitrogen, oxygen, methane and heavier hydrocarbons; the handbook does not say which layer takes which, and does not name the zeolite type.  Choupo's case psa01_h2_psa uses zeolite 5A, a choice of the case, not a statement of the handbook.",cite:l("16-42",1487,"the paragraph on hydrogen purification")}]},{id:"airSeparation",label:"Nitrogen and oxygen from air",phase:"gas",asks:"Split air into a nitrogen-rich or an oxygen-rich product by a pressure swing.",notes:[{value:"Oxygen of 85 to 95 percent purity: a LiLSX zeolite has been the preferred adsorbent since the mid-1980s.  Nitrogen up to 99.99 percent: zeolites and carbon molecular sieves in PSA and VSA.  LiX and LiLSX are not among the eight.",cite:l("16-43",1488,"the paragraph on ambient air separation")}]},{id:"vocRecovery",label:"Solvent and VOC recovery from air",phase:"gas",asks:"Remove organic vapors from an air stream, and recover them when it pays.",notes:[{value:"Reticulated styrene-type polymeric resins are in growing use for VOC removal from air; they are not among the eight.",cite:l("16-49",1494,"the end of the paragraph on steam regeneration")}]},{id:"waterTreatment",label:"Water and wastewater treatment",phase:"liquid",asks:"Remove dissolved organics, taste, odor or fluoride from water.",notes:[{value:"In wastewater treatment powdered activated carbon is dosed to enhance biological treatment and is not regenerated: it stays with the sludge.",cite:l("16-38",1483,"the paragraph on nonregenerative systems")}]}],U=[{sep:"drying",ads:"silicaGel",role:"dominant",why:"Cheaper than a zeolite and higher in capacity above about 10 mm Hg of water vapor, but it cannot dry the fluid as low; a silica gel layer at the feed end over a zeolite layer at the product end is common.",cite:p(615,"text on silica gel, section 17.1")},{sep:"drying",ads:"activatedAlumina",role:"dominant",why:"Competes with silica gel with a capacity a bit lower above about 1 mm Hg, but it is physically more robust and is not damaged by liquid water, which silica gel can be.",cite:p(615,"text on activated alumina, section 17.1")},{sep:"drying",ads:"zeolite3A",role:"named",why:"Takes water and excludes hydrocarbons, so reactive streams such as cracked gas are dried without losing product to co-adsorption.",cite:l("16-40",1485,"the TSA applications paragraph on drying")},{sep:"drying",ads:"zeolite4A",role:"named",why:"Pore-closed 4A does the same as 3A: water in, hydrocarbons out.",cite:l("16-40",1485,"the TSA applications paragraph on drying")},{sep:"h2Psa",ads:"activatedAlumina",role:"layer",why:"One of the three layers of a typical hydrogen PSA bed.",cite:l("16-42",1487,"the paragraph on hydrogen purification: layers of alumina, activated carbon and zeolites")},{sep:"h2Psa",ads:"activatedCarbon",role:"layer",why:"One of the three layers of a typical hydrogen PSA bed.",cite:l("16-42",1487,"the paragraph on hydrogen purification")},{sep:"h2Psa",ads:"carbonMolecularSieve",role:"named",why:"Layered beds of activated carbon, zeolite and carbon molecular sieve have also been used.",cite:l("16-42",1487,"the same paragraph, second sentence")},{sep:"airSeparation",ads:"carbonMolecularSieve",role:"dominant",why:"A rate-selective separation: little difference in equilibrium but oxygen diffuses in far faster, so the product at pressure is nitrogen.",cite:m(85,"section 3.4 and Figure 3.15: equilibrium and kinetic data on a carbon molecular sieve")},{sep:"airSeparation",ads:"zeolite4A",role:"named",why:"The same book names 4A, in the form of a modified 4A sieve, for the kinetic route to nitrogen.",cite:m(85,"section 3.4, first paragraph")},{sep:"airSeparation",ads:"zeolite5A",role:"named",why:"Equilibrium route to oxygen: the handbook lists oxygen from air by PSA using LiX and 5A zeolites, and says a LiLSX zeolite has been preferred for oxygen since the mid-1980s.  LiX and LiLSX are not among the eight.",cite:l("16-5",1450,"Table 16-1, Equilibrium row; and page 16-43")},{sep:"airSeparation",ads:"zeolite13X",role:"named",why:"Used in an enriching two-bed cycle that separated nitrogen from air as the heavy product, at an N2 recovery of 23.7 percent.",cite:l("16-43",1488,"the paragraph on enriching PSA cycles")},{sep:"vocRecovery",ads:"activatedCarbon",role:"dominant",why:"Steam regeneration is most commonly applied to carbon in solvent recovery; recovering the VOC from the regeneration stream pays between 500 and 15,000 ppm, and below about 500 ppm adsorption is followed by destruction.",cite:l("16-49",1494,"the paragraph on steam regeneration")},{sep:"waterTreatment",ads:"activatedCarbon",role:"dominant",why:"The largest application of liquid adsorption is carbon treating drinking water and wastewater; contaminant levels are very low and adsorption is strong, so a feed step can last months.",cite:p(639,"the paragraph on liquid-phase carbon")},{sep:"waterTreatment",ads:"activatedAlumina",role:"named",why:"Used in water treatment to remove excess fluoride selectively.",cite:p(615,"text on activated alumina, section 17.1; the handbook's Table 16-5, page 16-9, lists a low-porosity alumina as the fluoride sorbent")}];function Ea(){return Na.map(a=>{const t=U.filter(n=>n.ads===a);return{id:a,count:new Set(t.map(n=>n.sep)).size,dominantIn:t.filter(n=>n.role==="dominant").length}}).sort((a,t)=>t.count-a.count||t.dominantIn-a.dominantIn)}function $(a,t){return U.find(n=>n.sep===a&&n.ads===t)}function Ia(a,t,n){return a*t/n}function ce(a){return a*le}function La(a){if(!/^\s*kind\s+adsorbent\s*;/m.test(a))return null;const t=/^\s*name\s+([^;\s]+)\s*;/m.exec(a),n=/^\s*type\s+"([^"]*)"\s*;/m.exec(a),r=/^\s*rho_bulk\s+([0-9.eE+-]+)\s*;/m.exec(a);return!t||!n||!r?null:{name:t[1],type:n[1],rhoBulk:Number(r[1])}}function Ba(a){if(!/^\s*recordType\s+adsorptionIsotherm\s*;/m.test(a))return null;const t=/^\s*adsorbate\s+([^;\s]+)\s*;/m.exec(a),n=/^\s*model\s+([^;\s]+)\s*;/m.exec(a);if(!t||!n)return null;const r=o=>{const g=new RegExp(`^\\s*${o}\\s+([0-9.eE+-]+)\\s*;`,"m").exec(a);return g?Number(g[1]):null},c=/^\s*quality\s+([^;\s]+)\s*;/m.exec(a),i=/^\s*pressureBasis\s+([^;\s]+)\s*;/m.exec(a);return{adsorbate:t[1],model:n[1],dHads:r("dH_ads"),qMax:r("q_max"),quality:c?c[1]:"unstated",b298:r("b_298"),tRef:r("tRef"),pressureBasis:i?i[1]:"unstated"}}const he=8.314462618,v=1e5;function Q(a){return a.model!=="langmuir"||a.qMax===null||a.b298===null||a.dHads===null||a.tRef===null?null:{adsorbate:a.adsorbate,qMax:a.qMax,b298:a.b298,dHads:a.dHads,tRef:a.tRef,perBar:a.pressureBasis==="partialPressureBar"}}function R(a,t){return a.b298*Math.exp(-a.dHads/he*(1/t-1/a.tRef))}function V(a,t){return a.perBar?t/v:t}function w(a,t,n){const r=R(a,t)*V(a,n);return a.qMax*r/(1+r)}function Ka(a,t,n,r){const c=a.find(o=>o.adsorbate===t);if(!c)return 0;let i=1;for(const o of a)i+=R(o,n)*V(o,r[o.adsorbate]??0);return c.qMax*R(c,n)*V(c,r[t]??0)/i}function P(a,t){return a.qMax*R(a,t)*(a.perBar?1:v)}function J(a,t,n){return P(a,n)/P(t,n)}const Ma={activatedCarbon:[],zeolite5A:[{id:"steady/separation/psa01_h2_psa",why:"hydrogen recovery from reformer gas on a two-bed PSA"}],zeolite13X:[{id:"props/adsorption/isotherm01_eval_13x_co2",why:"the 13X isotherms evaluated for CO2, CH4, H2, N2 and O2"},{id:"batch/adsorber/batch13_breakthrough_co2",why:"a CO2 breakthrough through a fixed bed of 13X"}]},Xa=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- CH4 on activatedCarbon.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/activatedCarbon.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       activatedCarbon;
adsorbate       CH4;

model           langmuir;

parameters
{
    q_max   6.5;      // saturation loading [mol/kg]
    b_298   0.22;     // affinity at tRef [1/bar]
    dH_ads  -18000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Reich, Ziegler & Rogers, Ind. Eng. Chem. Proc. Des. Dev. 19 (1980) 336 (BPL CO2/CH4/CO/N2/H2); Yang (1987/1997) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/activatedCarbon.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Da=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- CO on activatedCarbon.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/activatedCarbon.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       activatedCarbon;
adsorbate       CO;

model           langmuir;

parameters
{
    q_max   6.0;      // saturation loading [mol/kg]
    b_298   0.1;      // affinity at tRef [1/bar]
    dH_ads  -16000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Reich, Ziegler & Rogers, Ind. Eng. Chem. Proc. Des. Dev. 19 (1980) 336 (BPL CO2/CH4/CO/N2/H2); Yang (1987/1997) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/activatedCarbon.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Ga=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- CO2 on activatedCarbon.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/activatedCarbon.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       activatedCarbon;
adsorbate       CO2;

model           langmuir;

parameters
{
    q_max   8.5;      // saturation loading [mol/kg]
    b_298   0.45;     // affinity at tRef [1/bar]
    dH_ads  -25000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Reich, Ziegler & Rogers, Ind. Eng. Chem. Proc. Des. Dev. 19 (1980) 336 (BPL CO2/CH4/CO/N2/H2); Yang (1987/1997) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/activatedCarbon.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Wa=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- H2 on activatedCarbon.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/activatedCarbon.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       activatedCarbon;
adsorbate       H2;

model           langmuir;

parameters
{
    q_max   5.0;      // saturation loading [mol/kg]
    b_298   0.006;    // affinity at tRef [1/bar]
    dH_ads  -7000;    // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Reich, Ziegler & Rogers, Ind. Eng. Chem. Proc. Des. Dev. 19 (1980) 336 (BPL CO2/CH4/CO/N2/H2); Yang (1987/1997) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/activatedCarbon.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,$a=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- N2 on activatedCarbon.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/activatedCarbon.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       activatedCarbon;
adsorbate       N2;

model           langmuir;

parameters
{
    q_max   6.0;      // saturation loading [mol/kg]
    b_298   0.08;     // affinity at tRef [1/bar]
    dH_ads  -14000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Reich, Ziegler & Rogers, Ind. Eng. Chem. Proc. Des. Dev. 19 (1980) 336 (BPL CO2/CH4/CO/N2/H2); Yang (1987/1997) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/activatedCarbon.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Va=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- CH4 on zeolite13X.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite13X.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite13X;
adsorbate       CH4;

model           langmuir;

parameters
{
    q_max   3.6;      // saturation loading [mol/kg]
    b_298   0.35;     // affinity at tRef [1/bar]
    dH_ads  -20000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang (1987/1997); Cavenati, Grande & Rodrigues, J. Chem. Eng. Data 49 (2004) 1095 (CO2/CH4/N2 on 13X) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite13X.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Ja=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- CO2 on zeolite13X.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite13X.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite13X;
adsorbate       CO2;

model           langmuir;

parameters
{
    q_max   5.0;      // saturation loading [mol/kg]
    b_298   9.0;      // affinity at tRef [1/bar]
    dH_ads  -45000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang (1987/1997); Cavenati, Grande & Rodrigues, J. Chem. Eng. Data 49 (2004) 1095 (CO2/CH4/N2 on 13X) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite13X.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Fa=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- H2 on zeolite13X.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite13X.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite13X;
adsorbate       H2;

model           langmuir;

parameters
{
    q_max   4.5;      // saturation loading [mol/kg]
    b_298   0.004;    // affinity at tRef [1/bar]
    dH_ads  -6000;    // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang (1987/1997); Cavenati, Grande & Rodrigues, J. Chem. Eng. Data 49 (2004) 1095 (CO2/CH4/N2 on 13X) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite13X.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Ua=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- N2 on zeolite13X.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite13X.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite13X;
adsorbate       N2;

model           langmuir;

parameters
{
    q_max   3.5;      // saturation loading [mol/kg]
    b_298   0.18;     // affinity at tRef [1/bar]
    dH_ads  -18000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang (1987/1997); Cavenati, Grande & Rodrigues, J. Chem. Eng. Data 49 (2004) 1095 (CO2/CH4/N2 on 13X) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite13X.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Ya=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- O2 on zeolite13X.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite13X.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite13X;
adsorbate       O2;

model           langmuir;

parameters
{
    q_max   3.0;      // saturation loading [mol/kg]
    b_298   0.1;      // affinity at tRef [1/bar]
    dH_ads  -12000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang (1987/1997); Cavenati, Grande & Rodrigues, J. Chem. Eng. Data 49 (2004) 1095 (CO2/CH4/N2 on 13X) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite13X.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Za=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- CH4 on zeolite5A.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite5A.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite5A;
adsorbate       CH4;

model           langmuir;

parameters
{
    q_max   3.2;      // saturation loading [mol/kg]
    b_298   0.4;      // affinity at tRef [1/bar]
    dH_ads  -20000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang, Gas Separation by Adsorption Processes (1987/1997); Ruthven, Principles of Adsorption and Adsorption Processes (Wiley, 1984) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite5A.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,Qa=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- CO on zeolite5A.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite5A.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite5A;
adsorbate       CO;

model           langmuir;

parameters
{
    q_max   3.1;      // saturation loading [mol/kg]
    b_298   0.85;     // affinity at tRef [1/bar]
    dH_ads  -28000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang, Gas Separation by Adsorption Processes (1987/1997); Ruthven, Principles of Adsorption and Adsorption Processes (Wiley, 1984) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite5A.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,et=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- CO2 on zeolite5A.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite5A.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite5A;
adsorbate       CO2;

model           langmuir;

parameters
{
    q_max   4.8;      // saturation loading [mol/kg]
    b_298   7.0;      // affinity at tRef [1/bar]
    dH_ads  -38000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang, Gas Separation by Adsorption Processes (1987/1997); Ruthven, Principles of Adsorption and Adsorption Processes (Wiley, 1984) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite5A.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,at=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- H2 on zeolite5A.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite5A.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite5A;
adsorbate       H2;

model           langmuir;

parameters
{
    q_max   4.0;      // saturation loading [mol/kg]
    b_298   0.013;    // affinity at tRef [1/bar]
    dH_ads  -8000;    // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang, Gas Separation by Adsorption Processes (1987/1997); Ruthven, Principles of Adsorption and Adsorption Processes (Wiley, 1984) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite5A.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,tt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorption equilibrium record --- N2 on zeolite5A.

  What this IS: the pure-component adsorption isotherm of ONE
  (adsorbent x adsorbate) pair --- one record per pair, the pair catalogue of
  the adsorption tree (the file under data/standards/assets/ keeps the
  material's intrinsic identity only).  Single-site Langmuir,

      q = q_max * b(T) * p / (1 + b(T) * p)        [mol/kg, p in bar]

  with van't Hoff affinity anchored at tRef:

      b(T) = b_298 * exp( -dH_ads/R * (1/T - 1/tRef) ),   dH_ads < 0.

  The PSA assembles the COMPETITIVE (extended Langmuir) form across all the
  species records of the same adsorbent; a species with no record here
  adsorbs nothing and reports fully to the raffinate.

  CURATION: migrated 1:1 from data/standards/assets/zeolite5A.dat
  isotherms{} 2026-07-12; numbers unchanged (order-of-magnitude 298 K
  TEACHING fits); re-fit from the primary source below is PENDING --- do not
  trust a design number before that re-fit.  Log: choupoSolve prints the
  competitive loadings per species in the PSA report table.
\\*-----------------------------------------------------------------------------*/

recordType      adsorptionIsotherm;
schemaVersion   1;

adsorbent       zeolite5A;
adsorbate       N2;

model           langmuir;

parameters
{
    q_max   3.0;      // saturation loading [mol/kg]
    b_298   0.25;     // affinity at tRef [1/bar]
    dH_ads  -16000;   // isosteric heat of adsorption [J/mol] (<0, exothermic)
}

tRef            298.15;               // van't Hoff anchor [K]
loadingBasis    molPerKgAdsorbent;    // q = mol adsorbate per kg adsorbent
pressureBasis   partialPressureBar;   // p = partial pressure in bar (b_298 per bar)
quality         teachingOnly;         // historical teaching anchor; not design-grade

provenance
{
    origin    assumed;
    method    "Yang, Gas Separation by Adsorption Processes (1987/1997); Ruthven, Principles of Adsorption and Adsorption Processes (Wiley, 1984) -- representative 298 K teaching fits; re-fit from the primary before design use";
    curation  "migrated 1:1 from data/standards/assets/zeolite5A.dat isotherms{} 2026-07-12; numbers unchanged; re-fit from the primary source pending";
}
`,nt=Object.assign({"../../../../data/standards/assets/Aboudheir2003-CO2-MEA.dat":wa,"../../../../data/standards/assets/BWRO_HIGH_FLUX.dat":ka,"../../../../data/standards/assets/BWRO_HIGH_REJECTION.dat":ja,"../../../../data/standards/assets/Berl-ceramic-13.dat":Ca,"../../../../data/standards/assets/CMX_AMX.dat":Aa,"../../../../data/standards/assets/EUR2C-7P18.dat":Ta,"../../../../data/standards/assets/EurodiaED-100P-50.dat":va,"../../../../data/standards/assets/Generic-16040.dat":ya,"../../../../data/standards/assets/Generic-2540.dat":xa,"../../../../data/standards/assets/Generic-4040.dat":_a,"../../../../data/standards/assets/Generic-8040.dat":fa,"../../../../data/standards/assets/Hiflow-metal-25.dat":ba,"../../../../data/standards/assets/Hiflow-metal-50.dat":ga,"../../../../data/standards/assets/Mellapak-250Y.dat":ua,"../../../../data/standards/assets/MontzB1-200.dat":ma,"../../../../data/standards/assets/MontzB1-250.dat":pa,"../../../../data/standards/assets/MontzB2-300.dat":ha,"../../../../data/standards/assets/NF270-4040.dat":ca,"../../../../data/standards/assets/NF270.dat":la,"../../../../data/standards/assets/NF270_dspmde.dat":da,"../../../../data/standards/assets/NF_DIVALENT_SELECTIVE.dat":oa,"../../../../data/standards/assets/NF_OPEN.dat":ia,"../../../../data/standards/assets/NF_TIGHT.dat":sa,"../../../../data/standards/assets/NORPAC-plastic-35.dat":ra,"../../../../data/standards/assets/NORPAC-plastic-50.dat":na,"../../../../data/standards/assets/PallRing-metal-25.dat":ta,"../../../../data/standards/assets/PallRing-metal-35.dat":aa,"../../../../data/standards/assets/PallRing-metal-50.dat":ea,"../../../../data/standards/assets/PallRing-plastic-25.dat":Qe,"../../../../data/standards/assets/PallRing-plastic-35.dat":Ze,"../../../../data/standards/assets/PallRing-plastic-50.dat":Ye,"../../../../data/standards/assets/PohoreckiMoniuk1988-CO2-OH.dat":Ue,"../../../../data/standards/assets/Raschig-ceramic-25.dat":Fe,"../../../../data/standards/assets/RaschigSuperRing-metal-No0.3.dat":Je,"../../../../data/standards/assets/RaschigSuperRing-metal-No0.5.dat":Ve,"../../../../data/standards/assets/RaschigSuperRing-metal-No1.dat":$e,"../../../../data/standards/assets/RaschigSuperRing-metal-No2.dat":We,"../../../../data/standards/assets/SAC_Na.dat":Ge,"../../../../data/standards/assets/SEPA_CF.dat":De,"../../../../data/standards/assets/SS304.dat":Xe,"../../../../data/standards/assets/SS316.dat":Me,"../../../../data/standards/assets/SW30HR-380.dat":Ke,"../../../../data/standards/assets/SW30HR.dat":Be,"../../../../data/standards/assets/SWRO.dat":Le,"../../../../data/standards/assets/SchockMiquel-DesalRO.dat":Ie,"../../../../data/standards/assets/SchockMiquel-DesalUF.dat":Ee,"../../../../data/standards/assets/SchockMiquel-FilmTecFT30.dat":Oe,"../../../../data/standards/assets/SchockMiquel-Naltex1228.dat":Ne,"../../../../data/standards/assets/SchockMiquel-TorayPEC1000.dat":ze,"../../../../data/standards/assets/Spacer-28mil.dat":qe,"../../../../data/standards/assets/SulzerBX.dat":He,"../../../../data/standards/assets/activatedCarbon.dat":Pe,"../../../../data/standards/assets/aluminium.dat":Re,"../../../../data/standards/assets/carbonSteel.dat":Se,"../../../../data/standards/assets/zeolite13X.dat":we,"../../../../data/standards/assets/zeolite5A.dat":ke}),rt=Object.assign({"../../../../data/standards/parameters/adsorption/equilibria/activatedCarbon/CH4.dat":Xa,"../../../../data/standards/parameters/adsorption/equilibria/activatedCarbon/CO.dat":Da,"../../../../data/standards/parameters/adsorption/equilibria/activatedCarbon/CO2.dat":Ga,"../../../../data/standards/parameters/adsorption/equilibria/activatedCarbon/H2.dat":Wa,"../../../../data/standards/parameters/adsorption/equilibria/activatedCarbon/N2.dat":$a,"../../../../data/standards/parameters/adsorption/equilibria/zeolite13X/CH4.dat":Va,"../../../../data/standards/parameters/adsorption/equilibria/zeolite13X/CO2.dat":Ja,"../../../../data/standards/parameters/adsorption/equilibria/zeolite13X/H2.dat":Fa,"../../../../data/standards/parameters/adsorption/equilibria/zeolite13X/N2.dat":Ua,"../../../../data/standards/parameters/adsorption/equilibria/zeolite13X/O2.dat":Ya,"../../../../data/standards/parameters/adsorption/equilibria/zeolite5A/CH4.dat":Za,"../../../../data/standards/parameters/adsorption/equilibria/zeolite5A/CO.dat":Qa,"../../../../data/standards/parameters/adsorption/equilibria/zeolite5A/CO2.dat":et,"../../../../data/standards/parameters/adsorption/equilibria/zeolite5A/H2.dat":at,"../../../../data/standards/parameters/adsorption/equilibria/zeolite5A/N2.dat":tt});function pe(){const a=[];for(const[t,n]of Object.entries(nt)){const r=La(n);if(!r)continue;const c=[];for(const[i,o]of Object.entries(rt)){if(i.split("/").slice(-2,-1)[0]!==r.name)continue;const C=Ba(o);C&&c.push({path:i.replace(/^(\.\.\/)+/,""),raw:o,pair:C})}c.sort((i,o)=>i.pair.adsorbate.localeCompare(o.pair.adsorbate)),a.push({identity:r,raw:n,path:t.replace(/^(\.\.\/)+/,""),pairs:c})}return a.sort((t,n)=>t.identity.name.localeCompare(n.identity.name))}const K="var(--mantine-color-default-border)",ee={dominant:"dominant",layer:"layer",named:"named"},ae={dominant:"teal",layer:"blue",named:"gray"},st={id:"y",label:"adsorbate in the feed gas, y",min:.05,max:5,step:.05,unit:"wt%",why:"A dilute feed warms the bed by a kelvin or two, a concentrated one by tens of kelvin."},it={id:"dH",label:"heat of adsorption, |dH|",min:1e3,max:4e3,step:100,unit:"kJ/kg",why:"The range the source gives for common adsorbents; the average is 2500."},W=1;function b({cite:a}){const t=de[a.src];return e.jsxs(d,{span:!0,size:"xs",c:"dimmed","data-cite":`${a.src}:${a.page}`,title:`${t.cite} -- p. ${a.page}: ${a.what}`,style:{whiteSpace:"nowrap"},children:[" ","[",t.short," p. ",a.page,"]"]})}function H({children:a}){return e.jsx(u,{"data-pan-x":"",style:{width:"100%",overflowX:"auto"},children:e.jsx(s,{striped:!0,withTableBorder:!0,withColumnBorders:!0,fz:"xs",mt:6,children:a})})}const M=a=>a[0]===a[1]?String(a[0]):`${a[0]}-${a[1]}`;function me(){return e.jsx(d,{span:!0,size:"xs",c:"dimmed",children:"not in the cited sources"})}function ot({a}){return a.heats.length===0?e.jsx(me,{}):e.jsx(e.Fragment,{children:a.heats.map(t=>e.jsxs(d,{size:"xs","data-heat":`${a.id}:${t.sorbate}`,children:[t.sorbate," ",t.kcalPerMol," kcal/mol (",ce(t.kcalPerMol).toFixed(1)," kJ/mol)",e.jsx(b,{cite:t.cite})]},t.sorbate))})}function dt(){return e.jsxs(H,{children:[e.jsx(s.Thead,{children:e.jsxs(s.Tr,{children:[e.jsx(s.Th,{children:"adsorbent"}),e.jsx(s.Th,{children:"pore, nm"}),e.jsx(s.Th,{children:"polarity"}),e.jsx(s.Th,{children:"heat of adsorption, printed"}),e.jsx(s.Th,{children:"TSA reactivation, deg C"})]})}),e.jsx(s.Tbody,{children:A.map(a=>e.jsxs(s.Tr,{"data-adsorbent":a.id,children:[e.jsxs(s.Td,{style:{verticalAlign:"top"},children:[e.jsx(d,{size:"xs",fw:600,children:a.label}),e.jsx(d,{size:"xs",c:"dimmed",children:a.family})]}),e.jsxs(s.Td,{style:{verticalAlign:"top"},children:[e.jsx(d,{size:"xs",fw:600,children:M(a.poreNm.value.range)}),e.jsx(b,{cite:a.poreNm.cite})]}),e.jsxs(s.Td,{style:{verticalAlign:"top"},children:[e.jsx(L,{variant:"light",size:"sm",color:a.polarity.value==="hydrophobic"?"orange":"blue",children:a.polarity.value}),e.jsx(b,{cite:a.polarity.cite})]}),e.jsx(s.Td,{style:{verticalAlign:"top"},children:e.jsx(ot,{a})}),e.jsx(s.Td,{style:{verticalAlign:"top"},children:a.reactivationC?e.jsxs(e.Fragment,{children:[e.jsx(d,{size:"xs",fw:600,children:M(a.reactivationC.value.range)}),e.jsx(d,{size:"xs",c:"dimmed",children:a.reactivationC.value.of}),e.jsx(b,{cite:a.reactivationC.cite})]}):e.jsx(me,{})})]},a.id))})]})}function lt(){return e.jsx(E,{multiple:!0,variant:"separated",mt:8,"data-adsorbent-details":"",children:A.map(a=>e.jsxs(E.Item,{value:a.id,"data-detail":a.id,children:[e.jsx(E.Control,{children:e.jsxs(d,{size:"sm",fw:600,children:[a.label,": where the sources differ, density, regeneration"]})}),e.jsx(E.Panel,{children:e.jsxs(S,{gap:6,children:[e.jsxs(u,{children:[e.jsx(d,{size:"xs",fw:600,children:"Pore size, as a second source prints it"}),a.poreAlt.map((t,n)=>e.jsxs(d,{size:"xs",children:[t.value,e.jsx(b,{cite:t.cite})]},n))]}),e.jsxs(u,{children:[e.jsx(d,{size:"xs",fw:600,children:"Packed bulk density"}),a.bulkDensity.map((t,n)=>e.jsxs(d,{size:"xs","data-bulk":a.id,children:[M(t.value.range)," kg/m3 (",t.value.of,")",e.jsx(b,{cite:t.cite})]},n))]}),e.jsxs(u,{children:[e.jsx(d,{size:"xs",fw:600,children:"How it is regenerated, where the pages say"}),a.regeneration.map((t,n)=>e.jsxs(d,{size:"xs",children:[t.value,e.jsx(b,{cite:t.cite})]},n))]})]})})]},a.id))})}function ct(){const[a,t]=_.useState(1),[n,r]=_.useState(2500),c=Ia(a/100,n,W);return e.jsxs(u,{mt:8,"data-heat-rise":"",children:[e.jsx(f,{of:"assumption",note:"y and the heat of adsorption are set with the two controls"}),e.jsxs(u,{mt:6,style:{display:"grid",gap:14,gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))"},children:[e.jsxs(S,{gap:8,style:{maxWidth:320},children:[e.jsx(Y,{knob:st,value:a,onChange:t,showWhy:!0}),e.jsx(Y,{knob:it,value:n,onChange:r,showWhy:!0}),e.jsxs(ie,{children:["The feed gas is taken at C",e.jsx("sub",{children:"p,f"})," = ",W.toFixed(1)," kJ/(kg K), as the source does."]})]}),e.jsxs(u,{children:[e.jsx(f,{of:"page",note:"Eq. (17-25), redone on this page"}),e.jsxs(d,{size:"sm",mt:6,children:[e.jsx(Ae,{mode:"inline",src:String.raw`\Delta T_{\max} = \frac{${(a/100).toFixed(4)}\times ${n}}{${W.toFixed(1)}} =`})," ",e.jsxs(d,{span:!0,fw:700,"data-rise":"",children:[c.toFixed(c<10?2:1)," K"]})]}),e.jsxs(d,{size:"xs",c:"dimmed",mt:4,children:[c<2?"Under about 1-2 K the source treats the bed as isothermal.":"Above that the source says the temperature wave must be designed for, not ignored.",e.jsx(b,{cite:Oa.cite})]}),e.jsxs(d,{size:"xs",mt:6,children:["Printed heats of adsorption convert at ",le," kJ per kcal. ",G.value.charAt(0).toUpperCase()+G.value.slice(1),".",e.jsx(b,{cite:G.cite})]})]})]})]})}function ht({open:a,setOpen:t}){const n=r=>t(a.includes(r)?a.filter(c=>c!==r):[...a,r]);return e.jsxs(u,{children:[e.jsx(f,{of:"reference",note:"each cell is a sentence of a cited page"}),e.jsxs(H,{children:[e.jsx(s.Thead,{children:e.jsxs(s.Tr,{children:[e.jsx(s.Th,{children:"separation"}),A.map(r=>e.jsx(s.Th,{children:r.label},r.id))]})}),e.jsx(s.Tbody,{children:Z.map(r=>e.jsxs(s.Tr,{"data-sep-row":r.id,children:[e.jsx(s.Td,{children:e.jsx(B,{size:"compact-xs",variant:"subtle",onClick:()=>n(r.id),"aria-expanded":a.includes(r.id),children:r.label})}),A.map(c=>{const i=$(r.id,c.id);return e.jsx(s.Td,{"data-cell":`${r.id}:${c.id}`,style:{textAlign:"center"},children:i?e.jsx(L,{variant:"light",size:"sm",color:ae[i.role],style:{cursor:"pointer",maxWidth:"none"},styles:{label:{whiteSpace:"nowrap",overflowWrap:"normal"}},onClick:()=>n(r.id),children:ee[i.role]}):e.jsx(d,{span:!0,size:"xs",c:"dimmed",children:"–"})},c.id)})]},r.id))})]}),e.jsx(d,{size:"xs",c:"dimmed",mt:4,children:"A dash is a cell no cited page fills. A row opens the sentences of its cells."}),e.jsx(S,{gap:"xs",mt:8,children:Z.map(r=>{const c=U.filter(i=>i.sep===r.id);return e.jsxs(u,{"data-sep-block":r.id,px:"sm",py:8,style:{border:`1px solid ${K}`,borderRadius:4},children:[e.jsxs(X,{gap:6,justify:"space-between",wrap:"nowrap",children:[e.jsxs(d,{size:"sm",fw:600,children:[r.label,e.jsx(L,{ml:6,size:"xs",variant:"outline",color:"gray",children:r.phase})]}),e.jsx(B,{size:"compact-xs",variant:"default",onClick:()=>n(r.id),children:a.includes(r.id)?"hide":"read"})]}),e.jsx(d,{size:"xs",c:"dimmed",children:r.asks}),e.jsx(oe,{in:a.includes(r.id),children:e.jsxs(S,{gap:6,mt:6,children:[c.map(i=>e.jsxs(d,{size:"xs","data-why":`${i.sep}:${i.ads}`,children:[e.jsx(L,{size:"xs",variant:"light",color:ae[i.role],mr:4,children:ee[i.role]}),e.jsxs("b",{children:[A.find(o=>o.id===i.ads).label,"."]})," ",i.why,e.jsx(b,{cite:i.cite})]},i.ads)),r.notes.map((i,o)=>e.jsxs(d,{size:"xs",c:"dimmed","data-note":`${r.id}:${o}`,children:["Also on the page: ",i.value,e.jsx(b,{cite:i.cite})]},o))]})})]},r.id)})})]})}function pt(){const a=Ea(),t=Math.max(1,...a.map(n=>n.count));return e.jsxs(u,{"data-count-bars":"",children:[e.jsx(f,{of:"page",note:"a count of the matrix above, not a measurement of use"}),e.jsx(d,{size:"xs",mt:4,children:"Separations, of five, for which a cited page names the adsorbent. This is breadth in these readings. It is not tonnes, sales or market share: nothing in the four books gives those."}),e.jsx(S,{gap:4,mt:6,children:a.map(n=>{const r=A.find(c=>c.id===n.id);return e.jsxs(X,{gap:8,wrap:"nowrap","data-count":n.id,children:[e.jsx(d,{size:"xs",style:{width:150,flexShrink:0},children:r.label}),e.jsx(u,{style:{height:12,borderRadius:2,minWidth:2,flexShrink:0,width:`${55*n.count/t}%`,background:n.count>0?"var(--mantine-color-teal-6)":"transparent"}}),e.jsxs(d,{size:"xs",children:[n.count,n.dominantIn>0?` (dominant in ${n.dominantIn})`:""]})]},n.id)})})]})}function mt(){const a=_.useMemo(()=>pe(),[]),[t,n]=_.useState(null);return e.jsxs(S,{gap:"sm","data-catalogue":"",children:[e.jsx(f,{of:"reference",note:"records of data/standards/, read as text; marked teachingOnly"}),a.map(r=>{const c=A.find(o=>o.catalogue===r.identity.name),i=Ma[r.identity.name]??[];return e.jsxs(u,{px:"sm",py:8,"data-record":r.identity.name,style:{border:`1px solid ${K}`,borderRadius:4},children:[e.jsxs(d,{size:"sm",fw:600,children:[c?c.label:r.identity.name,e.jsxs(d,{span:!0,size:"xs",c:"dimmed",children:[" (",r.identity.name,": ",r.identity.type,")"]})]}),e.jsxs(d,{size:"xs","data-record-density":r.identity.name,children:["Packed bulk density in the record: ",e.jsxs("b",{children:[r.identity.rhoBulk," kg/m3"]}),".",c&&c.bulkDensity.map(o=>{const g=r.identity.rhoBulk>=o.value.range[0]&&r.identity.rhoBulk<=o.value.range[1];return e.jsxs(d,{span:!0,size:"xs",c:g?"dimmed":"orange",children:[" ",de[o.cite.src].short,": ",M(o.value.range)," kg/m3, the record is ",g?"inside":"outside","."]},o.cite.src)})]}),e.jsxs(H,{children:[e.jsx(s.Thead,{children:e.jsxs(s.Tr,{children:[e.jsx(s.Th,{children:"gas"}),e.jsx(s.Th,{children:"model"}),e.jsx(s.Th,{children:"q_max, mol/kg"}),e.jsx(s.Th,{children:"record heat, kJ/mol"}),e.jsx(s.Th,{children:"book heat for the same pair"})]})}),e.jsx(s.Tbody,{children:r.pairs.map(o=>{const g=c?.heats.find(C=>C.sorbate===o.pair.adsorbate);return e.jsxs(s.Tr,{"data-pair":`${r.identity.name}:${o.pair.adsorbate}`,children:[e.jsx(s.Td,{children:o.pair.adsorbate}),e.jsx(s.Td,{children:o.pair.model}),e.jsx(s.Td,{children:o.pair.qMax??"-"}),e.jsx(s.Td,{children:o.pair.dHads!==null?(o.pair.dHads/1e3).toFixed(1):"-"}),e.jsx(s.Td,{children:g?e.jsxs(e.Fragment,{children:[(-ce(g.kcalPerMol)).toFixed(1),e.jsx(b,{cite:g.cite})]}):e.jsx(d,{span:!0,size:"xs",c:"dimmed",children:"not printed"})})]},o.pair.adsorbate)})})]}),e.jsxs(d,{size:"xs",c:"dimmed",children:["The pair records are marked ",r.pairs[0]?.pair.quality??"unstated",": teaching anchors, not design data."]}),e.jsxs(X,{gap:6,mt:6,children:[e.jsx(B,{size:"compact-xs",variant:"default",onClick:()=>n(t===r.identity.name?null:r.identity.name),children:t===r.identity.name?"hide the record":`open ${r.path}`}),i.map(o=>e.jsxs(B,{size:"compact-xs",variant:"light",onClick:()=>Ce(je(o.id)),children:["open the case ",o.id.split("/").pop()]},o.id))]}),i.map(o=>e.jsxs(d,{size:"xs",c:"dimmed",children:[o.id.split("/").pop(),": ",o.why,"."]},o.id)),i.length===0&&e.jsx(d,{size:"xs",c:"dimmed","data-no-case":r.identity.name,children:"No tutorial case uses this adsorbent yet; the record and its pair records are in the catalogue for a case to name."}),e.jsx(oe,{in:t===r.identity.name,children:e.jsx(u,{component:"pre",mt:6,p:"xs","data-record-raw":r.identity.name,style:{fontSize:11,overflowX:"auto",border:`1px solid ${K}`,borderRadius:4},children:r.raw})})]},r.identity.name)}),e.jsxs(d,{size:"xs",c:"dimmed",children:["The five that have no record are named in the table above and are not in the catalogue:"," ",A.filter(r=>r.catalogue===null).map(r=>r.label).join(", "),"."]})]})}const ue={border:`1px solid ${K}`,borderRadius:6},te=273.15,ut=[10,25,40,60],gt=[100,150,200,250,300],bt=[1,5,10,20],ft=[.01,.05,.1,.5],ne=["var(--mantine-color-blue-6)","var(--mantine-color-orange-6)","var(--mantine-color-teal-6)","var(--mantine-color-grape-6)","var(--mantine-color-red-6)","var(--mantine-color-gray-6)"],ge=a=>A.find(t=>t.catalogue===a)?.label??a,q="parameters of the pair records under data/standards/parameters/adsorption/equilibria/";function z({n:a,title:t,children:n}){return e.jsxs(u,{p:"xs","data-example":a,style:ue,children:[e.jsxs(Te,{order:5,children:["Example ",a,". ",t]}),e.jsx(S,{gap:6,mt:4,children:n})]})}function I({label:a,value:t,values:n,unit:r,onChange:c,id:i}){return e.jsxs(u,{"data-choice":i,children:[e.jsxs(d,{size:"xs",fw:600,children:[a,", ",r]}),e.jsx(se,{size:"xs",value:String(t),"aria-label":`${a}, ${r}`,data:n.map(o=>String(o)),onChange:o=>c(Number(o))})]})}function _t(a,t,n=80){const r=Math.log10(a),c=Math.log10(t);return Array.from({length:n+1},(i,o)=>Math.pow(10,r+(c-r)*o/n))}function xt({c:a,names:t,setName:n,setTAdsC:r,setTRegC:c,setPHigh:i,setPLow:o}){const g=_.useMemo(()=>_t(.01,20),[]),C=a.pairs.flatMap((x,D)=>{const N=ne[D%ne.length];return[{name:`${x.adsorbate}, ${a.tAdsC} °C`,color:N,line:g.map(T=>[T,w(x,a.tAds,T*v)]),points:[a.pLow,a.pHigh].map(T=>[T,w(x,a.tAds,T*v)])},{name:`${x.adsorbate}, ${a.tRegC} °C`,color:N,dash:"5 4",line:g.map(T=>[T,w(x,a.tReg,T*v)])}]});return e.jsx(u,{"data-isotherm-bench":"",p:"xs",style:ue,children:e.jsxs(u,{style:{display:"grid",gap:14,gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))"},children:[e.jsxs(S,{gap:8,children:[e.jsx(f,{of:"assumption",note:"the five controls; the examples of the chapter follow them"}),e.jsxs(u,{"data-choice":"adsorbent",children:[e.jsx(d,{size:"xs",fw:600,children:"Adsorbent (catalogue record)"}),e.jsx(se,{size:"xs",value:a.record.identity.name,"aria-label":"Adsorbent",data:t.map(x=>({value:x,label:ge(x)})),onChange:n})]}),e.jsx(I,{id:"tAds",label:"Adsorption temperature",unit:"°C",value:a.tAdsC,values:ut,onChange:r}),e.jsx(I,{id:"tReg",label:"Regeneration temperature",unit:"°C",value:a.tRegC,values:gt,onChange:c}),e.jsx(I,{id:"pHigh",label:"Partial pressure during adsorption",unit:"bar",value:a.pHigh,values:bt,onChange:i}),e.jsx(I,{id:"pLow",label:"Partial pressure after regeneration",unit:"bar",value:a.pLow,values:ft,onChange:o}),e.jsxs(ie,{children:["Packed bulk density of the record: ",a.record.identity.rhoBulk," kg/m3. Gases with a Langmuir pair record: ",a.pairs.map(x=>x.adsorbate).join(", "),"."]})]}),e.jsxs(u,{style:{minWidth:0},children:[e.jsx(f,{of:["page","reference"],note:q,arithmetic:"q = q_max b p/(1 + b p), b(T) = b_298 exp(-dH_ads/R (1/T - 1/tRef)), pure gas"}),e.jsx(qa,{series:C,xlog:!0,yZero:!1,xLabel:"partial pressure p, bar (logarithmic)",yLabel:"loading q, mol/kg",ariaLabel:`Pure-gas Langmuir isotherms on ${a.label} at ${a.tAdsC} and ${a.tRegC} degrees Celsius`}),e.jsxs(d,{size:"xs",c:"dimmed",children:["Pure-gas isotherms on ",a.label,": solid at ",a.tAdsC," °C (",h(a.tAds,5)," K), dashed at ",a.tRegC," °C (",h(a.tReg,5)," K). The points are the two partial pressures of the pressure swing, ",a.pLow," and ",a.pHigh," bar."]})]})]})})}const F=a=>a>=100?a.toFixed(0):h(a,3),be=a=>[...a.pairs].sort((t,n)=>P(n,a.tAds)-P(t,a.tAds))[0],fe=a=>[...a.pairs].sort((t,n)=>P(t,a.tAds)-P(n,a.tAds))[0];function yt({c:a}){const t=be(a),n=fe(a);return e.jsxs(X,{gap:8,wrap:"wrap",align:"center","data-opening-number":"",children:[e.jsxs(d,{size:"sm",children:["On ",a.label," at ",a.tAdsC," °C the pair records give an equilibrium selectivity of ",t.adsorbate," over ",n.adsorbate," of ",F(J(t,n,a.tAds)),"."]}),e.jsx(f,{of:["page","reference"],note:q,arithmetic:"selectivity = (q_max b)_i / (q_max b)_j at the adsorption temperature"})]})}function vt({c:a}){const t=be(a);return e.jsxs(z,{n:1,title:"Affinity and pure-gas loading at the adsorption temperature",children:[e.jsx(f,{of:["page","reference"],note:q,arithmetic:"b(T) = b_298 exp(-dH_ads/R (1/T - 1/tRef)); q = q_max b p/(1 + b p)"}),e.jsxs(d,{size:"xs",children:[a.label,", ",a.tAdsC," °C (",h(a.tAds,5)," K), p = ",a.pHigh," bar. For ",t.adsorbate," the record gives b",e.jsx("sub",{children:"298"})," = ",t.b298," 1/bar, ΔH",e.jsx("sub",{children:"ads"})," = ",t.dHads," J/mol and T",e.jsx("sub",{children:"ref"})," = ",t.tRef," K, so b = ",t.b298," × exp[",h(-t.dHads/he,5)," K × (1/",h(a.tAds,5)," − 1/",t.tRef,") 1/K] = ",e.jsxs("b",{"data-affinity":t.adsorbate,children:[h(R(t,a.tAds),4)," 1/bar"]})," and q = ",t.qMax," × ",h(R(t,a.tAds)*a.pHigh,4)," / (1 + ",h(R(t,a.tAds)*a.pHigh,4),") = ",e.jsxs("b",{children:[h(w(t,a.tAds,a.pHigh*v),4)," mol/kg"]}),"."]}),e.jsxs(H,{children:[e.jsx(s.Thead,{children:e.jsxs(s.Tr,{children:[e.jsx(s.Th,{children:"gas"}),e.jsx(s.Th,{children:"q_max, mol/kg"}),e.jsx(s.Th,{children:"b_298, 1/bar"}),e.jsx(s.Th,{children:"heat of adsorption, kJ/mol"}),e.jsxs(s.Th,{children:["b at ",a.tAdsC," °C, 1/bar"]}),e.jsx(s.Th,{children:"q_max b, mol/(kg bar)"}),e.jsxs(s.Th,{children:["q at ",a.pHigh," bar, mol/kg"]})]})}),e.jsx(s.Tbody,{children:a.pairs.map(n=>e.jsxs(s.Tr,{"data-ex1":n.adsorbate,children:[e.jsx(s.Td,{children:n.adsorbate}),e.jsx(s.Td,{children:n.qMax}),e.jsx(s.Td,{children:n.b298}),e.jsx(s.Td,{children:(n.dHads/1e3).toFixed(1)}),e.jsx(s.Td,{children:h(R(n,a.tAds),4)}),e.jsx(s.Td,{children:h(P(n,a.tAds),4)}),e.jsx(s.Td,{children:h(w(n,a.tAds,a.pHigh*v),4)})]},n.adsorbate))})]}),e.jsx(d,{size:"xs",c:"dimmed",children:"The product q_max b is the slope of the isotherm at zero pressure. The first three columns are the record; the last three are this page's arithmetic."})]})}function Tt({c:a}){const t=a.pHigh*v/a.pairs.length,n=Object.fromEntries(a.pairs.map(r=>[r.adsorbate,t]));return e.jsxs(z,{n:2,title:"Loading from an equimolar mixture",children:[e.jsx(f,{of:["page","reference"],note:q,arithmetic:"q_i = q_max,i b_i p_i / (1 + sum_j b_j p_j), every p_j = P / (number of gases)"}),e.jsxs(d,{size:"xs",children:["An equimolar mixture of the ",a.pairs.length," gases at a total pressure of ",a.pHigh," bar and ",a.tAdsC," °C: each partial pressure is ",h(t/v,3)," bar."]}),e.jsxs(H,{children:[e.jsx(s.Thead,{children:e.jsxs(s.Tr,{children:[e.jsx(s.Th,{children:"gas"}),e.jsx(s.Th,{children:"alone at its partial pressure, mol/kg"}),e.jsx(s.Th,{children:"in the mixture, mol/kg"}),e.jsx(s.Th,{children:"ratio"})]})}),e.jsx(s.Tbody,{children:a.pairs.map(r=>{const c=w(r,a.tAds,t),i=Ka(a.pairs,r.adsorbate,a.tAds,n);return e.jsxs(s.Tr,{"data-ex2":r.adsorbate,children:[e.jsx(s.Td,{children:r.adsorbate}),e.jsx(s.Td,{children:h(c,4)}),e.jsx(s.Td,{children:h(i,4)}),e.jsx(s.Td,{children:h(i/c,3)})]},r.adsorbate)})})]}),e.jsx(d,{size:"xs",c:"dimmed",children:"The ratio is (1 + b_i p_i)/(1 + sum_j b_j p_j). The denominator is the same for every gas, so the gas of smallest affinity keeps the smallest fraction of its loading."})]})}function At(){const a=$("airSeparation","carbonMolecularSieve"),t=$("drying","zeolite3A"),n=A.find(r=>r.id==="zeolite5A").regeneration[0];return e.jsxs(S,{gap:4,"data-cited-bases":"",children:[e.jsx(f,{of:"reference",note:"sentences of the cited pages"}),e.jsxs(d,{size:"xs","data-basis":"rate",children:[e.jsx("b",{children:"Rate, carbon molecular sieve."})," ",a.why,e.jsx(b,{cite:a.cite})]}),e.jsxs(d,{size:"xs","data-basis":"sieving",children:[e.jsx("b",{children:"Sieving, zeolite 3A."})," ",t.why,e.jsx(b,{cite:t.cite})]}),e.jsxs(d,{size:"xs","data-basis":"size",children:[e.jsx("b",{children:"Sieving, zeolite 5A."})," ",n.value,e.jsx(b,{cite:n.cite})]})]})}function Ct({c:a}){const t=fe(a);return e.jsxs(z,{n:3,title:"Equilibrium selectivity over the least adsorbed gas",children:[e.jsx(f,{of:["page","reference"],note:q,arithmetic:"selectivity = (q_max b)_i / (q_max b)_j, each b at the stated temperature"}),e.jsxs(d,{size:"xs",children:[a.label,"; the gas of smallest q_max b at ",a.tAdsC," °C is ",t.adsorbate,"."]}),e.jsxs(H,{children:[e.jsx(s.Thead,{children:e.jsxs(s.Tr,{children:[e.jsx(s.Th,{children:"gas i"}),e.jsxs(s.Th,{children:["selectivity over ",t.adsorbate," at ",a.tAdsC," °C"]}),e.jsxs(s.Th,{children:["at ",a.tRegC," °C"]})]})}),e.jsx(s.Tbody,{children:a.pairs.filter(n=>n!==t).map(n=>e.jsxs(s.Tr,{"data-ex3":n.adsorbate,children:[e.jsx(s.Td,{children:n.adsorbate}),e.jsx(s.Td,{children:F(J(n,t,a.tAds))}),e.jsx(s.Td,{children:F(J(n,t,a.tReg))})]},n.adsorbate))})]}),e.jsx(d,{size:"xs",c:"dimmed",children:"Where the heat of adsorption of gas i is larger in magnitude than that of the reference gas, the selectivity falls as the temperature rises."})]})}function re({c:a,swing:t}){const n=a.record.identity.rhoBulk,r=a.pairs.map(i=>{const o=w(i,a.tAds,a.pHigh*v),g=t==="TSA"?w(i,a.tReg,a.pHigh*v):w(i,a.tAds,a.pLow*v);return{l:i,hi:o,lo:g,dq:o-g}}),c=t==="TSA"?`${a.tRegC} °C, ${a.pHigh} bar`:`${a.tAdsC} °C, ${a.pLow} bar`;return e.jsxs(z,{n:t==="TSA"?4:5,title:t==="TSA"?"Working capacity of a temperature swing":"Working capacity of a pressure swing",children:[e.jsx(f,{of:["page","reference"],note:q,arithmetic:t==="TSA"?"dq = q(T_ads, p_H) - q(T_reg, p_H); per volume of bed, rho_bulk dq":"dq = q(T_ads, p_H) - q(T_ads, p_L); per volume of bed, rho_bulk dq"}),e.jsxs(d,{size:"xs",children:[a.label,", pure gas, adsorption at ",a.tAdsC," °C and ",a.pHigh," bar, regeneration to ",c,"; packed bulk density ",n," kg/m3."]}),e.jsxs(H,{children:[e.jsx(s.Thead,{children:e.jsxs(s.Tr,{children:[e.jsx(s.Th,{children:"gas"}),e.jsx(s.Th,{children:"q after adsorption, mol/kg"}),e.jsx(s.Th,{children:"q after regeneration, mol/kg"}),e.jsx(s.Th,{children:"working capacity, mol/kg"}),e.jsx(s.Th,{children:"fraction given back"}),e.jsx(s.Th,{children:"per volume of bed, mol/m3"})]})}),e.jsx(s.Tbody,{children:r.map(i=>e.jsxs(s.Tr,{"data-swing":`${t}:${i.l.adsorbate}`,children:[e.jsx(s.Td,{children:i.l.adsorbate}),e.jsx(s.Td,{children:h(i.hi,4)}),e.jsx(s.Td,{children:h(i.lo,4)}),e.jsx(s.Td,{children:h(i.dq,4)}),e.jsx(s.Td,{children:h(i.dq/i.hi,3)}),e.jsx(s.Td,{children:h(n*i.dq,4)})]},i.l.adsorbate))})]})]})}function Lt(){const[a,t]=_.useState([]),n=_.useMemo(()=>pe(),[]),r=_.useMemo(()=>n.filter(j=>j.pairs.some(ve=>Q(ve.pair)!==null)),[n]),[c,i]=_.useState("zeolite13X"),[o,g]=_.useState(40),[C,x]=_.useState(200),[D,N]=_.useState(1),[T,_e]=_.useState(.1),O=r.find(j=>j.identity.name===c)??r[0],y=O?{record:O,label:ge(O.identity.name),pairs:O.pairs.map(j=>Q(j.pair)).filter(j=>j!==null),tAds:o+te,tReg:C+te,tAdsC:o,tRegC:C,pHigh:D,pLow:T}:null,xe=[{id:"isotherms",title:"Isotherms of the catalogue adsorbents",pieces:[{kind:"bench",node:y?e.jsx(xt,{c:y,names:r.map(j=>j.identity.name),setName:i,setTAdsC:g,setTRegC:x,setPHigh:N,setPLow:_e}):e.jsx(d,{size:"sm",children:"The catalogue holds no adsorbent with a Langmuir pair record."})}]},{id:"classes",title:"Classes of adsorbent",pieces:[{kind:"step",n:1},{kind:"bench",node:e.jsx(f,{of:"reference",note:"every value beside its page"})},{kind:"bench",node:e.jsx(dt,{})}]},{id:"pores",title:"Pore size and surface polarity",pieces:[{kind:"step",n:2},{kind:"bench",node:e.jsx(lt,{})}]},{id:"equilibrium",title:"Adsorption equilibrium",pieces:[{kind:"step",n:3},...y?[{kind:"bench",node:e.jsx(vt,{c:y})},{kind:"bench",node:e.jsx(Tt,{c:y})}]:[]]},{id:"selectivity",title:"Selectivity",pieces:[{kind:"step",n:4},...y?[{kind:"bench",node:e.jsx(Ct,{c:y})}]:[],{kind:"bench",node:e.jsx(At,{})}]},{id:"working-capacity",title:"Working capacity and regeneration",pieces:[{kind:"step",n:5},...y?[{kind:"bench",node:e.jsx(re,{c:y,swing:"TSA"})},{kind:"bench",node:e.jsx(re,{c:y,swing:"PSA"})}]:[]]},{id:"heat",title:"Heat of adsorption and temperature rise",pieces:[{kind:"step",n:6},{kind:"bench",node:e.jsx(z,{n:6,title:"Largest temperature rise of a bed",children:e.jsx(ct,{})})}]},{id:"matrix",title:"Selection by separation",pieces:[{kind:"step",n:7},{kind:"bench",node:e.jsx(ht,{open:a,setOpen:t})},{kind:"bench",node:e.jsx(pt,{})}]},{id:"catalogue",title:"Catalogue records and cases",pieces:[{kind:"step",n:8},{kind:"bench",node:e.jsx(mt,{})}]}],ye={form:"handbook",title:"Selection of an adsorbent",question:Ha,openingNumber:y?e.jsx(yt,{c:y}):void 0,steps:Pa,quiz:Ra,limits:Sa,blocks:xe};return e.jsx(za,{tool:"adsorbent-selection",doc:ye})}export{Lt as AdsorbentSelectionTool,W as CP_FEED,b as CiteMark,it as DH_KNOB,bt as P_HIGH_BAR,ft as P_LOW_BAR,ut as T_ADS_C,gt as T_REG_C,st as Y_KNOB,Lt as default};
