import{c as _,b as P,a as z,_ as E}from"./H-SO4-C2s9HQsK.js";import{e as D,_ as w,d as O,c as S}from"./ElectrolyteModelsTool-DmA-XywA.js";import{a as A,_ as T}from"./Na-Cl-B9wDceZj.js";import{_ as R,a as x}from"./NH4-Cl-0QyhO96j.js";import{fn as I,fm as k,fl as V}from"./index-B4uNpJ67.js";import{d as u}from"./electrolyteSection-CPoc0s16.js";const N=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ag / NO3 in aqueous
  solution (AgNO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ag-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row AgNO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 13.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00823 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ag; anion NO3; }

parameters
{
    beta0 -0.07102;
    beta1 -0.16793;
    beta2 0.0;
    Cphi 0.00322;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,H=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Al / Cl in aqueous
  solution (AlCl3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Al-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table IV (3-1),
  p. 181 (row AlCl3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 1.800 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.0088 (the paper's SD column).
  CAUTION: a trivalent-metal chloride fitted as a fully dissociated salt up to 1.800 mol/kg;
  a speciation case that also hydrolyses Al double-counts the association.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Al; anion Cl; }

parameters
{
    beta0 0.68627;
    beta1 6.0203;
    beta2 0.0;
    Cphi 0.00810;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table IV";
`,M=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ba / Acetate in aqueous
  solution (Ba(Ac)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ba-Acetate pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Ba(Ac)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 3.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00663 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ba; anion Acetate; }

parameters
{
    beta0 0.28725;
    beta1 2.87507;
    beta2 0.0;
    Cphi -0.04539;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,K=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ba(2+) / Br(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ba-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ba; anion Br; }

parameters
{
    beta0 0.31455;
    beta1 1.56975;
    beta2 0.0;
    Cphi -0.0159576;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,G=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ba(2+) / Cl(-) in aqueous
  solution, 25 C.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ba-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source (C661, 2026-12-09): Monnin, Chem. Geol. 153 (1999) 187-209, Appendix
  A, Table 3 (p. 205, row BaCl2, set (e) = Monnin 1995), evaluated at 298.15 K
  from his ten-term temperature function Eq. (A1) (p. 205).  Printed
  constants: beta0 a1..a6 = 34.383140, 6.375e-4, -1336.53, -5.302131, 0,
  4.608725e-6; beta1 = -104.2305, 3.225e-3, 4374.11, 15.87517, 0,
  -6.77403e-6; Cphi = -24.12012, -1.537e-4, 787.1978, 3.903953, 0, -1.10262e-5,
  a9 8.76150e-9.  This set belongs WITH Monnin's barite Ksp (barite.dat,
  bariteMonnin1999): a barite saturation index is only as good as the pair
  of numbers is consistent (Monnin 1988, p. 290: "the Ksp is to be used with
  the activity coefficients it was derived with").
  Replaces (C661) the earlier Appelo (2015) set 0.5268 / 0.687 / -0.143, whose
  partner Ksp is PHREEQC's; no shipped case used the pair.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ba; anion Cl; }

parameters
{
    beta0 0.29075;
    beta1 1.25002;
    beta2 0.0;
    Cphi -0.030467;
    alpha1 2.0;
    alpha2 12.0;
}

source "Monnin, Chem. Geol. 153 (1999) 187-209, Appendix A, Table 3 (p. 205, BaCl2 row, Monnin 1995 set) evaluated at 298.15 K with Eq. (A1)";
`,W=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ba / ClO4 in aqueous
  solution (Ba(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ba-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Ba(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 5.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01015 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ba; anion ClO4; }

parameters
{
    beta0 0.32673;
    beta1 2.53859;
    beta2 0.0;
    Cphi -0.01576;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,q=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Ba)1(I)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569 (Table 28, p. 299 (m, gamma, phi, a_w), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.9 mol/kg at 298.15 K
  (15 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.358 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.225 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Ba-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ba; anion I; }

parameters
{
    beta0   0.4023487171;
    beta1   1.936248195;
    beta2   0;
    Cphi    -0.009575650764;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569, Table 28, p. 299 (m, gamma, phi, a_w), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Ba-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.3580;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Ba-I.dat";
            doi       "10.1063/1.555569";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1535;
        phiAAD_pct   0.1560;
        max_pct      0.3580;
        nPoints      15;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1350;
        phiAAD_pct   0.1078;
        max_pct      0.2248;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.9; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,B=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ba / NO3 in aqueous
  solution (Ba(NO3)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ba-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Ba(NO3)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 0.400 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00138 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ba; anion NO3; }

parameters
{
    beta0 -0.04371;
    beta1 1.11778;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,J=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ba(2+) / OH(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ba-OH pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ba; anion OH; }

parameters
{
    beta0 0.17175;
    beta1 1.2;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,L=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ca(2+) / Br(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ca-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ca; anion Br; }

parameters
{
    beta0 0.3816;
    beta1 1.613;
    beta2 0.0;
    Cphi -0.00257;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,F=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ca / ClO4 in aqueous
  solution (Ca(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ca-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Ca(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 6.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01730 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ca; anion ClO4; }

parameters
{
    beta0 0.47924;
    beta1 2.16287;
    beta2 0.0;
    Cphi -0.00837;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,U=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ca(2+) / HCO3(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ca-HCO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Appl. Geochem. 55 (2015) 62 -- full provenance string in
  the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ca; anion HCO3; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.4;
    beta1 2.977;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";
`,Y=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Ca)1(I)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569 (Table 22, p. 293 (m, gamma, phi, a_w), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.9 mol/kg at 298.15 K
  (15 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.32 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.227 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Ca-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ca; anion I; }

parameters
{
    beta0   0.4313962684;
    beta1   1.876698418;
    beta2   0;
    Cphi    0.001082762324;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569, Table 22, p. 293 (m, gamma, phi, a_w), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Ca-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.3201;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Ca-I.dat";
            doi       "10.1063/1.555569";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1533;
        phiAAD_pct   0.1497;
        max_pct      0.3201;
        nPoints      15;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1425;
        phiAAD_pct   0.1074;
        max_pct      0.2268;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.9; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Z=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ca / NO3 in aqueous
  solution (Ca(NO3)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ca-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Ca(NO3)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 6.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01346 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ca; anion NO3; }

parameters
{
    beta0 0.17030;
    beta1 2.02106;
    beta2 0.0;
    Cphi -0.00690;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,$=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ca(2+) / OH(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ca-OH pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Carries a nonzero beta2 term (with alpha2) -- the extra short-range virial
  used for strongly associating pairs.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ca; anion OH; }

parameters
{
    beta0 -0.1747;
    beta1 -0.2303;
    beta2 -5.72;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,j=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CaBOH4 / Cl in aqueous solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial expansion --
  consumed by the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation)
  activity engines.
  Source: Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773, read from the page
  image (the PRIMARY; the earlier record was transcribed from the public-domain
  databank that carries the same numbers).  Fitted by the authors to isopiestic, emf
  and solubility data at 25 C: in-sample.  No temperature dependence is given.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CaBOH4; anion Cl; }

parameters
{
    beta0 0.12;
    beta1 0.0;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773 (25 C)";

provenance
{
    origin        literature;
    source        "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773";
    method        "values transcribed from the paper's table; no calculation";
    readings      "pair08_beta0: read three times (text layer, page image at 200 dpi, page image at 300 dpi), data/curation/batches/boron_c198/readings.tsv";
    fitBasis      inSample;   // the paper's own fit: these values reproduce the paper, they do not test it
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "25 C: the paper gives no temperature dependence for any of these terms";
    }
}
`,X=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Cd / Br in aqueous
  solution (CdBr2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Cd-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row CdBr2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 4.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00370 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cd; anion Br; }

parameters
{
    beta0 0.02087;
    beta1 -0.86302;
    beta2 0.0;
    Cphi 0.00284;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,Q=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Cd / Cl in aqueous
  solution (CdCl2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Cd-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row CdCl2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 6.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00108 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cd; anion Cl; }

parameters
{
    beta0 0.01624;
    beta1 0.43945;
    beta2 0.0;
    Cphi 0.00109;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,ee=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Cd / ClO4 in aqueous
  solution (Cd(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Cd-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Cd(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 17 of that table).
  Validity: 25 C only, molality up to 1.750 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00117 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cd; anion ClO4; }

parameters
{
    beta0 0.38986;
    beta1 1.99610;
    beta2 0.0;
    Cphi 0.02075;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,ne=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Cd / I in aqueous
  solution (CdI2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Cd-I pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row CdI2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 2.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00341 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cd; anion I; }

parameters
{
    beta0 0.14916;
    beta1 0.55935;
    beta2 0.0;
    Cphi -0.01117;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,te=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cd)1(NO2)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639 (the Cd(NO2)2 table of recommended values, p. 41 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.973 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 1.1 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cd-NO2; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cd; anion NO2; }

parameters
{
    beta0   -0.07471742135;
    beta1   -1.219334068;
    beta2   0;
    Cphi    0.02554850385;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639, the Cd(NO2)2 table of recommended values, p. 41 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cd-NO2";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.9733;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cd-NO2.dat";
            doi       "10.1063/1.555639";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.3157;
        phiAAD_pct   0.5780;
        max_pct      0.9733;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.3434;
        phiAAD_pct   0.8052;
        max_pct      1.0972;
        nPoints      3;
        grade        clean;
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
`,ae=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cd)1(NO3)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639 (the Cd(NO3)2 table of recommended values, p. 44 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.352 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.477 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cd-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cd; anion NO3; }

parameters
{
    beta0   0.2982959674;
    beta1   1.59618694;
    beta2   0;
    Cphi    -0.03077099664;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639, the Cd(NO3)2 table of recommended values, p. 44 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cd-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.3518;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cd-NO3.dat";
            doi       "10.1063/1.555639";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.2009;
        phiAAD_pct   0.1996;
        max_pct      0.3518;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.2411;
        phiAAD_pct   0.2502;
        max_pct      0.4765;
        nPoints      3;
        grade        clean;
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
`,ie=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Cd / SO4 in aqueous
  solution (CdSO4).
  Role: the beta0 / beta1 / beta2 / Cphi set (alpha1 1.4) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Cd-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table VI (2-2),
  p. 182 (row CdSO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22, 23 of that table).
  Validity: 25 C only, molality up to 3.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00265 (the paper's SD column).
  The 2-2 form (beta2 with alpha1 1.4, alpha2 12) is the source's own; ion pairing
  of the sulfate is absorbed in the coefficients (complete dissociation assumed).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cd; anion SO4; }

parameters
{
    beta0 0.20948;
    beta1 2.6474;
    beta2 -44.473;
    Cphi 0.01021;
    alpha1 1.4;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table VI";
`,oe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CoII / Br in aqueous
  solution (CoBr2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CoII-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row CoBr2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 5.750 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.02159 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CoII; anion Br; }

parameters
{
    beta0 0.47172;
    beta1 0.98425;
    beta2 0.0;
    Cphi -0.01716;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,re=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CoII / Cl in aqueous
  solution (CoCl2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CoII-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row CoCl2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 4.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00711 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CoII; anion Cl; }

parameters
{
    beta0 0.37351;
    beta1 1.25999;
    beta2 0.0;
    Cphi -0.01803;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,se=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CoII / ClO4 in aqueous
  solution (Co(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CoII-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Co(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 3.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00325 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CoII; anion ClO4; }

parameters
{
    beta0 0.50409;
    beta1 1.96664;
    beta2 0.0;
    Cphi 0.01349;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,le=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CoII / I in aqueous
  solution (CoI2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CoII-I pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row CoI2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 4.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01570 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CoII; anion I; }

parameters
{
    beta0 0.51953;
    beta1 1.71266;
    beta2 0.0;
    Cphi -0.00101;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,ce=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CoII / NO3 in aqueous
  solution (Co(NO3)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CoII-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Co(NO3)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 5.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00491 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CoII; anion NO3; }

parameters
{
    beta0 0.30654;
    beta1 1.80197;
    beta2 0.0;
    Cphi -0.00649;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,pe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CoII / SO4 in aqueous
  solution (CoSO4).
  Role: the beta0 / beta1 / beta2 / Cphi set (alpha1 1.4) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CoII-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table VI (2-2),
  p. 182 (row CoSO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 23 of that table).
  Validity: 25 C only, molality up to 0.100 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00248 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
  The 2-2 form (beta2 with alpha1 1.4, alpha2 12) is the source's own; ion pairing
  of the sulfate is absorbed in the coefficients (complete dissociation assumed).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CoII; anion SO4; }

parameters
{
    beta0 0.20000;
    beta1 2.9709;
    beta2 -28.752;
    Cphi 0.0;
    alpha1 1.4;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table VI";
`,me=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cs)1(Acetate)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 66, p. 1090 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-3.5 mol/kg at 298.15 K
  (13 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.0988 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.0927 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cs-Acetate; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion Acetate; }

parameters
{
    beta0   0.1708533628;
    beta1   0.3280386625;
    beta2   0;
    Cphi    -0.007781095356;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 66, p. 1090 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cs-Acetate";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.0988;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cs-Acetate.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0402;
        phiAAD_pct   0.0461;
        max_pct      0.0988;
        nPoints      13;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0319;
        phiAAD_pct   0.0684;
        max_pct      0.0927;
        nPoints      3;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 3.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,de=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cs)1(Br)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 46, p. 1081 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-5 mol/kg at 298.15 K
  (15 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.419 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.44 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cs-Br; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion Br; }

parameters
{
    beta0   0.02111965825;
    beta1   0.07678394205;
    beta2   0;
    Cphi    0.001336472528;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 46, p. 1081 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cs-Br";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.4193;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cs-Br.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1668;
        phiAAD_pct   0.1593;
        max_pct      0.4193;
        nPoints      15;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1905;
        phiAAD_pct   0.1611;
        max_pct      0.4395;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,he=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cs)1(Cl)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 45, p. 1081 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-5.5 mol/kg at 298.15 K
  (14 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.13 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.16 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cs-Cl; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion Cl; }

parameters
{
    beta0   0.02936043397;
    beta1   0.06515846612;
    beta2   0;
    Cphi    0.000387363496;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 45, p. 1081 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cs-Cl";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1299;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cs-Cl.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0580;
        phiAAD_pct   0.0474;
        max_pct      0.1299;
        nPoints      14;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0599;
        phiAAD_pct   0.0628;
        max_pct      0.1597;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 5.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,ue=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cs)1(F)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 44, p. 1080 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-3 mol/kg at 298.15 K
  (12 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.486 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.254 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cs-F; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion F; }

parameters
{
    beta0   0.1193113851;
    beta1   0.3158880239;
    beta2   0;
    Cphi    -0.001057364999;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 44, p. 1080 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cs-F";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.4863;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cs-F.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1767;
        phiAAD_pct   0.1810;
        max_pct      0.4863;
        nPoints      12;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1225;
        phiAAD_pct   0.1899;
        max_pct      0.2543;
        nPoints      3;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 3; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,fe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cs)1(I)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 47, p. 1082 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-3 mol/kg at 298.15 K
  (13 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.122 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.116 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cs-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion I; }

parameters
{
    beta0   0.0224224647;
    beta1   0.05905960956;
    beta2   0;
    Cphi    -0.003441313553;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 47, p. 1082 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cs-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1225;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cs-I.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0448;
        phiAAD_pct   0.0490;
        max_pct      0.1225;
        nPoints      13;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0443;
        phiAAD_pct   0.0324;
        max_pct      0.1157;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 3; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,be=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Cs / NO2 in aqueous
  solution (CsNO2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Cs-NO2 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row CsNO2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 25 of that table).
  Validity: 25 C only, molality up to 36.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01796 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion NO2; }

parameters
{
    beta0 0.00926;
    beta1 0.32052;
    beta2 0.0;
    Cphi -0.00036;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,ye=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cs)1(NO3)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 49, p. 1082 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.4 mol/kg at 298.15 K
  (9 points fitted, 2 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.129 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.137 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cs-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion NO3; }

parameters
{
    beta0   -0.141942114;
    beta1   0.1314966396;
    beta2   0;
    Cphi    0.03640653357;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 49, p. 1082 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cs-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1291;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cs-NO3.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0808;
        phiAAD_pct   0.0595;
        max_pct      0.1291;
        nPoints      9;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0589;
        phiAAD_pct   0.0815;
        max_pct      0.1369;
        nPoints      2;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.4; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,ve=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cs)1(OH)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 48, p. 1082 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.2 mol/kg at 298.15 K
  (9 points fitted, 2 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.162 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.101 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cs-OH; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion OH; }

parameters
{
    beta0   0.1253600831;
    beta1   0.437413905;
    beta2   0;
    Cphi    0.004020543745;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 48, p. 1082 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cs-OH";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1615;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cs-OH.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0540;
        phiAAD_pct   0.0544;
        max_pct      0.1615;
        nPoints      9;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0510;
        phiAAD_pct   0.0483;
        max_pct      0.1014;
        nPoints      2;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.2; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Ce=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Cs)2(SO4)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646 (the Cs2SO4 table of recommended values, p. 756 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.5 mol/kg at 298.15 K
  (10 points fitted, 2 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.279 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.313 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Cs-SO4; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Cs; anion SO4; }

parameters
{
    beta0   0.1450020947;
    beta1   0.6450193573;
    beta2   0;
    Cphi    -0.02891794307;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646, the Cs2SO4 table of recommended values, p. 756 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Cs-SO4";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.2791;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Cs-SO4.dat";
            doi       "10.1063/1.555646";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1409;
        phiAAD_pct   0.1856;
        max_pct      0.2791;
        nPoints      10;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0738;
        phiAAD_pct   0.1728;
        max_pct      0.3126;
        nPoints      2;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,ge=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CuII / Br in aqueous
  solution (CuBr2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CuII-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row CuBr2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 3.606 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00586 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CuII; anion Br; }

parameters
{
    beta0 0.41247;
    beta1 1.66270;
    beta2 0.0;
    Cphi -0.04262;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,_e=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CuII / Cl in aqueous
  solution (CuCl2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CuII-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row CuCl2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 5.750 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00664 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CuII; anion Cl; }

parameters
{
    beta0 0.23052;
    beta1 2.20897;
    beta2 0.0;
    Cphi -0.01639;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,Pe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CuII / ClO4 in aqueous
  solution (Cu(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CuII-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Cu(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 3.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00173 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CuII; anion ClO4; }

parameters
{
    beta0 0.48984;
    beta1 1.90361;
    beta2 0.0;
    Cphi 0.00839;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,ze=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CuII / NO3 in aqueous
  solution (Cu(NO3)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CuII-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Cu(NO3)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 7.840 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00307 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CuII; anion NO3; }

parameters
{
    beta0 0.28124;
    beta1 1.72906;
    beta2 0.0;
    Cphi -0.00842;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,Ee=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- CuII / SO4 in aqueous
  solution (CuSO4).
  Role: the beta0 / beta1 / beta2 / Cphi set (alpha1 1.4) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the CuII-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table VI (2-2),
  p. 182 (row CuSO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22, 23 of that table).
  Validity: 25 C only, molality up to 1.400 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00175 (the paper's SD column).
  The 2-2 form (beta2 with alpha1 1.4, alpha2 12) is the source's own; ion pairing
  of the sulfate is absorbed in the coefficients (complete dissociation assumed).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation CuII; anion SO4; }

parameters
{
    beta0 0.20458;
    beta1 2.7490;
    beta2 -42.038;
    Cphi 0.01886;
    alpha1 1.4;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table VI";
`,De=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Fe(2+) / Cl(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Fe-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation FeII; anion Cl; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.335925;
    beta1 1.53225;
    beta2 0.0;
    Cphi -0.00860725;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,we=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Fe(2+) / HSO4(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Fe-HSO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation FeII; anion HSO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.4273;
    beta1 3.48;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Oe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Fe(2+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Fe-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Carries a nonzero beta2 term (with alpha2) -- the extra short-range virial
  used for strongly associating pairs.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation FeII; anion SO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.2568;
    beta1 3.063;
    beta2 -42.0;
    Cphi 0.0209;
    alpha1 1.4;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Se=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- FeIII / Cl in aqueous
  solution (FeCl3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the FeIII-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table IV (3-1),
  p. 181 (row FeCl3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 35 of that table).
  Validity: 25 C only, molality up to 10.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.0087 (the paper's SD column).
  CAUTION: a trivalent-metal chloride fitted as a fully dissociated salt up to 10.000 mol/kg;
  a speciation case that also hydrolyses FeIII double-counts the association.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation FeIII; anion Cl; }

parameters
{
    beta0 0.23617;
    beta1 -5.3975;
    beta2 0.0;
    Cphi -0.00796;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table IV";
`,Ae=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- H(+) / Br(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the H-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation H; anion Br; }

parameters
{
    beta0 0.196;
    beta1 0.3564;
    beta2 0.0;
    Cphi 0.00827;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Te=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- H(+) / Cl(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the H-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation H; anion Cl; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.1775;
    beta1 0.2945;
    beta2 0.0;
    Cphi 0.0008;
    alpha1 2.0;
    alpha2 12.0;
    dbeta0_dT -0.0003081;
    dbeta1_dT 0.0001419;
    dCphi_dT 6.213e-05;
    lphiValidityMax 4.5;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";

provenance
{
    origin        literature;
    source        "25 C values: see the record's source line; temperature slopes: Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337 (Thermodynamics of Electrolytes X), Table I, p. 332: HCl, printed x1e4, x1e4, x1e5 (as printed, no conversion)";
    method        "slopes transcribed from the paper's table page image (200 dpi); no calculation beyond the stated division";
    fitBasis      inSample;   // the paper's own calorimetric fit
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.0; max 4.5; }   // mol/kg: the paper's max m for the SLOPES
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters)";
    }
}
`,Re=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- H / ClO4 in aqueous
  solution (HClO4).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the H-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row HClO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 16.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.03618 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation H; anion ClO4; }

parameters
{
    beta0 0.21617;
    beta1 -0.22769;
    beta2 0.0;
    Cphi 0.00192;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,xe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- H(+) / HSO4(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the H-HSO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation H; anion HSO4; }

parameters
{
    beta0 0.2065;
    beta1 0.5556;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Ie=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (H)1(I)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 6, p. 1061 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-6 mol/kg at 298.15 K
  (17 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.2 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.185 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/H-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation H; anion I; }

parameters
{
    beta0   0.2208001785;
    beta1   0.4918054291;
    beta2   0;
    Cphi    0.004857010433;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 6, p. 1061 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/H-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.2005;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/H-I.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1285;
        phiAAD_pct   0.0851;
        max_pct      0.2005;
        nPoints      17;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0887;
        phiAAD_pct   0.0951;
        max_pct      0.1851;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 6; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,ke=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (H)1(NO3)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 8, p. 1062-1063 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-6 mol/kg at 298.15 K
  (18 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.185 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.163 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/H-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation H; anion NO3; }

parameters
{
    beta0   0.1166502763;
    beta1   0.3527635419;
    beta2   0;
    Cphi    -0.005368988822;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 8, p. 1062-1063 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/H-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1853;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/H-NO3.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0948;
        phiAAD_pct   0.0912;
        max_pct      0.1853;
        nPoints      18;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1189;
        phiAAD_pct   0.1002;
        max_pct      0.1630;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 6; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Ve=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (K)1(Acetate)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 64, p. 1089 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.2-3.5 mol/kg at 298.15 K
  (12 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.194 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.14 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/K-Acetate; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion Acetate; }

parameters
{
    beta0   0.1538664212;
    beta1   0.337931511;
    beta2   0;
    Cphi    -0.004559211052;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 64, p. 1089 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/K-Acetate";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1942;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/K-Acetate.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0829;
        phiAAD_pct   0.0554;
        max_pct      0.1942;
        nPoints      12;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0986;
        phiAAD_pct   0.0487;
        max_pct      0.1399;
        nPoints      3;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.2; max 3.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Ne=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / B3O3OH4 in aqueous solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial expansion --
  consumed by the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation)
  activity engines.
  Source: Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773, read from the page
  image (the PRIMARY; the earlier record was transcribed from the public-domain
  databank that carries the same numbers).  Fitted by the authors to isopiestic, emf
  and solubility data at 25 C: in-sample.  No temperature dependence is given.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion B3O3OH4; }

parameters
{
    beta0 -0.13;
    beta1 0.0;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773 (25 C)";

provenance
{
    origin        literature;
    source        "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773";
    method        "values transcribed from the paper's table; no calculation";
    readings      "pair05_beta0: read three times (text layer, page image at 200 dpi, page image at 300 dpi), data/curation/batches/boron_c198/readings.tsv";
    fitBasis      inSample;   // the paper's own fit: these values reproduce the paper, they do not test it
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "25 C: the paper gives no temperature dependence for any of these terms";
    }
}
`,He=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / B4O5OH4 in aqueous solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial expansion --
  consumed by the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation)
  activity engines.
  Source: Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773, read from the page
  image (the PRIMARY; the earlier record was transcribed from the public-domain
  databank that carries the same numbers).  Fitted by the authors to isopiestic, emf
  and solubility data at 25 C: in-sample.  No temperature dependence is given.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion B4O5OH4; }

parameters
{
    beta0 -0.022;
    beta1 0.0;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773 (25 C)";

provenance
{
    origin        literature;
    source        "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773";
    method        "values transcribed from the paper's table; no calculation";
    readings      "pair06_beta0: read three times (text layer, page image at 200 dpi, page image at 300 dpi), data/curation/batches/boron_c198/readings.tsv";
    fitBasis      inSample;   // the paper's own fit: these values reproduce the paper, they do not test it
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "25 C: the paper gives no temperature dependence for any of these terms";
    }
}
`,Me=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / BOH4 in aqueous solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial expansion --
  consumed by the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation)
  activity engines.
  Source: Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773, read from the page
  image (the PRIMARY; the earlier record was transcribed from the public-domain
  databank that carries the same numbers).  Fitted by the authors to isopiestic, emf
  and solubility data at 25 C: in-sample.  No temperature dependence is given.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion BOH4; }

parameters
{
    beta0 0.035;
    beta1 0.14;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773 (25 C)";

provenance
{
    origin        literature;
    source        "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773";
    method        "values transcribed from the paper's table; no calculation";
    readings      "pair04_beta0, pair04_beta1: read three times (text layer, page image at 200 dpi, page image at 300 dpi), data/curation/batches/boron_c198/readings.tsv";
    fitBasis      inSample;   // the paper's own fit: these values reproduce the paper, they do not test it
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "25 C: the paper gives no temperature dependence for any of these terms";
    }
}
`,Ke=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K(+) / Br(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion Br; }

parameters
{
    beta0 0.0569;
    beta1 0.2212;
    beta2 0.0;
    Cphi -0.0018;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Ge=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / BrO3 in aqueous
  solution (KBrO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-BrO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row KBrO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 0.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00021 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion BrO3; }

parameters
{
    beta0 -0.11426;
    beta1 0.20414;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,We=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K(+) / CO3(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-CO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion CO3; }

parameters
{
    beta0 0.1488;
    beta1 1.43;
    beta2 0.0;
    Cphi -0.0015;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,qe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / ClO3 in aqueous
  solution (KClO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-ClO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row KClO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 0.700 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00023 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion ClO3; }

parameters
{
    beta0 -0.09193;
    beta1 0.23343;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Be=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / Cr2O7 in aqueous
  solution (K2Cr2O7).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-Cr2O7 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table II (1-2),
  p. 179 (row K2Cr2O7): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 13 of that table).
  Validity: 25 C only, molality up to 0.507 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01552 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion Cr2O7; }

parameters
{
    beta0 -0.01111;
    beta1 2.33306;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table II";
`,Je=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / CrO4 in aqueous
  solution (K2CrO4).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-CrO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table II (1-2),
  p. 179 (row K2CrO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 13 of that table).
  Validity: 25 C only, molality up to 3.250 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00274 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion CrO4; }

parameters
{
    beta0 0.07702;
    beta1 1.22681;
    beta2 0.0;
    Cphi -0.00095;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table II";
`,Le=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (K)1(F)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 27, p. 1073 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-6 mol/kg at 298.15 K
  (16 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.0769 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.0597 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/K-F; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion F; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0   0.07951529791;
    beta1   0.2151850436;
    beta2   0;
    Cphi    0.001116437565;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 27, p. 1073 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/K-F";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.0769;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/K-F.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0379;
        phiAAD_pct   0.0336;
        max_pct      0.0769;
        nPoints      16;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0344;
        phiAAD_pct   0.0403;
        max_pct      0.0597;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 6; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Fe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (K)1(H2PO4)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 35, p. 1076 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.8 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.104 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.0676 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/K-H2PO4; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion H2PO4; }

parameters
{
    beta0   -0.1132823587;
    beta1   0.05965715882;
    beta2   0;
    Cphi    0.0203537385;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 35, p. 1076 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/K-H2PO4";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1042;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/K-H2PO4.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0454;
        phiAAD_pct   0.0230;
        max_pct      0.1042;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0446;
        phiAAD_pct   0.0403;
        max_pct      0.0676;
        nPoints      3;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.8; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Ue=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K(+) / HCO3(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-HCO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Appl. Geochem. 55 (2015) 62 -- full provenance string in
  the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion HCO3; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.0296;
    beta1 0.25;
    beta2 0.0;
    Cphi -0.008;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";
`,Ye=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (K)2(HPO4)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646 (the K2HPO4 table of recommended values, p. 740 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-0.8 mol/kg at 298.15 K
  (7 points fitted, 1 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.0539 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.0339 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/K-HPO4; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion HPO4; }

parameters
{
    beta0   0.06215798278;
    beta1   1.069214318;
    beta2   0;
    Cphi    -0.007981575601;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646, the K2HPO4 table of recommended values, p. 740 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/K-HPO4";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.0539;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/K-HPO4.dat";
            doi       "10.1063/1.555646";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0102;
        phiAAD_pct   0.0243;
        max_pct      0.0539;
        nPoints      7;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0339;
        phiAAD_pct   0.0248;
        max_pct      0.0339;
        nPoints      1;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 0.8; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Ze=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K(+) / HSO4(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-HSO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion HSO4; }

parameters
{
    beta0 -0.0003;
    beta1 0.1735;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,$e=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (K)1(I)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 30, p. 1074 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-4.5 mol/kg at 298.15 K
  (16 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.154 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.117 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/K-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion I; }

parameters
{
    beta0   0.07290710084;
    beta1   0.266971028;
    beta2   0;
    Cphi    -0.003913160457;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 30, p. 1074 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/K-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1538;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/K-I.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0564;
        phiAAD_pct   0.0573;
        max_pct      0.1538;
        nPoints      16;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0457;
        phiAAD_pct   0.0489;
        max_pct      0.1170;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 4.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,je=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / NO2 in aqueous
  solution (KNO2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-NO2 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row KNO2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 25 of that table).
  Validity: 25 C only, molality up to 34.120 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01196 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion NO2; }

parameters
{
    beta0 0.00349;
    beta1 0.15708;
    beta2 0.0;
    Cphi -0.00025;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Xe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (K)1(NO3)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 34, p. 1076 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-3.5 mol/kg at 298.15 K
  (14 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.29 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.173 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/K-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation K; anion NO3; }

parameters
{
    beta0   -0.08227645622;
    beta1   0.0787430009;
    beta2   0;
    Cphi    0.006895163817;
    alpha1  2;
    alpha2  12;
    dbeta0_dT 0.000206;
    dbeta1_dT 0.00645;
    dCphi_dT 0.000397;
    lphiValidityMax 2.4;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 34, p. 1076 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/K-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.2896;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/K-NO3.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0680;
        phiAAD_pct   0.0792;
        max_pct      0.2896;
        nPoints      14;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0356;
        phiAAD_pct   0.0968;
        max_pct      0.1725;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.1; max 3.5; }   // mol/kg: the 25 C fit window
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters).  TEMPERATURE SLOPES (dbeta0_dT, dbeta1_dT, dCphi_dT, added 2026-12-13): Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337, Table I, p. 332, KNO3, printed x1e4, x1e4, x1e5 (as printed); the paper's max m is 2.4 mol/kg (lphiValidityMax), the 25 C set above is Choupo's own regression, so the slopes are an extrapolation in molality above that";
    }
    review
    {
        by none;
    }
}
`,Qe=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K(+) / OH(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-OH pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  25 C values: Pitzer & Mayorga (as tabulated by Holmes & Mesmer 1998,
  Table 2, 298.15 K row): beta0 0.1298, beta1 0.320, Cphi 0.0041.
  Temperature (C696): the three parameters carry a \`temperatureSeries\` of
  three basis terms (1/T, ln T, T), written as a DEVIATION from the 25 C
  value (exact at 298.15 K, so every 25 C result is unchanged).  The series
  is a least-squares regression against the SMOOTHED mean activity
  coefficients of Holmes & Mesmer, J. Chem. Thermodyn. 30 (1998) 311, Table 4
  (K row: ln gamma at 323.15, 373.15 and 423.15 K, m = 0.1-5 mol/kg, 24
  values) with the engine's own A_phi(T); residual 1e-4 in ln gamma (three
  temperatures, three terms: the data fix the series); the 298.15 K column of
  that table follows the paper's own 25 C set (not Pitzer & Mayorga) and
  differs from the record's 25 C surface by at most 0.016 in ln gamma.  The
  473 and 523 K columns are the paper's extrapolation and were not used.
  CHECK (not fitted): the measured isopiestic phi of Table 1 at 383.25,
  413.12, 443.09 K (the case pitzer_koh_holmes_mesmer_T): AAD 5.8e-3, 8.5e-3,
  8.7e-3 against the paper's own s(phi) 2.6e-3, 2.4e-3, 3.4e-3, i.e. 2-3.5
  s: the smoothed Table 4 and the isopiestic rows of Table 2 are not the
  same curve above 373 K, and the record follows Table 4.  VALIDITY
  298-443 K; outside it the engine announces the pair once per run as out of
  validity and still evaluates the series: an extrapolation.  beta1 has a
  shallow minimum (0.229) near 340 K that comes from joining the 25 C value
  to Table 4.
  DISAGREEMENT with Christov & Moller, Geochim. Cosmochim. Acta 68 (2004)
  1309, Table 2 (K-OH, 0-169.94 C, a1 + a2 T + a5/T; coefficients read from
  the page image): their osmotic coefficient at 1 mol/kg is higher than this
  record's by 0.007 (25 C), 0.012 (50 C), 0.017 (75 C), 0.018 (110 C), 0.009
  (140 C) and lower by 0.011 (170 C); at 4 mol/kg the difference is -0.009,
  +0.004, +0.019, +0.011, -0.025 at 50, 75, 110, 140, 170 C.  Their beta1 is
  about twice as large at 50-110 C (0.46-0.51 against 0.23-0.27) and their
  Cphi has the opposite sign there.  The differences are 5-10 times the
  sigma of Holmes & Mesmer (2.5e-3) at 50-110 C; this record follows Holmes
  & Mesmer and does not fit Christov & Moller (information, not a target).
  Source: Holmes & Mesmer, J. Chem. Thermodyn. 30 (1998) 311-326,
  doi:10.1006/jcht.1997.0301, Tables 1 and 4; regressed here (Choupo curation).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm temperatureSeries;

pair { cation K; anion OH; }

parameters
{
    beta0 0.1298;
    beta1 0.32;
    beta2 0.0;
    Cphi 0.0041;
    alpha1 2.0;
    alpha2 12.0;
}

temperatureSeries
{
    beta0
    (
        { basis invT; coefficient -5006.424587662155; }
        { basis lnT; coefficient -27.41013599654292; }
        { basis T;   coefficient 0.036818367897293314; }
    );
    beta1
    (
        { basis invT; coefficient 17088.155770417496; }
        { basis lnT; coefficient 92.99257256027009; }
        { basis T;   coefficient -0.12545135100031646; }
    );
    Cphi
    (
        { basis invT; coefficient 796.2621446321717; }
        { basis lnT; coefficient 4.2270522448905625; }
        { basis T;   coefficient -0.005582033583920065; }
    );
}

source "25 C: Pitzer & Mayorga (via Holmes & Mesmer, J. Chem. Thermodyn. 30 (1998) 311, Table 2); T 323-423 K: Holmes & Mesmer 1998, Table 4 smoothed ln gamma, series regressed here (engine A_phi)";

provenance
{
    origin        fitted;
    source        "Holmes & Mesmer, J. Chem. Thermodyn. 30 (1998) 311-326, doi:10.1006/jcht.1997.0301, Table 4 (K row, smoothed ln gamma at 323.15, 373.15, 423.15 K) and Table 2 (298.15 K row)";
    method        "deviation series c1 (1/T-1/T0) + c2 ln(T/T0) + c3 (T-T0), T0 = 298.15 K, linear least squares of ln gamma (Pitzer single-salt expression, A_phi(T) of the engine) against Table 4 at 323.15, 373.15, 423.15 K, m = 0.1, 0.2, 0.5, 1, 2, 3, 4, 5 (24 values); residual max 1e-4 in ln gamma; the 25 C row is Pitzer & Mayorga, held exactly. Checked, not fitted, against the isopiestic phi of Table 1 at 383-443 K (AAD 5.8e-3, 8.5e-3, 8.7e-3 vs s 2.6e-3, 2.4e-3, 3.4e-3). Table 3 / eq. 14 of the paper was not used: its 25 C set (0.150, 0.226, 0.000) differs from Pitzer & Mayorga's and would move the 25 C surface";
    fitBasis      inSample;
    validity
    {
        temperature { min 298.15 K; max 443.09 K; }
    }
}
`,en=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K / SCN in aqueous
  solution (KCNS).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-SCN pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row KCNS): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 5.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00062 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation K; anion SCN; }

parameters
{
    beta0 0.03891;
    beta1 0.25361;
    beta2 0.0;
    Cphi -0.00192;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,nn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- K(+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the K-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Appl. Geochem. 55 (2015) 62 -- full provenance string in
  the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation K; anion SO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.0317;
    beta1 0.756;
    beta2 0.0;
    Cphi 0.00818;
    alpha1 2.0;
    alpha2 12.0;
    dbeta0_dT 0.00144;
    dbeta1_dT 0.0066975;
    lphiValidityMax 0.1;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";

provenance
{
    origin        literature;
    source        "25 C values: see the record's source line; temperature slopes: Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337 (Thermodynamics of Electrolytes X), Table II, p. 333: K2SO4, printed (4/3)dbeta/dT x1e3 = 1.92 and 8.93, DIVIDED by 4/3; the paper gives no dCphi/dT";
    method        "slopes transcribed from the paper's table page image (200 dpi); no calculation beyond the stated division";
    fitBasis      inSample;   // the paper's own calorimetric fit
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.0; max 0.1; }   // mol/kg: the paper's max m for the SLOPES
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters) -- DILUTE ONLY: the paper's data stop at 0.1 mol/kg and give no dCphi/dT, so Cphi stays at its 25 C value at every T; above 0.1 mol/kg the slopes are an extrapolation in molality.";
    }
}
`,tn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Li)1(Acetate)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 62, p. 1089 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-4 mol/kg at 298.15 K
  (15 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.403 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.304 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Li-Acetate; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion Acetate; }

parameters
{
    beta0   0.1071004221;
    beta1   0.2618658612;
    beta2   0;
    Cphi    -0.003929891218;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 62, p. 1089 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Li-Acetate";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.4034;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Li-Acetate.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.2033;
        phiAAD_pct   0.1549;
        max_pct      0.4034;
        nPoints      15;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1329;
        phiAAD_pct   0.1829;
        max_pct      0.3042;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 4; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,an=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Li(+) / Br(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Li-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion Br; }

parameters
{
    beta0 0.1748;
    beta1 0.2547;
    beta2 0.0;
    Cphi 0.0053;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,on=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Li / BrO3 in aqueous
  solution (LiBrO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Li-BrO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row LiBrO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 26 of that table).
  Validity: 25 C only, molality up to 5.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00096 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion BrO3; }

parameters
{
    beta0 0.08928;
    beta1 0.21573;
    beta2 0.0;
    Cphi -0.00005;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,rn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Li(+) / CO3(2-) in aqueous
  solution, 20-90 C.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) behind the solubility of
  lithium carbonate, consumed by the pitzer and pitzerHMW activity engines.
  Source: A FIT OF THIS PROJECT (origin fitted): the case
  data/curation/electrolytes/Li-CO3 regresses beta1 and its slope in T on the
  nine solubilities of Li2CO3 in water of Cheng, Li & Cheng, J. Chem.
  Thermodynamics 67 (2013) 74-82, Table 5, with the solubility constant held
  at its standard-state value (components/zabuyelite.dat, phase zabuyelite)
  and the carbonate hydrolysed by the engine's own speciation.

  WHY NOT THE PAPER'S OWN SET.  The paper's Table 3 (beta0 0.421037 -0.00868
  2.642263; beta1 -0.78283 -0.19517 51.96328; Cphi -0.10123) with its Table 2
  constant does not reproduce its Table 5: transcribed digit for digit, the
  solubility RISES with temperature (0.164 mol/kg at 20 C, 0.427 at 40 C, no
  saturation above 50 C) where the measured one falls; beta1 runs to -13.5 at
  90 C.  Those numbers hold only inside the platform they were regressed in.

  WHAT THIS SET IS.  TWO fitted numbers.  The data are one molality per
  temperature (0.106 to 0.180 mol/kg, ionic strength 0.32 to 0.54), so they
  fix ONE number per temperature, the second virial coefficient at that ionic
  strength, and its trend in T; beta0, beta1 and Cphi are not separable on
  them.  The trend is carried by beta1, whose weight dies with ionic strength
  (g(2 sqrt I) is 0.43 at I 0.45 and 0.11 at I 4), so that the fit says the
  least where it has no data; beta0 and Cphi are HELD AT ZERO, not measured
  as zero.  beta1 goes from 0.330 at 20 C to -1.239 at 90 C: the mean activity
  coefficient at saturation falls from 0.34 to 0.29 while the ionic strength
  falls, the signature of Li+ - CO3-2 association growing with temperature,
  which this set (complete dissociation) folds into beta1.
  NOT a description of concentrated Li-CO3 solutions; never a source of
  enthalpy (\`calorimetricFit false\`).  Valid only WITH the constant of the
  phase \`zabuyelite\`.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm temperatureSeries;

pair { cation Li; anion CO3; }

//  The complexes these coefficients were fitted WITH: none (complete
//  dissociation; no LiCO3- pair), so the speciation network activates no ion
//  pair of these two ions on this set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

//  The solid phase whose solubility constant these coefficients were fitted
//  WITH: the saturation index of lithium carbonate is judged on it.
solidPhases ( zabuyelite );

parameters
{
    beta0 0.0;           // HELD (not identifiable on the data; see header)
    beta1 0.218036;      // fitted, 298.15 K
    beta2 0.0;
    Cphi 0.0;            // HELD
    alpha1 2.0;
    alpha2 12.0;
    calorimetricFit false;   // fitted to solubilities; the slope in T is not L_phi
}

temperatureSeries
{
    // beta1(T) = beta1 + coefficient (T - 298.15 K): one basis word, fitted.
    beta1
    (
        { basis T; coefficient -0.0224225; }
    );
}

provenance
{
    origin        fitted;
    source        "fit case data/curation/electrolytes/Li-CO3 (driver bin/curate/fit_pair_series_solubility.py) on Cheng, Li & Cheng, J. Chem. Thermodynamics 67 (2013) 74-82, doi:10.1016/j.jct.2013.07.024, Table 5 (p. 78), the nine molalities of Li2CO3 in water, 20-90 C";
    method        "Gauss-Newton on ln(m_model/m_measured), each m_model a saturation solved by the engine's speciation on pitzerHMW (pH solved, carbonate hydrolysed, Li-OH from the catalogue) with K(T) of the phase zabuyelite held fixed; free: beta1 at 298.15 K and its slope in T; beta0, Cphi held at zero";
    fitBasis      inSample;
    fit
    {
        points          9;
        aad_pct         0.89;    // of the solubility, in-sample
        max_pct         1.95;    // 20 and 40 C
        se_beta1        0.029;
        se_slope        0.00088;
        correlation    -0.73;
        check           "Wang, Du & Wang, J. Chem. Eng. Data 63 (2018), doi:10.1021/acs.jced.7b01012, Table 2 (seven points, 293.15-353.15 K, another laboratory, none fitted): AAD 1.95 %, max 3.91 %; the two laboratories differ from each other by 1.6 % on average and 4.0 % at 70 C";
    }
    validity
    {
        temperature { min 293.15 K; max 363.15 K; }
        molality    { min 0.0; max 0.2; }   // mol/kg carbonate: the fitted solubilities reach 0.180
        note        "two fitted numbers on one molality per temperature (ionic strength 0.32-0.54 mol/kg); beta0 and Cphi held at zero, not measured; beta1 0.330 at 20 C, -1.239 at 90 C; valid only with the standard-state constant of the phase zabuyelite, whose heat capacity of reaction (-290 +- 40 J/(mol K)) moves the slope between about -0.019 and -0.026 per K (hand estimate); not for concentrated Li-CO3 and never a source of enthalpy";
    }
}
`,sn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Li / ClO3 in aqueous
  solution (LiClO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Li-ClO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row LiClO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 26 of that table).
  Validity: 25 C only, molality up to 4.200 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00185 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion ClO3; }

parameters
{
    beta0 0.17049;
    beta1 0.22944;
    beta2 0.0;
    Cphi -0.00524;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,ln=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Li / ClO4 in aqueous
  solution (LiClO4).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Li-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row LiClO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 4.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00157 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion ClO4; }

parameters
{
    beta0 0.20400;
    beta1 0.32251;
    beta2 0.0;
    Cphi -0.00118;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,cn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Li)1(I)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 11, p. 1064 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-3 mol/kg at 298.15 K
  (13 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.464 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.373 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Li-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion I; }

parameters
{
    beta0   0.1608348857;
    beta1   0.5798575862;
    beta2   0;
    Cphi    0.01681840082;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 11, p. 1064 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Li-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.4641;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Li-I.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.2650;
        phiAAD_pct   0.2366;
        max_pct      0.4641;
        nPoints      13;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.2310;
        phiAAD_pct   0.1637;
        max_pct      0.3728;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 3; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,pn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Li / NO2 in aqueous
  solution (LiNO2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Li-NO2 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row LiNO2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 25 of that table).
  Validity: 25 C only, molality up to 19.900 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01091 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion NO2; }

parameters
{
    beta0 0.12147;
    beta1 0.45734;
    beta2 0.0;
    Cphi -0.00383;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,mn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Li)1(NO3)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 14, p. 1066 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-5.5 mol/kg at 298.15 K
  (16 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.163 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.101 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Li-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion NO3; }

parameters
{
    beta0   0.1416710286;
    beta1   0.2795837246;
    beta2   0;
    Cphi    -0.005714050246;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 14, p. 1066 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Li-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1632;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Li-NO3.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0924;
        phiAAD_pct   0.0908;
        max_pct      0.1632;
        nPoints      16;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0556;
        phiAAD_pct   0.0521;
        max_pct      0.1015;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 5.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,dn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Li(+) / OH(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Li-OH pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Li; anion OH; }

parameters
{
    beta0 0.015;
    beta1 0.14;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,hn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Li(+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Li-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation Li; anion SO4; }

parameters
{
    beta0 0.136275;
    beta1 1.2705;
    beta2 0.0;
    Cphi -0.00399338;
    alpha1 2.0;
    alpha2 12.0;
    dbeta0_dT 0.0005055;
    dbeta1_dT 0.00141;
    dCphi_dT -0.000233345;
    lphiValidityMax 3.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";

provenance
{
    origin        literature;
    source        "25 C values: see the record's source line; temperature slopes: Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337 (Thermodynamics of Electrolytes X), Table II, p. 333: Li2SO4, printed 0.674, 1.88 (x1e3, times 4/3) and -4.40 (x1e4, times 2^(5/2)/3), DIVIDED here";
    method        "slopes transcribed from the paper's table page image (200 dpi); no calculation beyond the stated division";
    fitBasis      inSample;   // the paper's own calorimetric fit
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.0; max 3.0; }   // mol/kg: the paper's max m for the SLOPES
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters)";
    }
}
`,un=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mg / Acetate in aqueous
  solution (Mg(Ac)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mg-Acetate pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Mg(Ac)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 4.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00370 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Mg; anion Acetate; }

parameters
{
    beta0 0.22930;
    beta1 2.04167;
    beta2 0.0;
    Cphi -0.01460;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,fn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mg(2+) / Br(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mg-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Mg; anion Br; }

parameters
{
    beta0 0.4327;
    beta1 1.753;
    beta2 0.0;
    Cphi 0.00312;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,bn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mg(2+) / Cl(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mg-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Appl. Geochem. 55 (2015) 62 -- full provenance string in
  the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation Mg; anion Cl; }

parameters
{
    beta0 0.351;
    beta1 1.65;
    beta2 0.0;
    Cphi 0.00651;
    alpha1 2.0;
    alpha2 12.0;
    dbeta0_dT -0.00019425;
    dbeta1_dT 0.002775;
    dCphi_dT -0.000164933;
    lphiValidityMax 2.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";

provenance
{
    origin        literature;
    source        "25 C values: see the record's source line; temperature slopes: Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337 (Thermodynamics of Electrolytes X), Table II, p. 333: MgCl2, printed (4/3)dbeta0/dT x1e3 = -0.259, (4/3)dbeta1/dT x1e3 = 3.70, (2^(5/2)/3)dCphi/dT x1e4 = -3.11, DIVIDED here by 4/3, 4/3 and 2^(5/2)/3";
    method        "slopes transcribed from the paper's table page image (200 dpi); no calculation beyond the stated division";
    fitBasis      inSample;   // the paper's own calorimetric fit
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.0; max 2.0; }   // mol/kg: the paper's max m for the SLOPES
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters)";
    }
}
`,yn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mg / ClO4 in aqueous
  solution (Mg(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mg-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Mg(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 4.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00661 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Mg; anion ClO4; }

parameters
{
    beta0 0.49753;
    beta1 1.79492;
    beta2 0.0;
    Cphi 0.00875;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,vn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mg(2+) / HCO3(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mg-HCO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Mg; anion HCO3; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.329;
    beta1 0.6072;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Cn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mg(2+) / HSO4(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mg-HSO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Mg; anion HSO4; }

parameters
{
    beta0 0.4746;
    beta1 1.729;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,gn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Mg)1(I)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569 (Table 19, p. 290 (m, gamma, phi, a_w), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.293 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.221 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Mg-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Mg; anion I; }

parameters
{
    beta0   0.497105244;
    beta1   1.783053456;
    beta2   0;
    Cphi    0.004749799974;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569, Table 19, p. 290 (m, gamma, phi, a_w), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Mg-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.2932;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Mg-I.dat";
            doi       "10.1063/1.555569";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1087;
        phiAAD_pct   0.1109;
        max_pct      0.2932;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1303;
        phiAAD_pct   0.0852;
        max_pct      0.2206;
        nPoints      3;
        grade        clean;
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
`,_n=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mg / NO3 in aqueous
  solution (Mg(NO3)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mg-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Mg(NO3)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 5.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00760 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Mg; anion NO3; }

parameters
{
    beta0 0.34284;
    beta1 2.68244;
    beta2 0.0;
    Cphi -0.00723;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,Pn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- MgBOH4 / Cl in aqueous solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial expansion --
  consumed by the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation)
  activity engines.
  Source: Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773, read from the page
  image (the PRIMARY; the earlier record was transcribed from the public-domain
  databank that carries the same numbers).  Fitted by the authors to isopiestic, emf
  and solubility data at 25 C: in-sample.  No temperature dependence is given.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation MgBOH4; anion Cl; }

parameters
{
    beta0 0.16;
    beta1 0.0;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773 (25 C)";

provenance
{
    origin        literature;
    source        "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773";
    method        "values transcribed from the paper's table; no calculation";
    readings      "pair07_beta0: read three times (text layer, page image at 200 dpi, page image at 300 dpi), data/curation/batches/boron_c198/readings.tsv";
    fitBasis      inSample;   // the paper's own fit: these values reproduce the paper, they do not test it
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "25 C: the paper gives no temperature dependence for any of these terms";
    }
}
`,zn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- MgOH(+) / Cl(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the MgOH-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation MgOH; anion Cl; }

parameters
{
    beta0 -0.1;
    beta1 1.658;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,En=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- MnII / Br in aqueous
  solution (MnBr2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the MnII-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row MnBr2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 5.640 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00546 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation MnII; anion Br; }

parameters
{
    beta0 0.44655;
    beta1 1.34477;
    beta2 0.0;
    Cphi -0.02269;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,Dn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mn(2+) / Cl(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mn-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation MnII; anion Cl; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.327225;
    beta1 1.55025;
    beta2 0.0;
    Cphi -0.0204972;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,wn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- MnII / ClO4 in aqueous
  solution (Mn(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the MnII-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Mn(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 3.456 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00324 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation MnII; anion ClO4; }

parameters
{
    beta0 0.50957;
    beta1 2.16209;
    beta2 0.0;
    Cphi 0.01144;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,On=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Mn(2+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Mn-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Carries a nonzero beta2 term (with alpha2) -- the extra short-range virial
  used for strongly associating pairs.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation MnII; anion SO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.2065;
    beta1 2.9511;
    beta2 -40.0;
    Cphi 0.01636;
    alpha1 1.4;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Sn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NH4 / ClO4 in aqueous
  solution (NH4ClO4).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NH4-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row NH4ClO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 2.100 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00024 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NH4; anion ClO4; }

parameters
{
    beta0 -0.00697;
    beta1 -0.05618;
    beta2 0.0;
    Cphi -0.00071;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,An=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (NH4)2(HPO4)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646 (the (NH4)2HPO4 table of recommended values, p. 674 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.308 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.303 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/NH4-HPO4; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NH4; anion HPO4; }

parameters
{
    beta0   -0.0499062057;
    beta1   -0.6414355338;
    beta2   0;
    Cphi    0.008262241868;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646, the (NH4)2HPO4 table of recommended values, p. 674 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/NH4-HPO4";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.3080;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/NH4-HPO4.dat";
            doi       "10.1063/1.555646";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0686;
        phiAAD_pct   0.1325;
        max_pct      0.3080;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0834;
        phiAAD_pct   0.1710;
        max_pct      0.3027;
        nPoints      3;
        grade        clean;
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
`,Tn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NH4 / I in aqueous
  solution (NH4I).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NH4-I pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row NH4I): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 28 of that table).
  Validity: 25 C only, molality up to 7.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00174 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NH4; anion I; }

parameters
{
    beta0 0.05701;
    beta1 0.31566;
    beta2 0.0;
    Cphi -0.00308;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Rn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (NH4)1(NO3)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 57, p. 1086 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-6 mol/kg at 298.15 K
  (16 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.26 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.163 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/NH4-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NH4; anion NO3; }

parameters
{
    beta0   -0.01255657765;
    beta1   0.06722541585;
    beta2   0;
    Cphi    -0.0003862802319;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 57, p. 1086 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/NH4-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.2596;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/NH4-NO3.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0967;
        phiAAD_pct   0.1272;
        max_pct      0.2596;
        nPoints      16;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1114;
        phiAAD_pct   0.1120;
        max_pct      0.1629;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 6; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,xn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NH4 / SCN in aqueous
  solution (NH4SCN).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NH4-SCN pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row NH4SCN): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 29 of that table).
  Validity: 25 C only, molality up to 23.431 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00490 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NH4; anion SCN; }

parameters
{
    beta0 0.00528;
    beta1 -0.34080;
    beta2 0.0;
    Cphi -0.00036;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,In=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NH4 / SO4 in aqueous
  solution ((NH4)2SO4).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NH4-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table II (1-2),
  p. 179 (row (NH4)2SO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 5.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00185 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NH4; anion SO4; }

parameters
{
    beta0 0.04841;
    beta1 1.13240;
    beta2 0.0;
    Cphi -0.00155;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table II";
`,kn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Na)1(Acetate)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 63, p. 1089 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-3.5 mol/kg at 298.15 K
  (14 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.152 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.197 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Na-Acetate; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion Acetate; }

parameters
{
    beta0   0.1378180502;
    beta1   0.3347148851;
    beta2   0;
    Cphi    -0.004890208449;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 63, p. 1089 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Na-Acetate";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1516;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Na-Acetate.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0667;
        phiAAD_pct   0.0653;
        max_pct      0.1516;
        nPoints      14;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0970;
        phiAAD_pct   0.1006;
        max_pct      0.1972;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 3.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Vn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / B3O3OH4 in aqueous solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial expansion --
  consumed by the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation)
  activity engines.
  Source: Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773, read from the page
  image (the PRIMARY; the earlier record was transcribed from the public-domain
  databank that carries the same numbers).  Fitted by the authors to isopiestic, emf
  and solubility data at 25 C: in-sample.  No temperature dependence is given.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion B3O3OH4; }

parameters
{
    beta0 -0.056;
    beta1 -0.91;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773 (25 C)";

provenance
{
    origin        literature;
    source        "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773";
    method        "values transcribed from the paper's table; no calculation";
    readings      "pair02_beta0, pair02_beta1: read three times (text layer, page image at 200 dpi, page image at 300 dpi), data/curation/batches/boron_c198/readings.tsv";
    fitBasis      inSample;   // the paper's own fit: these values reproduce the paper, they do not test it
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "25 C: the paper gives no temperature dependence for any of these terms";
    }
}
`,Nn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / B4O5OH4 in aqueous solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial expansion --
  consumed by the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation)
  activity engines.
  Source: Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773, read from the page
  image (the PRIMARY; the earlier record was transcribed from the public-domain
  databank that carries the same numbers).  Fitted by the authors to isopiestic, emf
  and solubility data at 25 C: in-sample.  No temperature dependence is given.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion B4O5OH4; }

parameters
{
    beta0 -0.11;
    beta1 -0.4;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773 (25 C)";

provenance
{
    origin        literature;
    source        "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773";
    method        "values transcribed from the paper's table; no calculation";
    readings      "pair03_beta0, pair03_beta1: read three times (text layer, page image at 200 dpi, page image at 300 dpi), data/curation/batches/boron_c198/readings.tsv";
    fitBasis      inSample;   // the paper's own fit: these values reproduce the paper, they do not test it
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "25 C: the paper gives no temperature dependence for any of these terms";
    }
}
`,Hn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / BOH4 in aqueous solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial expansion --
  consumed by the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation)
  activity engines.
  Source: Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773, read from the page
  image (the PRIMARY; the earlier record was transcribed from the public-domain
  databank that carries the same numbers).  Fitted by the authors to isopiestic, emf
  and solubility data at 25 C: in-sample.  No temperature dependence is given.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion BOH4; }

parameters
{
    beta0 -0.0427;
    beta1 0.089;
    beta2 0.0;
    Cphi 0.0114;
    alpha1 2.0;
    alpha2 12.0;
}

source "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773 (25 C)";

provenance
{
    origin        literature;
    source        "Felmy & Weare, Geochim. Cosmochim. Acta 50 (1986) 2771-2783, Table 3, p. 2773";
    method        "values transcribed from the paper's table; no calculation";
    readings      "pair01_beta0, pair01_beta1, pair01_Cphi: read three times (text layer, page image at 200 dpi, page image at 300 dpi), data/curation/batches/boron_c198/readings.tsv";
    fitBasis      inSample;   // the paper's own fit: these values reproduce the paper, they do not test it
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        note        "25 C: the paper gives no temperature dependence for any of these terms";
    }
}
`,Mn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na(+) / Br(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion Br; }

parameters
{
    beta0 0.0973;
    beta1 0.2791;
    beta2 0.0;
    Cphi 0.00116;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Kn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / BrO3 in aqueous
  solution (NaBrO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-BrO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row NaBrO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 2.167 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00085 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion BrO3; }

parameters
{
    beta0 -0.02154;
    beta1 0.18207;
    beta2 0.0;
    Cphi 0.00633;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Gn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / But in aqueous
  solution (Na butyrate).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-But pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row Na butyrate): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 3.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00373 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion But; }

parameters
{
    beta0 0.26081;
    beta1 0.16368;
    beta2 0.0;
    Cphi -0.03358;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Wn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na(+) / CO3(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-CO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion CO3; }

parameters
{
    beta0 0.0399;
    beta1 1.389;
    beta2 0.0;
    Cphi 0.0044;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,qn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / ClO3 in aqueous
  solution (NaClO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-ClO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row NaClO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 3.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00032 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion ClO3; }

parameters
{
    beta0 0.01908;
    beta1 0.27932;
    beta2 0.0;
    Cphi 0.00181;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Bn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / ClO4 in aqueous
  solution (NaClO4).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row NaClO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 6.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00101 (the paper's SD column).
  MISPRINT: Table I prints beta0 = 0.254 46 for NaClO4; with it the engine misses
  Hamer & Wu's table by 200 % in gamma, with 0.05446 (the printed digit '2' read
  as '0') by 0.07 % in phi, inside the paper's own SD, and NaClO3's row above it
  is 0.019 08.  The record carries 0.05446; found by the witness case
  pitzer_gamma_kim_frederick.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion ClO4; }

parameters
{
    beta0 0.05446;
    beta1 0.27569;
    beta2 0.0;
    Cphi -0.00102;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Jn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / CrO4 in aqueous
  solution (Na2CrO4).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-CrO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table II (1-2),
  p. 179 (row Na2CrO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 13 of that table).
  Validity: 25 C only, molality up to 4.250 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00512 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion CrO4; }

parameters
{
    beta0 0.06526;
    beta1 1.63256;
    beta2 0.0;
    Cphi 0.00884;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table II";
`,Ln=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Na)1(F)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 15, p. 1066 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-0.9 mol/kg at 298.15 K
  (7 points fitted, 2 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.042 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.0505 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Na-F; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion F; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0   0.02108329292;
    beta1   0.2210789868;
    beta2   0;
    Cphi    -0.001446020002;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 15, p. 1066 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Na-F";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.0420;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Na-F.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0258;
        phiAAD_pct   0.0200;
        max_pct      0.0420;
        nPoints      7;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0344;
        phiAAD_pct   0.0442;
        max_pct      0.0505;
        nPoints      2;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 0.9; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Fn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / Formate in aqueous
  solution (Na formate).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-Formate pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row Na formate): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 3.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00059 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion Formate; }

parameters
{
    beta0 0.07187;
    beta1 0.32247;
    beta2 0.0;
    Cphi -0.00236;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Un=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / Fumar in aqueous
  solution (Na2 fumarate).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-Fumar pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table II (1-2),
  p. 179 (row Na2 fumarate): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 13 of that table).
  Validity: 25 C only, molality up to 2.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00390 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion Fumar; }

parameters
{
    beta0 0.23506;
    beta1 0.87329;
    beta2 0.0;
    Cphi -0.02155;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table II";
`,Yn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Na)1(H2PO4)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 24, p. 1071 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-6 mol/kg at 298.15 K
  (16 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 1.33 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 1.15 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Na-H2PO4; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion H2PO4; }

parameters
{
    beta0   -0.0531116517;
    beta1   0.06396814471;
    beta2   0;
    Cphi    0.007798241726;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 24, p. 1071 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Na-H2PO4";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 1.3336;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Na-H2PO4.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.5630;
        phiAAD_pct   0.6819;
        max_pct      1.3336;
        nPoints      16;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.4273;
        phiAAD_pct   0.6662;
        max_pct      1.1466;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 6; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Zn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na(+) / HCO3(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-HCO3 pair, consumed by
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

pair { cation Na; anion HCO3; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 -0.018;
    beta1 -0.0101;
    beta2 6.84;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";
`,$n=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Na)2(HPO4)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646 (the Na2HPO4 table of recommended values, p. 708 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.183 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.157 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Na-HPO4; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion HPO4; }

parameters
{
    beta0   -0.02230540827;
    beta1   1.251369693;
    beta2   0;
    Cphi    0.007445260666;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646, the Na2HPO4 table of recommended values, p. 708 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Na-HPO4";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1831;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Na-HPO4.dat";
            doi       "10.1063/1.555646";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0508;
        phiAAD_pct   0.0864;
        max_pct      0.1831;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0704;
        phiAAD_pct   0.0804;
        max_pct      0.1575;
        nPoints      3;
        grade        clean;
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
`,jn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na(+) / HSO4(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-HSO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion HSO4; }

parameters
{
    beta0 0.0454;
    beta1 0.398;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Xn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Na)1(I)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 18, p. 1068 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-6 mol/kg at 298.15 K
  (18 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.104 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.107 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Na-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion I; }

parameters
{
    beta0   0.1251204234;
    beta1   0.3063759994;
    beta2   0;
    Cphi    0.0003743221904;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 18, p. 1068 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Na-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1045;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Na-I.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0511;
        phiAAD_pct   0.0296;
        max_pct      0.1045;
        nPoints      18;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0599;
        phiAAD_pct   0.0382;
        max_pct      0.1065;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 6; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Qn=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / Male in aqueous
  solution (Na2 maleate).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-Male pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table II (1-2),
  p. 179 (row Na2 maleate): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 13 of that table).
  Validity: 25 C only, molality up to 2.750 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00254 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion Male; }

parameters
{
    beta0 0.14005;
    beta1 0.45288;
    beta2 0.0;
    Cphi -0.00911;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table II";
`,et=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / NO2 in aqueous
  solution (NaNO2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-NO2 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row NaNO2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 25 of that table).
  Validity: 25 C only, molality up to 12.340 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00639 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion NO2; }

parameters
{
    beta0 0.04793;
    beta1 0.22465;
    beta2 0.0;
    Cphi -0.00226;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,nt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Na)1(NO3)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 23, p. 1071 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-6 mol/kg at 298.15 K
  (18 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.307 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.242 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Na-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm linearSlopes;   // DECLARED: the slopes are the calorimetric ones of Silvester & Pitzer 1978 (see provenance)

pair { cation Na; anion NO3; }

parameters
{
    beta0   0.003275661614;
    beta1   0.1998563419;
    beta2   0;
    Cphi    4.538111908e-05;
    alpha1  2;
    alpha2  12;
    dbeta0_dT 0.001266;
    dbeta1_dT 0.00206;
    dCphi_dT -0.0002316;
    lphiValidityMax 2.2;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 23, p. 1071 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Na-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.3071;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Na-NO3.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0935;
        phiAAD_pct   0.0896;
        max_pct      0.3071;
        nPoints      18;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1282;
        phiAAD_pct   0.0847;
        max_pct      0.2422;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 278.15 K; max 318.15 K; }
        molality    { min 0.1; max 6; }   // mol/kg: the 25 C fit window
        note        "the 25 C values hold at 298.15 K; the slopes are the paper's own window of ten to twenty degrees (p. 334: beyond it the second derivative or the heat capacity of the solution matters).  TEMPERATURE SLOPES (dbeta0_dT, dbeta1_dT, dCphi_dT, added 2026-12-13): Silvester & Pitzer, J. Solution Chem. 7 (1978) 327-337, Table I, p. 332, NaNO3, printed x1e4, x1e4, x1e5 (as printed); the paper's max m is 2.2 mol/kg (lphiValidityMax), the 25 C set above is Choupo's own regression, so the slopes are an extrapolation in molality above that";
    }
    review
    {
        by none;
    }
}
`,tt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na(+) / OH(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-OH pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Temperature: linear calorimetric T-slots (dbeta0/dT, dbeta1/dT, dCphi/dT)
  fitted to Parker NSRDS-NBS 2 apparent relative molal enthalpies -- see the
  in-file comments.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;
tCorrelationForm linearSlopes;   // DECLARED (forum #101/#103/#105): typed T-correlation contract

pair { cation Na; anion OH; }

parameters
{
    beta0 0.0864;
    beta1 0.253;
    beta2 0.0;
    Cphi 0.0044;
    alpha1 2.0;
    alpha2 12.0;
    dbeta0_dT 6.185210e-04;
    dbeta1_dT 3.336795e-04;
    dCphi_dT -1.586109e-04;
    lphiValidityMax 6.0;
    calorimetricFit true;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49; T-slots (refit 2026-07-02, A_phi(T) curated vs SP77 Table II): Parker NSRDS-NBS 2 (1965), curation fit";
`,at=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / Propn in aqueous
  solution (Na propionate).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-Propn pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row Na propionate): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 3.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00046 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion Propn; }

parameters
{
    beta0 0.18813;
    beta1 0.26772;
    beta2 0.0;
    Cphi -0.01288;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,it=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / SCN in aqueous
  solution (NaCNS).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-SCN pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row NaCNS): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 18.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.02857 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion SCN; }

parameters
{
    beta0 0.12373;
    beta1 0.08385;
    beta2 0.0;
    Cphi -0.00382;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,ot=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Na / Sulfite in aqueous
  solution (Na2SO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Na-Sulfite pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table II (1-2),
  p. 179 (row Na2SO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 13 of that table).
  Validity: 25 C only, molality up to 2.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00187 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Na; anion Sulfite; }

parameters
{
    beta0 0.08015;
    beta1 1.18500;
    beta2 0.0;
    Cphi -0.00436;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table II";
`,rt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NiII / Br in aqueous
  solution (NiBr2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NiII-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row NiBr2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 4.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00866 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NiII; anion Br; }

parameters
{
    beta0 0.44305;
    beta1 1.48323;
    beta2 0.0;
    Cphi -0.00590;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,st=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NiII / Cl in aqueous
  solution (NiCl2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NiII-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row NiCl2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 5.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01386 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NiII; anion Cl; }

parameters
{
    beta0 0.39304;
    beta1 0.99773;
    beta2 0.0;
    Cphi -0.01658;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,lt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NiII / ClO4 in aqueous
  solution (Ni(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NiII-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Ni(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 3.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00237 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NiII; anion ClO4; }

parameters
{
    beta0 0.49285;
    beta1 1.98517;
    beta2 0.0;
    Cphi 0.01679;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,ct=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NiII / NO3 in aqueous
  solution (Ni(NO3)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NiII-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Ni(NO3)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 15 of that table).
  Validity: 25 C only, molality up to 4.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01024 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NiII; anion NO3; }

parameters
{
    beta0 0.30978;
    beta1 2.10644;
    beta2 0.0;
    Cphi -0.00394;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,pt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- NiII / SO4 in aqueous
  solution (NiSO4).
  Role: the beta0 / beta1 / beta2 / Cphi set (alpha1 1.4) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the NiII-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table VI (2-2),
  p. 182 (row NiSO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22, 23 of that table).
  Validity: 25 C only, molality up to 2.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00310 (the paper's SD column).
  The 2-2 form (beta2 with alpha1 1.4, alpha2 12) is the source's own; ion pairing
  of the sulfate is absorbed in the coefficients (complete dissociation assumed).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation NiII; anion SO4; }

parameters
{
    beta0 0.15471;
    beta1 3.0769;
    beta2 -37.593;
    Cphi 0.04301;
    alpha1 1.4;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table VI";
`,mt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Pb / Cl in aqueous
  solution (PbCl2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Pb-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row PbCl2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 0.039 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00375 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Pb; anion Cl; }

parameters
{
    beta0 0.08010;
    beta1 -2.57126;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,dt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Pb / ClO4 in aqueous
  solution (Pb(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Pb-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Pb(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 10.830 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00461 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Pb; anion ClO4; }

parameters
{
    beta0 0.33500;
    beta1 1.61813;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,ht=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Pb / NO3 in aqueous
  solution (Pb(NO3)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Pb-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Pb(NO3)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 16 of that table).
  Validity: 25 C only, molality up to 1.830 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00479 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Pb; anion NO3; }

parameters
{
    beta0 0.01506;
    beta1 -0.27095;
    beta2 0.0;
    Cphi -0.01330;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,ut=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Rb)1(Acetate)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 65, p. 1090 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-3.5 mol/kg at 298.15 K
  (13 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.119 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.104 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Rb-Acetate; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Rb; anion Acetate; }

parameters
{
    beta0   0.162966943;
    beta1   0.3265027384;
    beta2   0;
    Cphi    -0.005586561577;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 65, p. 1090 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Rb-Acetate";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1194;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Rb-Acetate.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0541;
        phiAAD_pct   0.0418;
        max_pct      0.1194;
        nPoints      13;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0610;
        phiAAD_pct   0.0208;
        max_pct      0.1037;
        nPoints      3;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 3.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,ft=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Rb)1(Br)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 41, p. 1079 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-5 mol/kg at 298.15 K
  (16 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.124 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.116 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Rb-Br; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Rb; anion Br; }

parameters
{
    beta0   0.03947086346;
    beta1   0.1540254751;
    beta2   0;
    Cphi    -0.001415402469;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 41, p. 1079 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Rb-Br";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1237;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Rb-Br.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0478;
        phiAAD_pct   0.0606;
        max_pct      0.1237;
        nPoints      16;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0577;
        phiAAD_pct   0.0521;
        max_pct      0.1157;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,bt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Rb)1(Cl)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 40, p. 1078 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-6 mol/kg at 298.15 K
  (18 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.0842 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.0734 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Rb-Cl; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Rb; anion Cl; }

parameters
{
    beta0   0.0444262988;
    beta1   0.1512703814;
    beta2   0;
    Cphi    -0.001184063625;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 40, p. 1078 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Rb-Cl";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.0842;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Rb-Cl.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0405;
        phiAAD_pct   0.0384;
        max_pct      0.0842;
        nPoints      18;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0378;
        phiAAD_pct   0.0235;
        max_pct      0.0734;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 6; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,yt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Rb)1(F)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 39, p. 1078 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-3.5 mol/kg at 298.15 K
  (14 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.533 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.584 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Rb-F; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Rb; anion F; }

parameters
{
    beta0   0.1188944041;
    beta1   0.2516507218;
    beta2   0;
    Cphi    -0.01168698937;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 39, p. 1078 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Rb-F";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.5327;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Rb-F.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.2293;
        phiAAD_pct   0.2256;
        max_pct      0.5327;
        nPoints      14;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.2805;
        phiAAD_pct   0.2579;
        max_pct      0.5838;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 3.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,vt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Rb)1(I)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 42, p. 1079 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-5 mol/kg at 298.15 K
  (16 points fitted, 5 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.102 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.0783 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Rb-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Rb; anion I; }

parameters
{
    beta0   0.03927524974;
    beta1   0.1399750125;
    beta2   0;
    Cphi    -0.001021447403;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 42, p. 1079 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Rb-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.1016;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Rb-I.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0501;
        phiAAD_pct   0.0472;
        max_pct      0.1016;
        nPoints      16;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0418;
        phiAAD_pct   0.0235;
        max_pct      0.0783;
        nPoints      5;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Ct=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Rb / NO2 in aqueous
  solution (RbNO2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Rb-NO2 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row RbNO2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 25 of that table).
  Validity: 25 C only, molality up to 62.300 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01944 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Rb; anion NO2; }

parameters
{
    beta0 -0.00303;
    beta1 0.05130;
    beta2 0.0;
    Cphi -0.00014;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,gt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Rb)1(NO3)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108 (Table 43, p. 1080 (m, phi, gamma), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-4.5 mol/kg at 298.15 K
  (16 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 1.19 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.456 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Rb-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Rb; anion NO3; }

parameters
{
    beta0   -0.08531074627;
    beta1   0.02397664523;
    beta2   0;
    Cphi    0.007100770487;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to W. J. Hamer and Y.-C. Wu, Osmotic Coefficients and Mean Activity Coefficients of Uni-univalent Electrolytes in Water at 25 C, J. Phys. Chem. Ref. Data 1 (1972) 1047-1100, doi:10.1063/1.3253108, Table 43, p. 1080 (m, phi, gamma), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Rb-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 1.1917;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Rb-NO3.dat";
            doi       "10.1063/1.3253108";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.2513;
        phiAAD_pct   0.3519;
        max_pct      1.1917;
        nPoints      16;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1917;
        phiAAD_pct   0.2484;
        max_pct      0.4557;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 4.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,_t=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Rb)2(SO4)1 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646 (the Rb2SO4 table of recommended values, p. 752 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.5 mol/kg at 298.15 K
  (10 points fitted, 2 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.293 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.315 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Rb-SO4; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Rb; anion SO4; }

parameters
{
    beta0   0.09153818763;
    beta1   0.7486798017;
    beta2   0;
    Cphi    -0.01311061191;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Thirty-Six Uni-Bivalent Electrolytes, J. Phys. Chem. Ref. Data 10 (1981) 671-764, doi:10.1063/1.555646, the Rb2SO4 table of recommended values, p. 752 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Rb-SO4";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.2929;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Rb-SO4.dat";
            doi       "10.1063/1.555646";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1433;
        phiAAD_pct   0.1880;
        max_pct      0.2929;
        nPoints      10;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0653;
        phiAAD_pct   0.1703;
        max_pct      0.3151;
        nPoints      2;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.5; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Pt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Sr(2+) / Br(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Sr-Br pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Sr; anion Br; }

parameters
{
    beta0 0.331125;
    beta1 1.7115;
    beta2 0.0;
    Cphi 0.00122506;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,zt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Sr(2+) / Cl(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Sr-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Sr; anion Cl; }

parameters
{
    beta0 0.2858;
    beta1 1.667;
    beta2 0.0;
    Cphi -0.0013;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Et=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Sr / ClO4 in aqueous
  solution (Sr(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Sr-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Sr(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 6.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00641 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Sr; anion ClO4; }

parameters
{
    beta0 0.44138;
    beta1 2.00236;
    beta2 0.0;
    Cphi -0.01454;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,Dt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Sr(2+) / HCO3(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Sr-HCO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Sr; anion HCO3; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.12;
    beta1 0.0;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,wt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Sr)1(I)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569 (Table 25, p. 296 (m, gamma, phi, a_w), the recommended values) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-1.9 mol/kg at 298.15 K
  (15 points fitted, 4 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.484 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.298 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Sr-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Sr; anion I; }

parameters
{
    beta0   0.3910387536;
    beta1   2.019013986;
    beta2   0;
    Cphi    0.005902813525;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg and R. L. Nuttall, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: The Alkaline Earth Metal Halides, J. Phys. Chem. Ref. Data 7 (1978) 263-310, doi:10.1063/1.555569, Table 25, p. 296 (m, gamma, phi, a_w), the recommended values";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Sr-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.4839;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Sr-I.dat";
            doi       "10.1063/1.555569";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.0705;
        phiAAD_pct   0.1091;
        max_pct      0.4839;
        nPoints      15;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.0682;
        phiAAD_pct   0.0877;
        max_pct      0.2982;
        nPoints      4;
        grade        clean;
    }
    validity
    {
        temperature { min 298.15 K; max 298.15 K; }
        molality    { min 0.1; max 1.9; }   // mol/kg
        note        "the span of the fitted evaluated values; outside it the salt is an extrapolation";
    }
    review
    {
        by none;
    }
}
`,Ot=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Sr / NO3 in aqueous
  solution (Sr(NO3)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Sr-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Sr(NO3)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22 of that table).
  Validity: 25 C only, molality up to 4.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00594 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Sr; anion NO3; }

parameters
{
    beta0 0.11832;
    beta1 2.41503;
    beta2 0.0;
    Cphi -0.00852;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,St=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Sr(2+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Sr-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Carries a nonzero beta2 term (with alpha2) -- the extra short-range virial
  used for strongly associating pairs.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Sr; anion SO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.2;
    beta1 3.1973;
    beta2 -54.24;
    Cphi 0.0;
    alpha1 1.4;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,At=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- TlI / Acetate in aqueous
  solution (TlAc).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the TlI-Acetate pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row TlAc): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 6.000 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00215 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation TlI; anion Acetate; }

parameters
{
    beta0 0.00878;
    beta1 -0.04105;
    beta2 0.0;
    Cphi -0.00153;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Tt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- TlI / Cl in aqueous
  solution (TlCl).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the TlI-Cl pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row TlCl): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 0.010 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00024 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation TlI; anion Cl; }

parameters
{
    beta0 -3.16406;
    beta1 -2.43821;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,Rt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- TlI / ClO4 in aqueous
  solution (TlClO4).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the TlI-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row TlClO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 0.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00039 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation TlI; anion ClO4; }

parameters
{
    beta0 -0.11111;
    beta1 0.07553;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,xt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- TlI / NO2 in aqueous
  solution (TlNO2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the TlI-NO2 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row TlNO2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 1.400 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00026 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation TlI; anion NO2; }

parameters
{
    beta0 -0.65041;
    beta1 -0.11038;
    beta2 0.0;
    Cphi 0.37782;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,It=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- TlI / NO3 in aqueous
  solution (TlNO3).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the TlI-NO3 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table I (1-1),
  p. 178-179 (row TlNO3): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 12 of that table).
  Validity: 25 C only, molality up to 0.400 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00037 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation TlI; anion NO3; }

parameters
{
    beta0 -0.12518;
    beta1 -0.30145;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table I";
`,kt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Zn)1(Br)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639 (the ZnBr2 table of recommended values, p. 22 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 1.42 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 1.82 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Zn-Br; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Zn; anion Br; }

parameters
{
    beta0   0.4187291309;
    beta1   1.904362442;
    beta2   0;
    Cphi    -0.0845686971;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639, the ZnBr2 table of recommended values, p. 22 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Zn-Br";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 1.4196;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Zn-Br.dat";
            doi       "10.1063/1.555639";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.7169;
        phiAAD_pct   0.7566;
        max_pct      1.4196;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 1.0357;
        phiAAD_pct   0.8633;
        max_pct      1.8192;
        nPoints      3;
        grade        clean;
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
`,Vt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Zn)1(Cl)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639 (the ZnCl2 table of recommended values, p. 10 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 2.4 % -> warning;
  the held-out points 2.11 % (warning).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Zn-Cl; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Zn; anion Cl; }

parameters
{
    beta0   0.1794429634;
    beta1   1.799268087;
    beta2   0;
    Cphi    -0.03275987262;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639, the ZnCl2 table of recommended values, p. 10 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Zn-Cl";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeMaxRelativeError_pct 2.4025;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Zn-Cl.dat";
            doi       "10.1063/1.555639";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.9569;
        phiAAD_pct   1.1365;
        max_pct      2.4025;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 1.0213;
        phiAAD_pct   1.4509;
        max_pct      2.1142;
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
`,Nt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Zn / ClO4 in aqueous
  solution (Zn(ClO4)2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Zn-ClO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row Zn(ClO4)2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 17 of that table).
  Validity: 25 C only, molality up to 4.300 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.01012 (the paper's SD column).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Zn; anion ClO4; }

parameters
{
    beta0 0.52365;
    beta1 1.46569;
    beta2 0.0;
    Cphi 0.00748;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,Ht=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Zn / F in aqueous
  solution (ZnF2).
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Zn-F pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table III (2-1),
  p. 180-181 (row ZnF2): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 17 of that table).
  Validity: 25 C only, molality up to 0.142 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00057 (the paper's SD column).
  Cphi is not printed in the source (the authors omit it where the data
  stop below about 1 mol/kg or it is negligible); it is entered as 0.0.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Zn; anion F; }

parameters
{
    beta0 0.00144;
    beta1 -0.08746;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table III";
`,Mt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Zn)1(I)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639 (the ZnI2 table of recommended values, p. 29 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 3.73 % -> warning;
  the held-out points 2.74 % (warning).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Zn-I; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Zn; anion I; }

parameters
{
    beta0   0.5956777904;
    beta1   1.938846213;
    beta2   0;
    Cphi    -0.1144773841;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639, the ZnI2 table of recommended values, p. 29 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Zn-I";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeMaxRelativeError_pct 3.7309;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Zn-I.dat";
            doi       "10.1063/1.555639";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 1.0857;
        phiAAD_pct   1.0526;
        max_pct      3.7309;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 1.0136;
        phiAAD_pct   1.3168;
        max_pct      2.7374;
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
`,Kt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- (Zn)1(NO3)2 in water.
  Role: the beta0 / beta1 / Cphi set (alpha1 2, b 1.2) of the Pitzer virial
  expansion, consumed by the pitzer (single-salt) and pitzerHMW
  (multi-ion) activity engines.
  REGRESSED BY CHOUPO (DEV.md 4c C311) to the evaluated gamma_pm and phi
  of R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639 (the Zn(NO3)2 table of recommended values, p. 33 (m, gamma, phi, a_w)) -- the evaluation is the
  primary source of those recommended values.  The PARAMETERS are
  Choupo's own work.  Window: 0.1-2 mol/kg at 298.15 K
  (11 points fitted, 3 interleaved points held out).
  Outside it the record is an extrapolation; off 25 C it carries no
  temperature extension of its own.
  GRADE: in-sample max error 0.32 % -> clean (capped at warning: one temperature, one evaluation);
  the held-out points 0.183 % (clean).  No human has
  reviewed it.  REPRODUCE: run data/curation/electrolytes/Zn-NO3; its proposal is held equal to this
  record by bin/curate/check_regressed_electrolytes.py.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Zn; anion NO3; }

parameters
{
    beta0   0.3410823453;
    beta1   1.783290429;
    beta2   0;
    Cphi    -0.01375416008;
    alpha1  2;
    alpha2  12;
}

source "REGRESSED by Choupo (C311) to R. N. Goldberg, Evaluated Activity and Osmotic Coefficients for Aqueous Solutions: Bi-Univalent Compounds of Zinc, Cadmium, and Ethylene Bis(Trimethylammonium) Chloride and Iodide, J. Phys. Chem. Ref. Data 10 (1981) 1-55, doi:10.1063/1.555639, the Zn(NO3)2 table of recommended values, p. 33 (m, gamma, phi, a_w)";

provenance
{
    origin        regressed;
    method        "electrolyteFit(pitzer): ln gamma_pm and phi, equal weight, Levenberg-Marquardt";
    methodVersion "choupoProps Choupo-dev";
    fittedInCase  "data/curation/electrolytes/Zn-NO3";
    reviewStatus  autoPromoted;
    fitGrade      warning;   // DEV.md 4c C311: max relative error of gamma_pm or phi over the fitted points, graded 2 / 5 / 10 %
    fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
    fitGradeCap   ( singleTemperature singleLaboratory );   // DEV.md 4c C300 rule 2: in-sample clean, capped -- one temperature, one evaluation
    fitGradeMaxRelativeError_pct 0.3205;
    promotedBy    "bin/curate/electrolytes_c311.py promote";
    promotedDate  "2026-11-11";
    reviewReason  "regressed by bin/curate/electrolytes_c311.py from a hand-checked transcription of an evaluated table; not yet read back by a human";
    reuse         "Choupo's own regression; the evaluated values belong to the cited compilation";
    fitDate       "2026-11-11";
    evidence
    (
        {
            role      fit;
            dataset   "constant/experiments/Zn-NO3.dat";
            doi       "10.1063/1.555639";
            provenance evaluated;
        }
    );
    inSample
    {
        gammaAAD_pct 0.1013;
        phiAAD_pct   0.1150;
        max_pct      0.3205;
        nPoints      11;
    }
    heldOut
    {
        kind         interleavedSameSource;   // every 4th point of the same evaluation: NOT a validation
        gammaAAD_pct 0.1160;
        phiAAD_pct   0.1063;
        max_pct      0.1830;
        nPoints      3;
        grade        clean;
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
`,Gt=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Zn / SO4 in aqueous
  solution (ZnSO4).
  Role: the beta0 / beta1 / beta2 / Cphi set (alpha1 1.4) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Zn-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177-184, Table VI (2-2),
  p. 182 (row ZnSO4): fit of the Pitzer equations to the evaluated
  osmotic coefficients of the single salt (source reference no. 22, 23 of that table).
  Validity: 25 C only, molality up to 3.500 mol/kg (the paper's maximum m);
  sigma of the osmotic-coefficient fit 0.00212 (the paper's SD column).
  The 2-2 form (beta2 with alpha1 1.4, alpha2 12) is the source's own; ion pairing
  of the sulfate is absorbed in the coefficients (complete dissociation assumed).
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Zn; anion SO4; }

parameters
{
    beta0 0.18404;
    beta1 3.0310;
    beta2 -27.709;
    Cphi 0.03286;
    alpha1 1.4;
    alpha2 12.0;
}

source "Kim & Frederick, J. Chem. Eng. Data 33 (1988) 177, Table VI";
`,Wt=Object.assign({"../../../../data/standards/parameters/Pitzer/pairs/Ag-NO3.dat":N,"../../../../data/standards/parameters/Pitzer/pairs/Al-Cl.dat":H,"../../../../data/standards/parameters/Pitzer/pairs/Ba-Acetate.dat":M,"../../../../data/standards/parameters/Pitzer/pairs/Ba-Br.dat":K,"../../../../data/standards/parameters/Pitzer/pairs/Ba-Cl.dat":G,"../../../../data/standards/parameters/Pitzer/pairs/Ba-ClO4.dat":W,"../../../../data/standards/parameters/Pitzer/pairs/Ba-I.dat":q,"../../../../data/standards/parameters/Pitzer/pairs/Ba-NO3.dat":B,"../../../../data/standards/parameters/Pitzer/pairs/Ba-OH.dat":J,"../../../../data/standards/parameters/Pitzer/pairs/Ba-SO4.dat":E,"../../../../data/standards/parameters/Pitzer/pairs/Ca-Br.dat":L,"../../../../data/standards/parameters/Pitzer/pairs/Ca-Cl.dat":S,"../../../../data/standards/parameters/Pitzer/pairs/Ca-ClO4.dat":F,"../../../../data/standards/parameters/Pitzer/pairs/Ca-HCO3.dat":U,"../../../../data/standards/parameters/Pitzer/pairs/Ca-HSO4.dat":z,"../../../../data/standards/parameters/Pitzer/pairs/Ca-I.dat":Y,"../../../../data/standards/parameters/Pitzer/pairs/Ca-NO3.dat":Z,"../../../../data/standards/parameters/Pitzer/pairs/Ca-OH.dat":$,"../../../../data/standards/parameters/Pitzer/pairs/Ca-SO4.dat":P,"../../../../data/standards/parameters/Pitzer/pairs/CaBOH4-Cl.dat":j,"../../../../data/standards/parameters/Pitzer/pairs/Cd-Br.dat":X,"../../../../data/standards/parameters/Pitzer/pairs/Cd-Cl.dat":Q,"../../../../data/standards/parameters/Pitzer/pairs/Cd-ClO4.dat":ee,"../../../../data/standards/parameters/Pitzer/pairs/Cd-I.dat":ne,"../../../../data/standards/parameters/Pitzer/pairs/Cd-NO2.dat":te,"../../../../data/standards/parameters/Pitzer/pairs/Cd-NO3.dat":ae,"../../../../data/standards/parameters/Pitzer/pairs/Cd-SO4.dat":ie,"../../../../data/standards/parameters/Pitzer/pairs/CoII-Br.dat":oe,"../../../../data/standards/parameters/Pitzer/pairs/CoII-Cl.dat":re,"../../../../data/standards/parameters/Pitzer/pairs/CoII-ClO4.dat":se,"../../../../data/standards/parameters/Pitzer/pairs/CoII-I.dat":le,"../../../../data/standards/parameters/Pitzer/pairs/CoII-NO3.dat":ce,"../../../../data/standards/parameters/Pitzer/pairs/CoII-SO4.dat":pe,"../../../../data/standards/parameters/Pitzer/pairs/Cs-Acetate.dat":me,"../../../../data/standards/parameters/Pitzer/pairs/Cs-Br.dat":de,"../../../../data/standards/parameters/Pitzer/pairs/Cs-Cl.dat":he,"../../../../data/standards/parameters/Pitzer/pairs/Cs-F.dat":ue,"../../../../data/standards/parameters/Pitzer/pairs/Cs-I.dat":fe,"../../../../data/standards/parameters/Pitzer/pairs/Cs-NO2.dat":be,"../../../../data/standards/parameters/Pitzer/pairs/Cs-NO3.dat":ye,"../../../../data/standards/parameters/Pitzer/pairs/Cs-OH.dat":ve,"../../../../data/standards/parameters/Pitzer/pairs/Cs-SO4.dat":Ce,"../../../../data/standards/parameters/Pitzer/pairs/CuII-Br.dat":ge,"../../../../data/standards/parameters/Pitzer/pairs/CuII-Cl.dat":_e,"../../../../data/standards/parameters/Pitzer/pairs/CuII-ClO4.dat":Pe,"../../../../data/standards/parameters/Pitzer/pairs/CuII-NO3.dat":ze,"../../../../data/standards/parameters/Pitzer/pairs/CuII-SO4.dat":Ee,"../../../../data/standards/parameters/Pitzer/pairs/FeII-Cl.dat":De,"../../../../data/standards/parameters/Pitzer/pairs/FeII-HSO4.dat":we,"../../../../data/standards/parameters/Pitzer/pairs/FeII-SO4.dat":Oe,"../../../../data/standards/parameters/Pitzer/pairs/FeIII-Cl.dat":Se,"../../../../data/standards/parameters/Pitzer/pairs/H-Br.dat":Ae,"../../../../data/standards/parameters/Pitzer/pairs/H-Cl.dat":Te,"../../../../data/standards/parameters/Pitzer/pairs/H-ClO4.dat":Re,"../../../../data/standards/parameters/Pitzer/pairs/H-HSO4.dat":xe,"../../../../data/standards/parameters/Pitzer/pairs/H-I.dat":Ie,"../../../../data/standards/parameters/Pitzer/pairs/H-NO3.dat":ke,"../../../../data/standards/parameters/Pitzer/pairs/H-SO4.dat":_,"../../../../data/standards/parameters/Pitzer/pairs/K-Acetate.dat":Ve,"../../../../data/standards/parameters/Pitzer/pairs/K-B3O3OH4.dat":Ne,"../../../../data/standards/parameters/Pitzer/pairs/K-B4O5OH4.dat":He,"../../../../data/standards/parameters/Pitzer/pairs/K-BOH4.dat":Me,"../../../../data/standards/parameters/Pitzer/pairs/K-Br.dat":Ke,"../../../../data/standards/parameters/Pitzer/pairs/K-BrO3.dat":Ge,"../../../../data/standards/parameters/Pitzer/pairs/K-CO3.dat":We,"../../../../data/standards/parameters/Pitzer/pairs/K-Cl.dat":T,"../../../../data/standards/parameters/Pitzer/pairs/K-ClO3.dat":qe,"../../../../data/standards/parameters/Pitzer/pairs/K-Cr2O7.dat":Be,"../../../../data/standards/parameters/Pitzer/pairs/K-CrO4.dat":Je,"../../../../data/standards/parameters/Pitzer/pairs/K-F.dat":Le,"../../../../data/standards/parameters/Pitzer/pairs/K-H2PO4.dat":Fe,"../../../../data/standards/parameters/Pitzer/pairs/K-HCO3.dat":Ue,"../../../../data/standards/parameters/Pitzer/pairs/K-HPO4.dat":Ye,"../../../../data/standards/parameters/Pitzer/pairs/K-HSO4.dat":Ze,"../../../../data/standards/parameters/Pitzer/pairs/K-I.dat":$e,"../../../../data/standards/parameters/Pitzer/pairs/K-NO2.dat":je,"../../../../data/standards/parameters/Pitzer/pairs/K-NO3.dat":Xe,"../../../../data/standards/parameters/Pitzer/pairs/K-OH.dat":Qe,"../../../../data/standards/parameters/Pitzer/pairs/K-SCN.dat":en,"../../../../data/standards/parameters/Pitzer/pairs/K-SO4.dat":nn,"../../../../data/standards/parameters/Pitzer/pairs/Li-Acetate.dat":tn,"../../../../data/standards/parameters/Pitzer/pairs/Li-Br.dat":an,"../../../../data/standards/parameters/Pitzer/pairs/Li-BrO3.dat":on,"../../../../data/standards/parameters/Pitzer/pairs/Li-CO3.dat":rn,"../../../../data/standards/parameters/Pitzer/pairs/Li-Cl.dat":x,"../../../../data/standards/parameters/Pitzer/pairs/Li-ClO3.dat":sn,"../../../../data/standards/parameters/Pitzer/pairs/Li-ClO4.dat":ln,"../../../../data/standards/parameters/Pitzer/pairs/Li-I.dat":cn,"../../../../data/standards/parameters/Pitzer/pairs/Li-NO2.dat":pn,"../../../../data/standards/parameters/Pitzer/pairs/Li-NO3.dat":mn,"../../../../data/standards/parameters/Pitzer/pairs/Li-OH.dat":dn,"../../../../data/standards/parameters/Pitzer/pairs/Li-SO4.dat":hn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-Acetate.dat":un,"../../../../data/standards/parameters/Pitzer/pairs/Mg-Br.dat":fn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-Cl.dat":bn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-ClO4.dat":yn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-HCO3.dat":vn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-HSO4.dat":Cn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-I.dat":gn,"../../../../data/standards/parameters/Pitzer/pairs/Mg-NO3.dat":_n,"../../../../data/standards/parameters/Pitzer/pairs/Mg-SO4.dat":O,"../../../../data/standards/parameters/Pitzer/pairs/MgBOH4-Cl.dat":Pn,"../../../../data/standards/parameters/Pitzer/pairs/MgOH-Cl.dat":zn,"../../../../data/standards/parameters/Pitzer/pairs/MnII-Br.dat":En,"../../../../data/standards/parameters/Pitzer/pairs/MnII-Cl.dat":Dn,"../../../../data/standards/parameters/Pitzer/pairs/MnII-ClO4.dat":wn,"../../../../data/standards/parameters/Pitzer/pairs/MnII-SO4.dat":On,"../../../../data/standards/parameters/Pitzer/pairs/NH4-Cl.dat":R,"../../../../data/standards/parameters/Pitzer/pairs/NH4-ClO4.dat":Sn,"../../../../data/standards/parameters/Pitzer/pairs/NH4-HPO4.dat":An,"../../../../data/standards/parameters/Pitzer/pairs/NH4-I.dat":Tn,"../../../../data/standards/parameters/Pitzer/pairs/NH4-NO3.dat":Rn,"../../../../data/standards/parameters/Pitzer/pairs/NH4-SCN.dat":xn,"../../../../data/standards/parameters/Pitzer/pairs/NH4-SO4.dat":In,"../../../../data/standards/parameters/Pitzer/pairs/Na-Acetate.dat":kn,"../../../../data/standards/parameters/Pitzer/pairs/Na-B3O3OH4.dat":Vn,"../../../../data/standards/parameters/Pitzer/pairs/Na-B4O5OH4.dat":Nn,"../../../../data/standards/parameters/Pitzer/pairs/Na-BOH4.dat":Hn,"../../../../data/standards/parameters/Pitzer/pairs/Na-Br.dat":Mn,"../../../../data/standards/parameters/Pitzer/pairs/Na-BrO3.dat":Kn,"../../../../data/standards/parameters/Pitzer/pairs/Na-But.dat":Gn,"../../../../data/standards/parameters/Pitzer/pairs/Na-CO3.dat":Wn,"../../../../data/standards/parameters/Pitzer/pairs/Na-Cl.dat":A,"../../../../data/standards/parameters/Pitzer/pairs/Na-ClO3.dat":qn,"../../../../data/standards/parameters/Pitzer/pairs/Na-ClO4.dat":Bn,"../../../../data/standards/parameters/Pitzer/pairs/Na-CrO4.dat":Jn,"../../../../data/standards/parameters/Pitzer/pairs/Na-F.dat":Ln,"../../../../data/standards/parameters/Pitzer/pairs/Na-Formate.dat":Fn,"../../../../data/standards/parameters/Pitzer/pairs/Na-Fumar.dat":Un,"../../../../data/standards/parameters/Pitzer/pairs/Na-H2PO4.dat":Yn,"../../../../data/standards/parameters/Pitzer/pairs/Na-HCO3.dat":Zn,"../../../../data/standards/parameters/Pitzer/pairs/Na-HPO4.dat":$n,"../../../../data/standards/parameters/Pitzer/pairs/Na-HSO4.dat":jn,"../../../../data/standards/parameters/Pitzer/pairs/Na-I.dat":Xn,"../../../../data/standards/parameters/Pitzer/pairs/Na-Male.dat":Qn,"../../../../data/standards/parameters/Pitzer/pairs/Na-NO2.dat":et,"../../../../data/standards/parameters/Pitzer/pairs/Na-NO3.dat":nt,"../../../../data/standards/parameters/Pitzer/pairs/Na-OH.dat":tt,"../../../../data/standards/parameters/Pitzer/pairs/Na-Propn.dat":at,"../../../../data/standards/parameters/Pitzer/pairs/Na-SCN.dat":it,"../../../../data/standards/parameters/Pitzer/pairs/Na-SO4.dat":w,"../../../../data/standards/parameters/Pitzer/pairs/Na-Sulfite.dat":ot,"../../../../data/standards/parameters/Pitzer/pairs/NiII-Br.dat":rt,"../../../../data/standards/parameters/Pitzer/pairs/NiII-Cl.dat":st,"../../../../data/standards/parameters/Pitzer/pairs/NiII-ClO4.dat":lt,"../../../../data/standards/parameters/Pitzer/pairs/NiII-NO3.dat":ct,"../../../../data/standards/parameters/Pitzer/pairs/NiII-SO4.dat":pt,"../../../../data/standards/parameters/Pitzer/pairs/Pb-Cl.dat":mt,"../../../../data/standards/parameters/Pitzer/pairs/Pb-ClO4.dat":dt,"../../../../data/standards/parameters/Pitzer/pairs/Pb-NO3.dat":ht,"../../../../data/standards/parameters/Pitzer/pairs/Rb-Acetate.dat":ut,"../../../../data/standards/parameters/Pitzer/pairs/Rb-Br.dat":ft,"../../../../data/standards/parameters/Pitzer/pairs/Rb-Cl.dat":bt,"../../../../data/standards/parameters/Pitzer/pairs/Rb-F.dat":yt,"../../../../data/standards/parameters/Pitzer/pairs/Rb-I.dat":vt,"../../../../data/standards/parameters/Pitzer/pairs/Rb-NO2.dat":Ct,"../../../../data/standards/parameters/Pitzer/pairs/Rb-NO3.dat":gt,"../../../../data/standards/parameters/Pitzer/pairs/Rb-SO4.dat":_t,"../../../../data/standards/parameters/Pitzer/pairs/Sr-Br.dat":Pt,"../../../../data/standards/parameters/Pitzer/pairs/Sr-Cl.dat":zt,"../../../../data/standards/parameters/Pitzer/pairs/Sr-ClO4.dat":Et,"../../../../data/standards/parameters/Pitzer/pairs/Sr-HCO3.dat":Dt,"../../../../data/standards/parameters/Pitzer/pairs/Sr-I.dat":wt,"../../../../data/standards/parameters/Pitzer/pairs/Sr-NO3.dat":Ot,"../../../../data/standards/parameters/Pitzer/pairs/Sr-SO4.dat":St,"../../../../data/standards/parameters/Pitzer/pairs/TlI-Acetate.dat":At,"../../../../data/standards/parameters/Pitzer/pairs/TlI-Cl.dat":Tt,"../../../../data/standards/parameters/Pitzer/pairs/TlI-ClO4.dat":Rt,"../../../../data/standards/parameters/Pitzer/pairs/TlI-NO2.dat":xt,"../../../../data/standards/parameters/Pitzer/pairs/TlI-NO3.dat":It,"../../../../data/standards/parameters/Pitzer/pairs/Zn-Br.dat":kt,"../../../../data/standards/parameters/Pitzer/pairs/Zn-Cl.dat":Vt,"../../../../data/standards/parameters/Pitzer/pairs/Zn-ClO4.dat":Nt,"../../../../data/standards/parameters/Pitzer/pairs/Zn-F.dat":Ht,"../../../../data/standards/parameters/Pitzer/pairs/Zn-I.dat":Mt,"../../../../data/standards/parameters/Pitzer/pairs/Zn-NO3.dat":Kt,"../../../../data/standards/parameters/Pitzer/pairs/Zn-SO4.dat":Gt}),v=e=>e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,"");function ta(){const e=Object.values(Wt).map(v),n=a=>/\btCorrelationForm\s+(\w+)\s*;/.exec(a)?.[1]??"",t=a=>/d(beta0|beta1|beta2|Cphi)_dT|temperatureSeries/.test(a),i=a=>/\btemperature\s*\{\s*min\b/.test(a),o=e.filter(a=>n(a)==="linearSlopes");return{total:e.length,withT:e.filter(t).length,slopes:o.length,series:e.filter(a=>n(a)==="temperatureSeries").length,printed:e.filter(a=>n(a)==="silvesterPitzer1977").length,withSpan:e.filter(i).length,slopesNoSpan:o.filter(a=>!i(a)).length}}const C=Object.assign({"../../../../tutorials/props/electrolyte/bromley_kcl_temperature_anchor/constant/experiments/snipes1975_kcl_313K.dat":V,"../../../../tutorials/props/electrolyte/bromley_kcl_temperature_anchor/constant/experiments/snipes1975_kcl_333K.dat":k,"../../../../tutorials/props/electrolyte/bromley_kcl_temperature_anchor/constant/experiments/snipes1975_kcl_353K.dat":I}),qt=[{celsius:40,kelvin:313.15,stem:"313K"},{celsius:60,kelvin:333.15,stem:"333K"},{celsius:80,kelvin:353.15,stem:"353K"}],aa="Snipes, Manly and Ensor (1975), Table V",ia="tutorials/props/electrolyte/bromley_kcl_temperature_anchor",Bt=e=>{const n=Object.keys(C).find(t=>t.endsWith(`/snipes1975_kcl_${e.stem}.dat`));if(!n)throw new Error(`electrolyteTemperatureData: snipes1975_kcl_${e.stem}.dat is not bundled`);return n},g=e=>C[Bt(e)];function oa(e){const n=v(g(e)),t=/\bdata\s*\(([\s\S]*?)\)\s*;/.exec(n)?.[1]??"",i=[];for(const o of t.split(`
`)){const a=o.trim().split(/\s+/).map(Number);a.length>=2&&a.every(Number.isFinite)&&i.push({m:a[0],gamma:a[1]})}return i}const Jt=["pitzerHMW","bromley","meissner"],c=e=>e.toPrecision(10).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,""),Lt=e=>`operations
(
${e.join(`
`)}
);
`,p=(e,n,t)=>({"electrolyteTemperature.cho":"","system/controlDict":D(e),"system/propsDict":Lt(n),"constant/thermoPhysPropDict":t}),y=(e,n)=>`kcl${e.stem}_${n}`;function ra(){const e=[],n={};for(const t of qt){const i=`constant/experiments/snipes1975_kcl_${t.stem}.dat`;n[i]=g(t);for(const o of Jt)e.push(`    { name ${y(t,o)}; type ionActivity; model ${o}; cation K; anion Cl; temperature ${c(t.kelvin)}; molality { from 0.5; to 4.5; n 9; } validation { dataset "${i}"; } output { file ${y(t,o)}.csv; } }`)}return{...p("KCl at 40, 60 and 80 C against Snipes",e,u),...n}}const sa=[{id:"NaCl",label:"NaCl",cation:"Na",anion:"Cl"},{id:"KCl",label:"KCl",cation:"K",anion:"Cl"},{id:"CaCl2",label:"CaCl₂",cation:"Ca",anion:"Cl"},{id:"MgCl2",label:"MgCl₂",cation:"Mg",anion:"Cl"}],Ft=[10,20,25,30,40,50,60,70,80,90,100],m={from:.5,to:3,n:6},l=(e,n)=>`win${e}_${n}`,Ut=["pitzerHMW","bromley"];function la(e){const n=[];for(const t of Ft)for(const i of Ut)n.push(`    { name ${l(t,i)}; type ionActivity; model ${i}; cation ${e.cation}; anion ${e.anion}; temperature ${c(t+273.15)}; molality { from ${m.from}; to ${m.to}; n ${m.n}; } output { file ${l(t,i)}.csv; } }`);return p(`${e.id} over temperature, Pitzer and Bromley`,n,u)}function ca(e,n){const t=`    { name point; type ionActivity; model pitzerHMW; cation ${e.cation}; anion ${e.anion}; temperature ${c(n+273.15)}; molality { from 1; to 1; n 2; } output { file point.csv; } }`;return p(`${e.id} at ${n} C, Pitzer`,[t],u)}function pa(e,n,t,i){const o=e?.csvFiles??{},a=Object.keys(o).find(r=>r===`${l(n,t)}.csv`||r.endsWith(`/${l(n,t)}.csv`));if(!a)return NaN;const s=o[a].trim().split(/\r?\n/),f=s[0].split(",").map(r=>r.trim());for(const r of s.slice(1)){const b=r.split(",").map(Number);if(Math.abs(b[f.indexOf("m")]-i)<1e-9)return b[f.indexOf("gamma_pm")]}return NaN}function ma(e,n){const t=(e?.advisories??[]).find(i=>i.category==="validity"&&i.locus===`Pitzer pair '${n}'`&&i.message.startsWith("used at T"));return t?t.message:null}function da(e){const n=e?/validity span \(([0-9.]+) ([0-9.]+) K\)/.exec(e):null;return n?[Number(n[1]),Number(n[2])]:null}const Yt=["recordType    thermophysicalPropertySystem;","schemaVersion 1;","","components ( water );","","aqueousProperties","{","    activityCoefficients","    {","        model          PitzerHMW;","        referenceBasis aqueousMolality;","    }","}",""].join(`
`),d=.05,Zt=[10,25,40,50,60,80,100,120,150],ha=120,h=e=>`gyp${e}`;function ua(){const e=Zt.map(n=>`    { name ${h(n)}; type speciate; temperature ${c(n+273.15)}; analyticalTotals { Ca ${d} mol/kg; SO4 ${d} mol/kg; } pH 7.0; equilibrate { minerals ( gypsum anhydrite ); } output { file ${h(n)}.csv; } }`);return p("gypsum and anhydrite from 10 to 150 C",e,Yt)}function fa(e,n){const t=e?.operationResults?.find(s=>s.name===h(n))?.diagnostics;if(!t)return null;const i=t.n_gypsum??NaN,o=t.n_anhydrite??NaN,a=i>1e-9?"gypsum":o>1e-9?"anhydrite":"none";return{celsius:n,stable:a,solubility:d-(i+o),siOther:a==="gypsum"?t.SI_anhydrite??NaN:t.SI_gypsum??NaN}}export{Jt as F,ha as G,ia as K,sa as W,Yt as a,d as b,Zt as c,aa as d,qt as e,Ft as f,da as g,ua as h,fa as i,y as j,ra as k,ta as l,pa as m,ca as n,ma as p,oa as s,la as w};
