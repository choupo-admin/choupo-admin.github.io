import{_ as h,e as u,d as p}from"./electrolyteSection-BU8-O9Nk.js";import{a as f,_ as y}from"./Na-Cl-B9wDceZj.js";import{u as v}from"./electrolyteModels-D0yuCbIf.js";const g=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,b=`/*--------------------------------*- Choupo -*--------------------------------*\\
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

`,C=`/*--------------------------------*- Choupo -*--------------------------------*\\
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

`,_=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,w=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,R=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,E=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,T=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,s=Object.assign({"../../../../data/curation/electrolytes/Ca-Cl/constant/experiments/Ca-Cl.dat":w,"../../../../data/curation/electrolytes/K-Cl/constant/experiments/K-Cl.dat":R,"../../../../data/curation/electrolytes/Na-Cl/constant/experiments/Na-Cl.dat":E,"../../../../data/curation/electrolytes/Na-SO4/constant/experiments/Na-SO4.dat":T}),N=Object.assign({"../../../../data/standards/parameters/eNRTL/Ca-Cl.dat":g,"../../../../data/standards/parameters/eNRTL/K-Cl.dat":b,"../../../../data/standards/parameters/eNRTL/Na-Cl.dat":C,"../../../../data/standards/parameters/eNRTL/Na-SO4.dat":_}),c=Object.assign({"../../../../data/standards/parameters/Pitzer/pairs/Ca-Cl.dat":p,"../../../../data/standards/parameters/Pitzer/pairs/K-Cl.dat":y,"../../../../data/standards/parameters/Pitzer/pairs/Mg-SO4.dat":u,"../../../../data/standards/parameters/Pitzer/pairs/Na-Cl.dat":f,"../../../../data/standards/parameters/Pitzer/pairs/Na-SO4.dat":h}),d=e=>e.replace(/^(\.\.\/)+/,""),l=e=>`${e.cation}-${e.anion}`;function k(e){const n=l(e),t=Object.keys(s).find(o=>o.endsWith(`/${n}/constant/experiments/${n}.dat`));if(!t)throw new Error(`electrolyteModelsData: no measured table bundled for ${n}`);return v(e.id,d(t),s[t])}function x(e){const n=l(e),t=Object.keys(s).find(o=>o.endsWith(`/${n}/constant/experiments/${n}.dat`));if(!t)throw new Error(`electrolyteModelsData: no measured table bundled for ${n}`);return s[t]}const S=e=>e.file.replace(/\/constant\/experiments\/[^/]+$/,"");function L(e,n){const t=n==="eNRTL"?N:c,o=l(e),a=Object.keys(t).find(m=>m.endsWith(`/${o}.dat`));if(!a)return null;const r=t[a].replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,""),i=m=>new RegExp(`\\b${m}\\s+"([^"]*)"\\s*;`).exec(r)?.[1]??"";return{model:n,file:d(a),source:i("source"),fittedInCase:i("fittedInCase")}}function P(e,n){if(!e)return{inSample:!1,heldOutRows:!1,why:"no record"};if(e.fittedInCase&&e.fittedInCase===S(n))return{inSample:!0,heldOutRows:!0,why:`regressed in ${e.fittedInCase} to this table, every fourth row held out`};const t=/^(?:[A-Z][.-]\s*)*(?:[A-Z]\.\s*)*([A-Z][a-z]+)/.exec(n.source.replace(/^\s+/,""))?.[1]??"";return t&&new RegExp(`\\b${t}\\b`).test(e.source)?{inSample:!0,heldOutRows:!1,why:`its source line names ${t}, the author of this table: a refit to it`}:{inSample:!1,heldOutRows:!1,why:"not regressed to this table here; but the source it names fitted the parameters to measurements of this salt at 25 °C, so the error is the quality of a fit, not a prediction"}}function K(e){const n=l(e),t=Object.keys(c).find(i=>i.endsWith(`/${n}.dat`));if(!t)return null;const o=c[t].replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,""),a=i=>Number(new RegExp(`\\b${i}\\s+([-0-9.eE+]+)\\s*;`).exec(o)?.[1]),r={beta0:a("beta0"),beta1:a("beta1"),beta2:a("beta2"),Cphi:a("Cphi"),alpha1:a("alpha1"),alpha2:a("alpha2")};return Object.values(r).every(Number.isFinite)?r:null}export{g as _,b as a,C as b,_ as c,x as d,l as e,K as f,P as i,k as m,L as p};
