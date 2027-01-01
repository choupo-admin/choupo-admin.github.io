import{b as v,_ as w,e as E,d as S}from"./electrolyteSection-BU8-O9Nk.js";import{a as T,_ as D}from"./Na-Cl-B9wDceZj.js";import{a as O,_ as A}from"./NH4-Cl-Ck7UyNQs.js";import{cy as x,cx as R,cw as k}from"./index-rRbAl5ta.js";import{k as I}from"./electrolyteModels-D0yuCbIf.js";const V=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,N=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,H=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,M=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,K=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,G=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,q=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,B=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
  Pitzer binary ion-interaction parameters --- Ba(2+) / SO4(2-): ZERO by the
  model's declaration.
  Monnin (1999) carries NO Ba-SO4 virial coefficient: "no Ba-SO4 or Sr-SO4
  interaction parameters or association constants are included in the model"
  (p. 193, section 4.1) except the neutral ion pair BaSO4(aq), which takes
  all of the association (chemistry/BaSO4aq-formation.dat).  Pitzer's
  expression then reduces to the Debye-Hueckel term for this pair.  Putting a
  nonzero beta here AND the ion pair would count the association twice; this
  record exists so the zero is an explicit, cited statement and not a silent
  default.  Monnin (1988, Chem. Geol. 71, 283-296, pp. 291-292) reached the
  same conclusion without an ion pair ("setting the beta(BaSO4) parameters to
  zero is a very satisfactory approximation").
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ba; anion SO4; }

//  The complexes these (zero) coefficients go WITH: the neutral ion pair
//  BaSO4(aq) of Monnin (1999), Eq. (15) -- chemistry/BaSO4aq-formation.dat.
complexes ( BaSO4aq );

//  The solid phase whose solubility constant was fitted WITH this set:
//  on it SI_barite is judged on bariteMonnin1999 (components/barite.dat,
//  log Ksp -10.005), not on the catalogue's -9.88.
solidPhases ( bariteMonnin1999 );

parameters
{
    beta0 0.0;
    beta1 0.0;
    beta2 0.0;
    Cphi 0.0;
    alpha1 1.4;
    alpha2 12.0;
}

source "Monnin, Chem. Geol. 153 (1999) 187-209, p. 193 (section 4.1): no Ba-SO4 interaction parameters; Monnin, Chem. Geol. 71 (1988) 283-296, pp. 291-292";
`,F=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,J=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
  Pitzer binary ion-interaction parameters --- Ca(2+) / HSO4(-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ca-HSO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation Ca; anion HSO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

parameters
{
    beta0 0.2145;
    beta1 2.53;
    beta2 0.0;
    Cphi 0.0;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Z=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,$=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,j=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,X=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- Ca(2+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the Ca-SO4 pair, consumed by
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

pair { cation Ca; anion SO4; }

//  The complexes these coefficients were fitted WITH: none.  The fit assumes
//  complete dissociation of this pair, so its association is inside the
//  coefficients and the speciation network activates no ion pair of these two
//  ions on this parameter set (Theory Guide, sec:pitzer-set-complexes).
complexes ( );

//  The solid phases whose solubility constant was fitted WITH these
//  coefficients: on this set SI_gypsum is judged on gypsumAppelo2015
//  (components/gypsum.dat, log K -4.6006), not on the catalogue's -4.55, and
//  SI_anhydrite on anhydriteAppelo2015 (components/CaSO4.dat, log K -4.2513),
//  not on the ion-association database's -4.25 (fitted 50-160 C).
solidPhases ( gypsumAppelo2015 anhydriteAppelo2015 );

parameters
{
    beta0 0.0;
    beta1 3.546;
    beta2 -59.3;
    Cphi 0.114;
    alpha1 1.4;
    alpha2 12.0;
}

source "Appelo, Appl. Geochem. 55 (2015) 62";
`,Q=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ee=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,te=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ne=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ae=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ie=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,oe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,re=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,se=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,le=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ce=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,pe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,me=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,he=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,de=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ue=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,fe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,be=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ye=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ve=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ge=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ce=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,_e=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Pe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ze=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,we=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ee=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Se=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Te=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,De=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ae=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,xe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Re=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ke=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ie=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ve=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ne=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,He=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Pitzer binary ion-interaction parameters --- H(+) / SO4(2-) in aqueous
  solution.
  Role: the beta0 / beta1 / Cphi set (alpha1 2.0) of the Pitzer virial
  expansion -- the cation-anion second and third virial coefficients behind
  the mean activity and osmotic coefficients of the H-SO4 pair, consumed by
  the pitzer (single-salt VLE) and pitzerHMW (multi-ion speciation) activity
  engines.
  Source: Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49 --
  full provenance string in the source entry below.
\\*-----------------------------------------------------------------------------*/
recordType electrolytePairParameters;
schemaVersion 1;

model pitzer;

pair { cation H; anion SO4; }

//  The complexes these coefficients were fitted WITH.  HSO4- is a species of
//  the model (Harvie, Moller & Weare 1984, section III and Table 4: "the
//  observed solution behavior cannot be conveniently represented ... unless ion
//  complex species are assumed in the model (e.g., HSO4-...)"); the H-SO4
//  coefficients describe the free ions beside it.
complexes ( HSO4 );

parameters
{
    beta0 0.0298;
    beta1 0.0;
    beta2 0.0;
    Cphi 0.0438;
    alpha1 2.0;
    alpha2 12.0;
}

source "Appelo, Parkhurst & Post, Geochim. Cosmochim. Acta 125 (2014) 49";
`,Me=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ke=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,We=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ge=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,qe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Be=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Le=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Fe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Je=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ue=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ye=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ze=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,$e=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,je=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Xe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Qe=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,et=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,tt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,nt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,at=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,it=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ot=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,rt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,st=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,lt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ct=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,pt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,mt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ht=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,dt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ut=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ft=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,bt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,yt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,vt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,gt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ct=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,_t=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Pt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,zt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,wt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Et=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,St=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Tt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Dt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ot=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,At=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,xt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Rt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,kt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,It=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Vt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Nt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ht=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Mt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Kt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Wt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Gt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,qt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Bt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Lt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ft=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Jt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Ut=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Yt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Zt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,$t=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,jt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Xt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Qt=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,en=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,tn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,nn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,an=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,on=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,rn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,sn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,ln=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,cn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,pn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,mn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,hn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,dn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,un=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,fn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,bn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,yn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,vn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,gn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Cn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,_n=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Pn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,zn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,wn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,En=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Sn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Tn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Dn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,On=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,An=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,xn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Rn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,kn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,In=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Vn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Nn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Hn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Mn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Kn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Wn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Gn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,qn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,Bn=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,s=Object.assign({"../../../../data/standards/parameters/Pitzer/pairs/Ag-NO3.dat":V,"../../../../data/standards/parameters/Pitzer/pairs/Al-Cl.dat":N,"../../../../data/standards/parameters/Pitzer/pairs/Ba-Acetate.dat":H,"../../../../data/standards/parameters/Pitzer/pairs/Ba-Br.dat":M,"../../../../data/standards/parameters/Pitzer/pairs/Ba-Cl.dat":K,"../../../../data/standards/parameters/Pitzer/pairs/Ba-ClO4.dat":W,"../../../../data/standards/parameters/Pitzer/pairs/Ba-I.dat":G,"../../../../data/standards/parameters/Pitzer/pairs/Ba-NO3.dat":q,"../../../../data/standards/parameters/Pitzer/pairs/Ba-OH.dat":B,"../../../../data/standards/parameters/Pitzer/pairs/Ba-SO4.dat":L,"../../../../data/standards/parameters/Pitzer/pairs/Ca-Br.dat":F,"../../../../data/standards/parameters/Pitzer/pairs/Ca-Cl.dat":S,"../../../../data/standards/parameters/Pitzer/pairs/Ca-ClO4.dat":J,"../../../../data/standards/parameters/Pitzer/pairs/Ca-HCO3.dat":U,"../../../../data/standards/parameters/Pitzer/pairs/Ca-HSO4.dat":Y,"../../../../data/standards/parameters/Pitzer/pairs/Ca-I.dat":Z,"../../../../data/standards/parameters/Pitzer/pairs/Ca-NO3.dat":$,"../../../../data/standards/parameters/Pitzer/pairs/Ca-OH.dat":j,"../../../../data/standards/parameters/Pitzer/pairs/Ca-SO4.dat":X,"../../../../data/standards/parameters/Pitzer/pairs/CaBOH4-Cl.dat":Q,"../../../../data/standards/parameters/Pitzer/pairs/Cd-Br.dat":ee,"../../../../data/standards/parameters/Pitzer/pairs/Cd-Cl.dat":te,"../../../../data/standards/parameters/Pitzer/pairs/Cd-ClO4.dat":ne,"../../../../data/standards/parameters/Pitzer/pairs/Cd-I.dat":ae,"../../../../data/standards/parameters/Pitzer/pairs/Cd-NO2.dat":ie,"../../../../data/standards/parameters/Pitzer/pairs/Cd-NO3.dat":oe,"../../../../data/standards/parameters/Pitzer/pairs/Cd-SO4.dat":re,"../../../../data/standards/parameters/Pitzer/pairs/CoII-Br.dat":se,"../../../../data/standards/parameters/Pitzer/pairs/CoII-Cl.dat":le,"../../../../data/standards/parameters/Pitzer/pairs/CoII-ClO4.dat":ce,"../../../../data/standards/parameters/Pitzer/pairs/CoII-I.dat":pe,"../../../../data/standards/parameters/Pitzer/pairs/CoII-NO3.dat":me,"../../../../data/standards/parameters/Pitzer/pairs/CoII-SO4.dat":he,"../../../../data/standards/parameters/Pitzer/pairs/Cs-Acetate.dat":de,"../../../../data/standards/parameters/Pitzer/pairs/Cs-Br.dat":ue,"../../../../data/standards/parameters/Pitzer/pairs/Cs-Cl.dat":fe,"../../../../data/standards/parameters/Pitzer/pairs/Cs-F.dat":be,"../../../../data/standards/parameters/Pitzer/pairs/Cs-I.dat":ye,"../../../../data/standards/parameters/Pitzer/pairs/Cs-NO2.dat":ve,"../../../../data/standards/parameters/Pitzer/pairs/Cs-NO3.dat":ge,"../../../../data/standards/parameters/Pitzer/pairs/Cs-OH.dat":Ce,"../../../../data/standards/parameters/Pitzer/pairs/Cs-SO4.dat":_e,"../../../../data/standards/parameters/Pitzer/pairs/CuII-Br.dat":Pe,"../../../../data/standards/parameters/Pitzer/pairs/CuII-Cl.dat":ze,"../../../../data/standards/parameters/Pitzer/pairs/CuII-ClO4.dat":we,"../../../../data/standards/parameters/Pitzer/pairs/CuII-NO3.dat":Ee,"../../../../data/standards/parameters/Pitzer/pairs/CuII-SO4.dat":Se,"../../../../data/standards/parameters/Pitzer/pairs/FeII-Cl.dat":Te,"../../../../data/standards/parameters/Pitzer/pairs/FeII-HSO4.dat":De,"../../../../data/standards/parameters/Pitzer/pairs/FeII-SO4.dat":Oe,"../../../../data/standards/parameters/Pitzer/pairs/FeIII-Cl.dat":Ae,"../../../../data/standards/parameters/Pitzer/pairs/H-Br.dat":xe,"../../../../data/standards/parameters/Pitzer/pairs/H-Cl.dat":Re,"../../../../data/standards/parameters/Pitzer/pairs/H-ClO4.dat":ke,"../../../../data/standards/parameters/Pitzer/pairs/H-HSO4.dat":Ie,"../../../../data/standards/parameters/Pitzer/pairs/H-I.dat":Ve,"../../../../data/standards/parameters/Pitzer/pairs/H-NO3.dat":Ne,"../../../../data/standards/parameters/Pitzer/pairs/H-SO4.dat":He,"../../../../data/standards/parameters/Pitzer/pairs/K-Acetate.dat":Me,"../../../../data/standards/parameters/Pitzer/pairs/K-B3O3OH4.dat":Ke,"../../../../data/standards/parameters/Pitzer/pairs/K-B4O5OH4.dat":We,"../../../../data/standards/parameters/Pitzer/pairs/K-BOH4.dat":Ge,"../../../../data/standards/parameters/Pitzer/pairs/K-Br.dat":qe,"../../../../data/standards/parameters/Pitzer/pairs/K-BrO3.dat":Be,"../../../../data/standards/parameters/Pitzer/pairs/K-CO3.dat":Le,"../../../../data/standards/parameters/Pitzer/pairs/K-Cl.dat":D,"../../../../data/standards/parameters/Pitzer/pairs/K-ClO3.dat":Fe,"../../../../data/standards/parameters/Pitzer/pairs/K-Cr2O7.dat":Je,"../../../../data/standards/parameters/Pitzer/pairs/K-CrO4.dat":Ue,"../../../../data/standards/parameters/Pitzer/pairs/K-F.dat":Ye,"../../../../data/standards/parameters/Pitzer/pairs/K-H2PO4.dat":Ze,"../../../../data/standards/parameters/Pitzer/pairs/K-HCO3.dat":$e,"../../../../data/standards/parameters/Pitzer/pairs/K-HPO4.dat":je,"../../../../data/standards/parameters/Pitzer/pairs/K-HSO4.dat":Xe,"../../../../data/standards/parameters/Pitzer/pairs/K-I.dat":Qe,"../../../../data/standards/parameters/Pitzer/pairs/K-NO2.dat":et,"../../../../data/standards/parameters/Pitzer/pairs/K-NO3.dat":tt,"../../../../data/standards/parameters/Pitzer/pairs/K-OH.dat":nt,"../../../../data/standards/parameters/Pitzer/pairs/K-SCN.dat":at,"../../../../data/standards/parameters/Pitzer/pairs/K-SO4.dat":it,"../../../../data/standards/parameters/Pitzer/pairs/Li-Acetate.dat":ot,"../../../../data/standards/parameters/Pitzer/pairs/Li-Br.dat":rt,"../../../../data/standards/parameters/Pitzer/pairs/Li-BrO3.dat":st,"../../../../data/standards/parameters/Pitzer/pairs/Li-CO3.dat":lt,"../../../../data/standards/parameters/Pitzer/pairs/Li-Cl.dat":A,"../../../../data/standards/parameters/Pitzer/pairs/Li-ClO3.dat":ct,"../../../../data/standards/parameters/Pitzer/pairs/Li-ClO4.dat":pt,"../../../../data/standards/parameters/Pitzer/pairs/Li-I.dat":mt,"../../../../data/standards/parameters/Pitzer/pairs/Li-NO2.dat":ht,"../../../../data/standards/parameters/Pitzer/pairs/Li-NO3.dat":dt,"../../../../data/standards/parameters/Pitzer/pairs/Li-OH.dat":ut,"../../../../data/standards/parameters/Pitzer/pairs/Li-SO4.dat":ft,"../../../../data/standards/parameters/Pitzer/pairs/Mg-Acetate.dat":bt,"../../../../data/standards/parameters/Pitzer/pairs/Mg-Br.dat":yt,"../../../../data/standards/parameters/Pitzer/pairs/Mg-Cl.dat":vt,"../../../../data/standards/parameters/Pitzer/pairs/Mg-ClO4.dat":gt,"../../../../data/standards/parameters/Pitzer/pairs/Mg-HCO3.dat":Ct,"../../../../data/standards/parameters/Pitzer/pairs/Mg-HSO4.dat":_t,"../../../../data/standards/parameters/Pitzer/pairs/Mg-I.dat":Pt,"../../../../data/standards/parameters/Pitzer/pairs/Mg-NO3.dat":zt,"../../../../data/standards/parameters/Pitzer/pairs/Mg-SO4.dat":E,"../../../../data/standards/parameters/Pitzer/pairs/MgBOH4-Cl.dat":wt,"../../../../data/standards/parameters/Pitzer/pairs/MgOH-Cl.dat":Et,"../../../../data/standards/parameters/Pitzer/pairs/MnII-Br.dat":St,"../../../../data/standards/parameters/Pitzer/pairs/MnII-Cl.dat":Tt,"../../../../data/standards/parameters/Pitzer/pairs/MnII-ClO4.dat":Dt,"../../../../data/standards/parameters/Pitzer/pairs/MnII-SO4.dat":Ot,"../../../../data/standards/parameters/Pitzer/pairs/NH4-Cl.dat":O,"../../../../data/standards/parameters/Pitzer/pairs/NH4-ClO4.dat":At,"../../../../data/standards/parameters/Pitzer/pairs/NH4-HPO4.dat":xt,"../../../../data/standards/parameters/Pitzer/pairs/NH4-I.dat":Rt,"../../../../data/standards/parameters/Pitzer/pairs/NH4-NO3.dat":kt,"../../../../data/standards/parameters/Pitzer/pairs/NH4-SCN.dat":It,"../../../../data/standards/parameters/Pitzer/pairs/NH4-SO4.dat":Vt,"../../../../data/standards/parameters/Pitzer/pairs/Na-Acetate.dat":Nt,"../../../../data/standards/parameters/Pitzer/pairs/Na-B3O3OH4.dat":Ht,"../../../../data/standards/parameters/Pitzer/pairs/Na-B4O5OH4.dat":Mt,"../../../../data/standards/parameters/Pitzer/pairs/Na-BOH4.dat":Kt,"../../../../data/standards/parameters/Pitzer/pairs/Na-Br.dat":Wt,"../../../../data/standards/parameters/Pitzer/pairs/Na-BrO3.dat":Gt,"../../../../data/standards/parameters/Pitzer/pairs/Na-But.dat":qt,"../../../../data/standards/parameters/Pitzer/pairs/Na-CO3.dat":Bt,"../../../../data/standards/parameters/Pitzer/pairs/Na-Cl.dat":T,"../../../../data/standards/parameters/Pitzer/pairs/Na-ClO3.dat":Lt,"../../../../data/standards/parameters/Pitzer/pairs/Na-ClO4.dat":Ft,"../../../../data/standards/parameters/Pitzer/pairs/Na-CrO4.dat":Jt,"../../../../data/standards/parameters/Pitzer/pairs/Na-F.dat":Ut,"../../../../data/standards/parameters/Pitzer/pairs/Na-Formate.dat":Yt,"../../../../data/standards/parameters/Pitzer/pairs/Na-Fumar.dat":Zt,"../../../../data/standards/parameters/Pitzer/pairs/Na-H2PO4.dat":$t,"../../../../data/standards/parameters/Pitzer/pairs/Na-HCO3.dat":jt,"../../../../data/standards/parameters/Pitzer/pairs/Na-HPO4.dat":Xt,"../../../../data/standards/parameters/Pitzer/pairs/Na-HSO4.dat":Qt,"../../../../data/standards/parameters/Pitzer/pairs/Na-I.dat":en,"../../../../data/standards/parameters/Pitzer/pairs/Na-Male.dat":tn,"../../../../data/standards/parameters/Pitzer/pairs/Na-NO2.dat":nn,"../../../../data/standards/parameters/Pitzer/pairs/Na-NO3.dat":an,"../../../../data/standards/parameters/Pitzer/pairs/Na-OH.dat":on,"../../../../data/standards/parameters/Pitzer/pairs/Na-Propn.dat":rn,"../../../../data/standards/parameters/Pitzer/pairs/Na-SCN.dat":sn,"../../../../data/standards/parameters/Pitzer/pairs/Na-SO4.dat":w,"../../../../data/standards/parameters/Pitzer/pairs/Na-Sulfite.dat":ln,"../../../../data/standards/parameters/Pitzer/pairs/NiII-Br.dat":cn,"../../../../data/standards/parameters/Pitzer/pairs/NiII-Cl.dat":pn,"../../../../data/standards/parameters/Pitzer/pairs/NiII-ClO4.dat":mn,"../../../../data/standards/parameters/Pitzer/pairs/NiII-NO3.dat":hn,"../../../../data/standards/parameters/Pitzer/pairs/NiII-SO4.dat":dn,"../../../../data/standards/parameters/Pitzer/pairs/Pb-Cl.dat":un,"../../../../data/standards/parameters/Pitzer/pairs/Pb-ClO4.dat":fn,"../../../../data/standards/parameters/Pitzer/pairs/Pb-NO3.dat":bn,"../../../../data/standards/parameters/Pitzer/pairs/Rb-Acetate.dat":yn,"../../../../data/standards/parameters/Pitzer/pairs/Rb-Br.dat":vn,"../../../../data/standards/parameters/Pitzer/pairs/Rb-Cl.dat":gn,"../../../../data/standards/parameters/Pitzer/pairs/Rb-F.dat":Cn,"../../../../data/standards/parameters/Pitzer/pairs/Rb-I.dat":_n,"../../../../data/standards/parameters/Pitzer/pairs/Rb-NO2.dat":Pn,"../../../../data/standards/parameters/Pitzer/pairs/Rb-NO3.dat":zn,"../../../../data/standards/parameters/Pitzer/pairs/Rb-SO4.dat":wn,"../../../../data/standards/parameters/Pitzer/pairs/Sr-Br.dat":En,"../../../../data/standards/parameters/Pitzer/pairs/Sr-Cl.dat":Sn,"../../../../data/standards/parameters/Pitzer/pairs/Sr-ClO4.dat":Tn,"../../../../data/standards/parameters/Pitzer/pairs/Sr-HCO3.dat":Dn,"../../../../data/standards/parameters/Pitzer/pairs/Sr-I.dat":On,"../../../../data/standards/parameters/Pitzer/pairs/Sr-NO3.dat":An,"../../../../data/standards/parameters/Pitzer/pairs/Sr-SO4.dat":xn,"../../../../data/standards/parameters/Pitzer/pairs/TlI-Acetate.dat":Rn,"../../../../data/standards/parameters/Pitzer/pairs/TlI-Cl.dat":kn,"../../../../data/standards/parameters/Pitzer/pairs/TlI-ClO4.dat":In,"../../../../data/standards/parameters/Pitzer/pairs/TlI-NO2.dat":Vn,"../../../../data/standards/parameters/Pitzer/pairs/TlI-NO3.dat":Nn,"../../../../data/standards/parameters/Pitzer/pairs/Zn-Br.dat":Hn,"../../../../data/standards/parameters/Pitzer/pairs/Zn-Cl.dat":Mn,"../../../../data/standards/parameters/Pitzer/pairs/Zn-ClO4.dat":Kn,"../../../../data/standards/parameters/Pitzer/pairs/Zn-F.dat":Wn,"../../../../data/standards/parameters/Pitzer/pairs/Zn-I.dat":Gn,"../../../../data/standards/parameters/Pitzer/pairs/Zn-NO3.dat":qn,"../../../../data/standards/parameters/Pitzer/pairs/Zn-SO4.dat":Bn}),c=e=>e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/[^\n]*/g,"");function Ln(){const e=Object.values(s).map(c),t=a=>/\btCorrelationForm\s+(\w+)\s*;/.exec(a)?.[1]??"",n=a=>/d(beta0|beta1|beta2|Cphi)_dT|temperatureSeries/.test(a),i=a=>/\btemperature\s*\{\s*min\b/.test(a),o=e.filter(a=>t(a)==="linearSlopes");return{total:e.length,withT:e.filter(n).length,slopes:o.length,series:e.filter(a=>t(a)==="temperatureSeries").length,printed:e.filter(a=>t(a)==="silvesterPitzer1977").length,withSpan:e.filter(i).length,slopesNoSpan:o.filter(a=>!i(a)).length}}function ca(e){const t=Object.keys(s).find(i=>i.endsWith(`/${e}.dat`));if(Fn(e))return null;const n=t?/\blphiValidityMax\s+([0-9.]+)\s*;/.exec(c(s[t])):null;return n?Number(n[1]):null}function Fn(e){const t=Object.keys(s).find(a=>a.endsWith(`/${e}.dat`)),n=t?c(s[t]):"",i=/\bTvalidLo\s+([0-9.]+)\s*;/.exec(n),o=/\bTvalidHi\s+([0-9.]+)\s*;/.exec(n);return i&&o?[Number(i[1]),Number(o[1])]:null}const g=Object.assign({"../../../../tutorials/props/electrolyte/pitzer_kcl_temperature_anchor/constant/experiments/snipes1975_kcl_313K.dat":k,"../../../../tutorials/props/electrolyte/pitzer_kcl_temperature_anchor/constant/experiments/snipes1975_kcl_333K.dat":R,"../../../../tutorials/props/electrolyte/pitzer_kcl_temperature_anchor/constant/experiments/snipes1975_kcl_353K.dat":x}),Jn=[{celsius:40,kelvin:313.15,stem:"313K"},{celsius:60,kelvin:333.15,stem:"333K"},{celsius:80,kelvin:353.15,stem:"353K"}],pa="Snipes, Manly and Ensor (1975), Table V",Un=e=>{const t=Object.keys(g).find(n=>n.endsWith(`/snipes1975_kcl_${e.stem}.dat`));if(!t)throw new Error(`electrolyteTemperatureData: snipes1975_kcl_${e.stem}.dat is not bundled`);return t},C=e=>g[Un(e)];function ma(e){const t=c(C(e)),n=/\bdata\s*\(([\s\S]*?)\)\s*;/.exec(t)?.[1]??"",i=[];for(const o of n.split(`
`)){const a=o.trim().split(/\s+/).map(Number);a.length>=2&&a.every(Number.isFinite)&&i.push({m:a[0],gamma:a[1]})}return i}const p=e=>e.toPrecision(10).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,""),Yn=e=>`operations
(
${e.join(`
`)}
);
`,m=(e,t,n)=>({"electrolyteTemperature.cho":"","system/controlDict":I(e),"system/propsDict":Yn(t),"constant/thermoPhysPropDict":n}),u=e=>`kcl${e.stem}_pitzerHMW`;function ha(){const e=[],t={};for(const n of Jn){const i=`constant/experiments/snipes1975_kcl_${n.stem}.dat`;t[i]=C(n),e.push(`    { name ${u(n)}; type ionActivity; model pitzerHMW; cation K; anion Cl; temperature ${p(n.kelvin)}; molality { from 0.5; to 4.5; n 9; } validation { dataset "${i}"; } output { file ${u(n)}.csv; } }`)}return{...m("KCl at 40, 60 and 80 C against Snipes",e,v),...t}}function _(e,t){const n=e?.csvFiles??{},i=Object.keys(n).find(r=>r===`${t}.csv`||r.endsWith(`/${t}.csv`));if(!i)return[];const o=n[i].trim().split(/\r?\n/),a=o[0].split(",").map(r=>r.trim()),h=a.indexOf("m"),z=a.indexOf("gamma_pm");return o.slice(1).map(r=>r.split(",").map(Number)).map(r=>[r[h],r[z]])}const P=(e,t)=>e.find(([n])=>Math.abs(n-t)<1e-9)?.[1]??NaN,Zn=(e,t)=>_(e,u(t)),da=(e,t,n)=>P(Zn(e,t),n),ua=[{id:"NaCl",label:"NaCl",cation:"Na",anion:"Cl"},{id:"KCl",label:"KCl",cation:"K",anion:"Cl"},{id:"CaCl2",label:"CaCl₂",cation:"Ca",anion:"Cl"},{id:"MgCl2",label:"MgCl₂",cation:"Mg",anion:"Cl"}],$n=[10,20,25,30,40,50,60,70,80,90,100],d={from:.5,to:3,n:6},f=e=>`win${e}_pitzerHMW`;function fa(e){const t=$n.map(n=>`    { name ${f(n)}; type ionActivity; model pitzerHMW; cation ${e.cation}; anion ${e.anion}; temperature ${p(n+273.15)}; molality { from ${d.from}; to ${d.to}; n ${d.n}; } output { file ${f(n)}.csv; } }`);return m(`${e.id} over temperature, Pitzer`,t,v)}function ba(e,t){const n=`    { name point; type ionActivity; model pitzerHMW; cation ${e.cation}; anion ${e.anion}; temperature ${p(t+273.15)}; molality { from 1; to 1; n 2; } output { file point.csv; } }`;return m(`${e.id} at ${t} C, Pitzer`,[n],v)}function ya(e,t,n){return P(_(e,f(t)),n)}function va(e,t){const n=(e?.advisories??[]).find(i=>i.category==="validity"&&i.locus===`Pitzer pair '${t}'`&&i.message.startsWith("used at T"));return n?n.message:null}function ga(e){const t=e?/validity span \(([0-9.]+) ([0-9.]+) K\)/.exec(e):null;return t?[Number(t[1]),Number(t[2])]:null}const jn=["recordType    thermophysicalPropertySystem;","schemaVersion 1;","","components ( water );","","aqueousProperties","{","    activityCoefficients","    {","        model          PitzerHMW;","        referenceBasis aqueousMolality;","    }","}",""].join(`
`),b=.05,Xn=[10,25,40,50,60,80,100,120,150],Ca=120,y=e=>`gyp${e}`;function _a(){const e=Xn.map(t=>`    { name ${y(t)}; type speciate; temperature ${p(t+273.15)}; analyticalTotals { Ca ${b} mol/kg; SO4 ${b} mol/kg; } pH 7.0; equilibrate { minerals ( gypsum anhydrite ); } output { file ${y(t)}.csv; } }`);return m("gypsum and anhydrite from 10 to 150 C",e,jn)}function Pa(e,t){const n=e?.operationResults?.find(h=>h.name===y(t))?.diagnostics;if(!n)return null;const i=n.n_gypsum??NaN,o=n.n_anhydrite??NaN,a=i>1e-9?"gypsum":o>1e-9?"anhydrite":"none";return{celsius:t,stable:a,solubility:b-(i+o),siOther:a==="gypsum"?n.SI_anhydrite??NaN:n.SI_gypsum??NaN}}const l=Ln(),Qn=[{file:"src/thermo/electrolyte/PitzerForm.H",line:106,contains:"aPhiRef25 = 0.3915"},{file:"src/thermo/electrolyte/PitzerForm.H",line:105,contains:"bDH       = 1.2"},{file:"src/thermo/electrolyte/AqueousActivity.cpp",line:168,contains:"0.51 * SolventProperties::debyeHuckelFactor(T)"},{file:"src/thermo/electrolyte/AqueousActivity.cpp",line:179,contains:"-A * z * z * (s / (1.0 + s) - 0.3 * I)"},{file:"src/thermo/electrolyte/SpeciationSolver.cpp",line:2724,contains:"a_w from phi = 1"},{file:"src/thermo/electrolyte/PitzerForm.H",line:131,contains:"(2.0 / bDH) * std::log(1.0 + bDH * sI)"},{file:"src/thermo/electrolyte/PitzerForm.H",line:422,contains:"inline double bGammaSingleSalt(double alpha, double beta, double I)"},{file:"src/thermo/electrolyte/PitzerSingleSalt.H",line:284,contains:"Cg = 1.5 * CphiT(T)"},{file:"src/thermo/electrolyte/PitzerSingleSalt.H",line:276,contains:"fGamma(I, aPhi(T))"},{file:"src/thermo/electrolyte/PitzerSingleSalt.H",line:286,contains:"return std::fabs(z_c * z_a) * fg"},{file:"src/thermo/electrolyte/PitzerSingleSalt.H",line:329,contains:"osmoticCoefficient(m, T) * nu * m * Mw_solvent / 1000.0"},{file:"src/thermo/electrolyte/ENRTLSingleSalt.H",line:94,contains:"tau_m_ca * (298.15 / T)"},{file:"src/thermo/electrolyte/ENRTLSingleSalt.H",line:100,contains:"(1.0 + 0.001 * Mw * (nu_c + nu_a) * m)"},{file:"src/thermo/electrolyte/ENRTLSingleSalt.H",line:164,contains:"(nu_c*(pdh(z_c)+lcC) + nu_a*(pdh(z_a)+lcA)) / nu"},{file:"src/thermo/electrolyte/SolventProperties.H",line:83,contains:"1.807e-5"},{file:"src/propertyOps/ElectrolyteFit.H",line:70,contains:"heldOut { every N; offset k; }"}],ea="The activity coefficient of an ion in dilute water is below one, because the Coulomb field of the ion orders its surroundings; at higher molality short-range terms raise it again, above one for several salts; the Debye-Hückel limiting law gives that effect exactly as the solution becomes infinitely dilute, and every model for electrolytes contains it as its first term. Davies adds a correction that depends on the charges alone, Pitzer adds a virial expansion whose coefficients are fitted to each salt, and eNRTL adds a local composition term fitted to each salt and solvent. This chapter sets the three beside critically evaluated activity and osmotic coefficients of NaCl, KCl, CaCl\\(_2\\) and Na\\(_2\\)SO\\(_4\\) at 25 °C, converts the difference into an osmotic pressure, and states which model a solution calls for, by what the solution is for.",ta=[{n:1,title:"Debye-Hückel limiting law",defines:[{id:"debye-huckel-limiting-law",name:"Debye-Hückel limiting law",terms:["Debye-Hückel","Debye-Hueckel","Debye and Hückel"]}],body:"A charged ion orders the solution around it: ions of the opposite sign gather closer, ions of the same sign are displaced. This ionic atmosphere lowers the energy of the ion, so its activity is lower than its {@molality|molality}. A Coulomb field is long-ranged, and the effect persists at dilutions where a neutral solute is already ideal. Debye and Hückel (1923) derived the limit for infinite dilution; the derivation follows, in the forms of Pitzer's notation.",derivation:[{step:"The {@ionic-strength|ionic strength} weights each ion by the square of its charge:",eq:String.raw`I = \tfrac{1}{2}\sum_i m_i z_i^2`},{step:"Around a central ion of charge z_i e_0, the Poisson equation for the mean potential, with the other ions Boltzmann-distributed and the exponential linearized, gives a screened potential. The inverse Debye length is proportional to the square root of the ionic strength:",eq:String.raw`\psi_i(r) = \frac{z_i e_0}{4\pi\varepsilon\, r}\exp(-\kappa r), \qquad \kappa^2 = \frac{2 N_A \rho_w e_0^2}{\varepsilon\, k_B T}\, I`},{step:"The potential at the ion's own position that the atmosphere produces is -z_i e_0 kappa/(4 pi epsilon). Charging the ion from zero against this potential costs the work -(z_i e_0)^2 kappa/(8 pi epsilon), and the activity coefficient is that work in units of k_B T:",eq:String.raw`\ln\gamma_i = -\frac{z_i^2 e_0^2\,\kappa}{8\pi\varepsilon\, k_B T}`},{step:"Substituting kappa and collecting the constants in Pitzer's A_phi gives the dependence on charge squared and on the square root of I:",eq:String.raw`\ln\gamma_i = -3A_\phi\, z_i^2 \sqrt{I}, \qquad A_\phi = \frac{1}{3}\left(2\pi N_A \rho_w\right)^{1/2}\left(\frac{e_0^2}{4\pi\varepsilon\, k_B T}\right)^{3/2}`},{step:"A single ion's coefficient cannot be measured, because a solution is electrically neutral. The measured quantity is the mean over the ions of one salt; {@electroneutrality|electroneutrality} turns the sum of squared charges into the product of the two charges:",eq:String.raw`\ln\gamma_\pm = \frac{\nu_+\ln\gamma_+ + \nu_-\ln\gamma_-}{\nu}, \qquad \nu_+ z_+ = \nu_- \lvert z_- \rvert`},{step:"The osmotic coefficient follows from the {@gibbs-duhem|Gibbs-Duhem} equation of a single salt. With ln gamma_pm proportional to the square root of m, the integral evaluates to a third of the coefficient of that square root:",eq:String.raw`\phi - 1 = \frac{1}{m}\int_0^m m'\,\mathrm{d}\ln\gamma_\pm(m') = -A_\phi\,\lvert z_+ z_-\rvert\sqrt{I}`}],formula:String.raw`\ln\gamma_\pm = -3A_\phi\,\lvert z_+ z_-\rvert\sqrt{I}, \qquad \phi = 1 - A_\phi\,\lvert z_+ z_-\rvert\sqrt{I}`,where:[{sym:"I",means:"ionic strength",unit:"mol/kg"},{sym:"m_i",means:"molality of ion i: moles per kilogram of water",unit:"mol/kg"},{sym:"z_i",means:"charge number of ion i (+1 for Na+, -2 for SO4 2-)"},{sym:"i",means:"which ion"},{sym:"\\psi_i",means:"mean electric potential at distance r from the central ion i",unit:"V"},{sym:"r",means:"distance from the center of the central ion",unit:"m"},{sym:"e_0",means:"elementary charge, 1.602177e-19 C",unit:"C"},{sym:"\\varepsilon",means:"permittivity of water, relative permittivity times the vacuum permittivity",unit:"F/m"},{sym:"\\kappa",means:"inverse Debye length: the reciprocal of the thickness of the ionic atmosphere",unit:"1/m"},{sym:"\\pi",means:"ratio of the circumference of a circle to its diameter"},{sym:"N_A",means:"Avogadro constant, 6.022141e23",unit:"1/mol"},{sym:"\\rho_w",means:"density of the solvent, water",unit:"kg/m3"},{sym:"k_B",means:"Boltzmann constant, 1.380649e-23",unit:"J/K"},{sym:"T",means:"temperature, 298.15 K in this chapter",unit:"K"},{sym:"\\gamma_i",means:"activity coefficient of ion i on the molality scale: activity divided by molality"},{sym:"A_\\phi",means:"Debye-Hückel osmotic slope of water, 0.3915 (kg/mol)^1/2 at 25 °C in the engine; 3 A_phi / ln 10 = 0.510 is the log10 slope",unit:"kg0.5/mol0.5"},{sym:"\\gamma_\\pm",means:"{@mean-ionic-activity-coefficient|mean ionic activity coefficient} of the salt: the quantity measured tables report"},{sym:"\\nu_+",means:"cations one formula unit of the salt releases (2 for Na2SO4)"},{sym:"\\nu_-",means:"anions one formula unit releases (2 for CaCl2)"},{sym:"\\gamma_+",means:"activity coefficient of the cation"},{sym:"\\gamma_-",means:"activity coefficient of the anion"},{sym:"\\nu",means:"ions per formula unit, nu+ + nu-"},{sym:"z_+",means:"charge number of the cation"},{sym:"z_-",means:"charge number of the anion"},{sym:"\\phi",means:"molal osmotic coefficient: how far the water's activity is from the value the number of ions alone would give (1 for an ideal solution)"},{sym:"m",means:"molality of the salt",unit:"mol/kg"},{sym:"m'",means:"integration variable running over molalities from zero to m",unit:"mol/kg"}],note:"In the engine: A_phi is aPhiRef25 in src/thermo/electrolyte/PitzerForm.H, scaled with temperature by SolventProperties::debyeHuckelFactor. The limit is exact as the solution becomes infinitely dilute; the measured tables of this chapter begin at 0.1 mol/kg, where the line, which keeps falling as the square root of I, is already far from the data, because the measured coefficient turns and for most salts rises again. What each model adds bends the line back."},{n:2,title:"Davies equation",body:"Davies adds to the limit a closest-approach factor in the denominator and a linear term in the ionic strength with the same coefficient 0.3 for every salt. The equation holds charges and ionic strength only: every ion of one charge has the same coefficient, whichever ion it is, and there is nothing to fit. The form is the one printed as eq 17 by Plummer and Busenberg (1982), who attribute it to Davies (1962); the engine uses 0.3. The engine declares its band as I of about 0.5 mol/kg, with Davies (1962) as the source. Davies gives no expression for the water: the {@speciation|speciation} solver takes the water activity at \\(\\phi = 1\\) on the species it carries, so an osmotic coefficient computed from it describes ion pairing, not the water.",formula:String.raw`\ln\gamma_i = -\ln(10)\,A\,z_i^2\left(\frac{\sqrt{I}}{1+\sqrt{I}} - 0.3\,I\right), \qquad \log_{10}\gamma_\pm = -A\,\lvert z_+ z_-\rvert\left(\frac{\sqrt{I}}{1+\sqrt{I}} - 0.3\,I\right)`,where:[{sym:"A",means:"Davies' slope on the log10 scale, 0.51 at 25 °C in the engine, 3 A_phi / ln 10 rounded",unit:"kg0.5/mol0.5"}],note:"In the engine: the Davies kernel of src/thermo/electrolyte/AqueousActivity.cpp (A = 0.51 times debyeHuckelFactor(T)), reached through the speciation solver (activityModel davies) in src/thermo/electrolyte/SpeciationSolver.cpp. The catalogue's ion pairs enter only through that solver's equilibria."},{n:3,title:"Pitzer equations",defines:[{id:"pitzer-equations",name:"Pitzer equations",terms:["Pitzer"]}],body:"Pitzer writes the excess Gibbs energy as the Debye-Hückel term in an extended form plus a virial expansion in the molality. For one salt the activity coefficient contains the extended limit \\(f^\\gamma\\), a second virial coefficient \\(B^\\gamma\\) that depends on the ionic strength through \\(\\beta^{(0)}\\) and \\(\\beta^{(1)}\\), and a third virial coefficient from \\(C^\\phi\\). For 2-2 salts the equation has a further term in \\(\\beta^{(2)}\\) (Pitzer and Kim 1974); the catalogue's CaCl\\(_2\\) and MgSO\\(_4\\) records carry one. The form is that of Pitzer and Mayorga (1973), eqs 3 and 6-11. The parameters are three numbers per salt, four where a record carries \\(\\beta^{(2)}\\), read from the record of the catalogue at 25 °C.",derivation:[{step:"The mean activity coefficient of a single salt in the extended form:",eq:String.raw`\ln\gamma_\pm = \lvert z_+ z_-\rvert f^\gamma + m\,\frac{2\nu_+\nu_-}{\nu}\,B^\gamma + m^2\,\frac{2(\nu_+\nu_-)^{3/2}}{\nu}\,C^\gamma`},{step:"with the extended limit, the second virial coefficient and the third virial coefficient:",eq:String.raw`\begin{aligned}
f^\gamma &= -A_\phi\left[\frac{\sqrt{I}}{1+b\sqrt{I}} + \frac{2}{b}\ln\left(1+b\sqrt{I}\right)\right] \\
B^\gamma &= 2\beta^{(0)} + \frac{2\beta^{(1)}}{\alpha_1^2 I}\left[1-\left(1+\alpha_1\sqrt{I}-\frac{\alpha_1^2 I}{2}\right)e^{-\alpha_1\sqrt{I}}\right] \\
&\quad + \frac{2\beta^{(2)}}{\alpha_2^2 I}\left[1-\left(1+\alpha_2\sqrt{I}-\frac{\alpha_2^2 I}{2}\right)e^{-\alpha_2\sqrt{I}}\right] \\
C^\gamma &= \tfrac{3}{2}C^\phi
\end{aligned}`}],where:[{sym:"f^\\gamma",means:"Pitzer's extended Debye-Hückel term"},{sym:"b",means:"Pitzer's closest-approach constant, 1.2 for every salt",unit:"kg0.5/mol0.5"},{sym:"B^\\gamma",means:"second virial coefficient of the salt as it enters the activity coefficient",unit:"kg/mol"},{sym:"C^\\gamma",means:"third virial coefficient of the salt as it enters the activity coefficient",unit:"kg2/mol2"},{sym:"\\beta^{(0)}",means:"first Pitzer parameter of the salt, from its catalogue record",unit:"kg/mol"},{sym:"\\beta^{(1)}",means:"second Pitzer parameter of the salt, from its catalogue record",unit:"kg/mol"},{sym:"C^\\phi",means:"third Pitzer parameter of the salt, from its catalogue record",unit:"kg2/mol2"},{sym:"\\beta^{(2)}",means:"optional fourth parameter, zero unless the record carries one",unit:"kg/mol"},{sym:"\\alpha_1",means:"ionic-strength scale of beta(1): 2.0 for salts with a univalent ion (Pitzer and Mayorga 1973, p. 2301), 1.4 for 2-2 salts (Pitzer and Kim 1974, p. 5702)",unit:"kg0.5/mol0.5"},{sym:"\\alpha_2",means:"ionic-strength scale of beta(2), 12.0 (Pitzer and Kim 1974, p. 5702)",unit:"kg0.5/mol0.5"},{sym:"e",means:"base of the natural logarithm"}],note:`In the engine: lnGammaPM of src/thermo/electrolyte/PitzerSingleSalt.H, built from fGamma and bGammaSingleSalt of src/thermo/electrolyte/PitzerForm.H; the parameters are read from data/standards/parameters/Pitzer/pairs/<cation>-<anion>.dat. Of the catalogue's ${l.total} Pitzer pair records, ${l.withT} carry a temperature dependence; the other ${l.total-l.withT} hold parameters at 25 °C only (the chapter "Temperature" of this section).`},{n:4,title:"eNRTL",body:"eNRTL treats the water and the ion pair as species with interaction energies between them: a Pitzer-Debye-Hückel long-range term plus an {@nrtl|NRTL} local-composition term for each ion, averaged like the limiting law, on the mole-fraction scale. The local term holds two interaction parameters between water and the salt, \\(\\tau_{m,ca}\\) and \\(\\tau_{ca,m}\\), at a non-randomness of 0.2, and the last factor converts to the molality scale. Another solvent is another set of pairs, not another model.",formula:String.raw`\ln\gamma_\pm^{x} = \frac{\nu_+\left(\ln\gamma_+^{\mathrm{PDH}}+\ln\gamma_+^{\mathrm{lc}}\right) + \nu_-\left(\ln\gamma_-^{\mathrm{PDH}}+\ln\gamma_-^{\mathrm{lc}}\right)}{\nu}, \qquad \gamma_\pm = \frac{\gamma_\pm^{x}}{1+\nu\, m\, M_w}`,where:[{sym:"\\gamma_\\pm^{x}",means:"eNRTL's mean coefficient on the mole-fraction scale, before conversion"},{sym:"\\gamma_+^{\\mathrm{PDH}}",means:"the cation's long-range (Pitzer-Debye-Hückel) factor"},{sym:"\\gamma_-^{\\mathrm{PDH}}",means:"the anion's long-range factor"},{sym:"\\gamma_+^{\\mathrm{lc}}",means:"the cation's local-composition (NRTL) factor, from the two water-salt parameters"},{sym:"\\gamma_-^{\\mathrm{lc}}",means:"the anion's local-composition factor"},{sym:"M_w",means:"molar mass of water, 0.018015 kg/mol",unit:"kg/mol"}],note:"In the engine: src/thermo/electrolyte/ENRTLSingleSalt.H (the average of the ion terms and the molality conversion). The two energies scale as tau(T) = tau(25 °C) x 298.15/T, the engine's own simplification; Chen and Evans (1986, eq 45) give tau = a + b(1/T - 1/298.15) + c(...) with fitted b and c. Records fitted in temperature are to replace that scaling; those of today hold at 298.15 K. The records are data/standards/parameters/eNRTL/<cation>-<anion>.dat."},{n:5,title:"Comparison with measured tables",defines:[{id:"osmotic-coefficient",name:"Osmotic coefficient",terms:["osmotic coefficient","osmotic coefficients"]}],body:"The critically evaluated tables of Hamer and Wu (1972), Goldberg and Nuttall (1978) and Goldberg (1981) give \\(\\gamma_\\pm\\) and \\(\\phi\\) of each salt from 0.1 mol/kg. The deviation of a model is taken at each measured molality, every model having been evaluated at exactly those molalities. The osmotic coefficient is the water's side of the same solution, tied to \\(\\gamma_\\pm\\) by the Gibbs-Duhem equation, and gives the water activity. Agreement within a small error carries information only when the model was not fitted to that table: an error on the fitted points shows that the fit worked, and the record of each model states which comparisons are in-sample.",formula:String.raw`\delta = 100\,\frac{\gamma_\pm^{\mathrm{model}} - \gamma_\pm^{\mathrm{meas}}}{\gamma_\pm^{\mathrm{meas}}}, \qquad \ln a_w = -\nu\, m\, M_w\, \phi`,where:[{sym:"\\delta",means:"deviation of a model from a measured value, in per cent of the measured value"},{sym:"\\gamma_\\pm^{\\mathrm{model}}",means:"mean ionic activity coefficient the engine computed with one model"},{sym:"\\gamma_\\pm^{\\mathrm{meas}}",means:"evaluated (measured) value of the table at the same molality"},{sym:"a_w",means:"activity of the water"}],note:"In the engine: Pitzer and eNRTL are run through the package a process unit declares (formulation electrolyteGammaPhi, the property operation electrolyteActivity of src/propertyOps/); the water activity of Pitzer is osmoticCoefficient(m, T) nu m Mw/1000 in src/thermo/electrolyte/PitzerSingleSalt.H. The catalogue's eNRTL records of KCl, CaCl2 and Na2SO4 were regressed to these tables by src/propertyOps/ElectrolyteFit.H with every fourth row held out."},{n:6,title:"Osmotic pressure",body:"A reverse-osmosis membrane passes water and holds the salt back. Water flows to the salty side until the pressure there has risen by the osmotic pressure, which is therefore the least pressure a pump must add to push water the other way. It depends on the activity of the water and so on the model. An ideal solution (\\(\\phi = 1\\)) gives van 't Hoff's law in its molality form, with the molar volume of pure water in place of the solution's molarity. A measured \\(\\phi\\) below 1 lowers the pressure; where \\(\\phi\\) passes 1, as for NaCl between 2 and 2.5 mol/kg in the table, the pressure exceeds the ideal one.",derivation:[{step:"At equilibrium across the membrane the {@chemical-potential|chemical potential} of water is equal on both sides: pure water at P on one, the solution at P + Pi on the other.",eq:String.raw`\mu_w^{\circ}(T,P) = \mu_w^{\circ}(T,P+\Pi) + RT\ln a_w`},{step:"With the molar volume of water constant over the pressure step, the pure-water potential at the raised pressure exceeds that at P by V_w Pi, and the equation solves for the pressure:",eq:String.raw`\mu_w^{\circ}(T,P+\Pi) = \mu_w^{\circ}(T,P) + \bar V_w \Pi \quad\Rightarrow\quad \Pi = -\frac{RT}{\bar V_w}\ln a_w = \frac{RT}{\bar V_w}\,\nu\, m\, M_w\, \phi`}],formula:String.raw`\Pi = -\frac{RT}{\bar V_w}\ln a_w`,where:[{sym:"\\mu_w^{\\circ}",means:"chemical potential of pure water",unit:"J/mol"},{sym:"P",means:"pressure on the pure-water side",unit:"Pa"},{sym:"\\bar V_w",means:"molar volume of water; the engine's 1.807e-5 m3/mol at 25 °C",unit:"m3/mol"},{sym:"\\Pi",means:"osmotic pressure",unit:"Pa (shown in bar)"},{sym:"R",means:"gas constant, 8.314462618",unit:"J/(mol K)"}],note:"In the engine: the water activity of each model comes from the run; the line from a_w to Pi is this chapter's arithmetic. The molar volume of water is vWater in src/thermo/electrolyte/SolventProperties.H."},{n:7,title:"Choice of a model by what the solution is for",body:`For a salt with a table the table decides. For any other solution the use of the solution decides.

One threshold belongs to this chapter. In a water near 25 °C the charge of the ions explains almost everything while the ionic strength stays below about 0.1 mol/kg, and Davies serves. Above it the short-range terms count, and the model is Pitzer with mixing terms (pitzerHMW). The threshold is the deviation of Davies on the measured tables, shown beside the selection.

The selection asks a few questions in a fixed order and gives the declaration that a case writes. The reasons behind the questions are the subject of the last chapter of this section.`,note:'In the engine: the declarations are activityModel pitzerHMW, davies or edwardsPitzer on a speciated solution, and Pitzer, eNRTL, OlssonNaOH or extended {@uniquac|UNIQUAC} with its set in the aqueous block of a package. The salt mixture is treated in the chapter "Salt mixtures", the acid gases in the sour-water chapter, a refit in the operation electrolyteFit.',leadsTo:{tool:"two-electrolyte-rulers",toolLabel:"Choosing an electrolyte model: the two rulers",stepTitle:"How is the choice made?",body:"That section draws the same questions as a path and says what stands behind each answer."}},{n:8,title:"Pair records",body:"Pitzer and eNRTL are as wide as their records: one file per cation-anion pair. When a package of one salt asks for a pair that no record holds, the engine stops and names the files it searched; it substitutes no neighbor and falls back to no other model. MgSO\\(_4\\) shows both answers. Under Pitzer the engine finds the record and returns a coefficient. Under eNRTL it stops, and its own line names the pair and the file it searched for. The line is the state of the catalogue on the day of the run: a record added there, or in the case, turns it into an answer. The record files are data/standards/parameters/eNRTL/<cation>-<anion>.dat for eNRTL and data/standards/parameters/Pitzer/pairs/<cation>-<anion>.dat for Pitzer; for eNRTL a case may carry its own pair in constant/electrolyte/enrtl.dat, the first place the engine searches."}],na=[{id:"25C",title:"Temperature",body:'The tables, the runs and the comparison on this page are at 298.15 K, and nothing here says how a model behaves away from it. Where a temperature dependence comes from, which records carry one, and what happens outside it, is the question of the chapter "Temperature" of this section, with the counts of the catalogue and a model held to measured KCl at 40, 60 and 80 °C.'},{id:"in-sample",title:"In-sample comparisons",body:"The catalogue's eNRTL records for KCl, CaCl2 and Na2SO4 were regressed to the tables drawn here, so their small errors show that the fit worked. For CaCl2 and Na2SO4 the regression held every fourth row out; those rows are interleaved points of the same source and cannot contradict it. The Pitzer records and the NaCl eNRTL record are not regressed here to a table, but their sources fitted them to measurements of the same salts at 25 °C (each Pitzer record names its source line, Appelo 2015, Appl. Geochem. 55; Chen et al. 1982, Table 1, for the eNRTL record of NaCl), so at 25 °C their small errors also show the quality of a fit and not a prediction. The comparison table states each case."},{id:"dilute",title:"Measured range",body:"The measured tables begin at 0.1 mol/kg. Below that molality the curves are the model's alone, and the limiting law is compared with the tables from 0.1 mol/kg upward."},{id:"one-salt",title:"Single salt in water",body:"The comparison is single-salt. Mixtures of salts (pitzerHMW), a second solvent (eNRTL, mixed-solvent form), concentrated mixtures with a formulation of their own and dissolved acid gases (edwardsPitzer) appear in the selection as stated criteria, not as curves checked against measurement in this chapter."},{id:"davies-range",title:"Davies range and water activity",body:"The runs of Davies extend to I = 2 mol/kg, four times the band the engine declares (about 0.5 mol/kg, Davies 1962), far enough to show the equation leave the data. The water activity of Davies is the ideal one on the species carried, so its osmotic coefficient describes ion pairing and not the water."},{id:"osmotic",title:"Osmotic pressure",body:"The pressure computed is the thermodynamic minimum. It takes the molar volume of pure water for the {@partial-molar-property|partial molar volume} of water in the solution, ignores the compressibility of water, and omits the concentration at the membrane wall, which in a module exceeds the bulk value."},{id:"sources",title:"Sources of the relations",body:"The limiting law and the osmotic pressure are derived in the chapter. The Pitzer and eNRTL relations are stated as the engine evaluates them, with the printed forms they follow named in each section."}],aa=[{id:"ion-not-ideal",steps:[1],q:"Why does the activity coefficient of an ion differ from one in a dilute solution?",options:["Ions are ideal when dilute and the difference is experimental error","The Coulomb field is long-ranged: the ionic atmosphere lowers the energy of the ion at dilutions where a neutral solute is already ideal","The solvent is not water","The temperature is too low"],correct:1,feedback:"The Debye-Hückel limit is the first term of every model in this chapter; it is exact only at infinite dilution (section Debye-Hückel limiting law)."},{id:"dh-limit-value",steps:[1],q:"The limiting law with A_phi = 0.3915 is applied to NaCl at 0.01 mol/kg. What is the mean activity coefficient?",options:["0.942","0.772","0.889","0.998"],correct:2,feedback:"I = 0.01 mol/kg and |z+ z-| = 1, so ln gamma = -3 x 0.3915 x sqrt(0.01) = -0.11745 and gamma = exp(-0.11745) = 0.889."},{id:"what-each-adds",steps:[2,3,4],q:"What separates Davies from Pitzer and eNRTL?",options:["Davies has the most fitted parameters","Davies adds a charge-only correction with nothing to fit; Pitzer and eNRTL add terms fitted to the salt","Pitzer needs no data","eNRTL applies to water only"],correct:1,feedback:"Davies works for any ion and is right while the charge dominates; the other two are right further, for the salts the catalogue holds a record of (sections Davies equation, Pitzer equations and eNRTL)."},{id:"davies-cacl2",steps:[2],q:"Davies' equation with A = 0.51 is applied to CaCl2 at 0.05 mol/kg. What is the mean activity coefficient?",options:["0.577","0.793","0.409","0.866"],correct:0,feedback:"I = 0.5 x (0.05 x 4 + 0.10 x 1) = 0.15 mol/kg, sqrt(I) = 0.3873; sqrt(I)/(1 + sqrt(I)) - 0.3 I = 0.2792 - 0.045 = 0.2342; log10 gamma = -0.51 x 2 x 0.2342 = -0.2389 and gamma = 0.577."},{id:"fitted-or-not",steps:[5],q:"A model agrees with a measured table within a small error. What decides whether the agreement shows predictive power?",options:["The color of the curve","Whether the salt is a chloride","Whether the model was fitted to that very table","Nothing: a small error is proof"],correct:2,feedback:"Agreement with the fitting data shows that the fit worked, not that the model predicts (section Comparison with measured tables)."},{id:"osmotic",steps:[6],q:"Why does the choice of activity model change the pressure a reverse-osmosis pump must supply?",options:["The pump efficiency depends on the model","The membrane changes with the model","The osmotic pressure depends on the water activity, which differs between models","It does not: osmotic pressure is a constant"],correct:2,feedback:"Water flows to the salty side until the pressure there has risen by the osmotic pressure, which is set by the water activity, so the deviation of a model is a design number (section Osmotic pressure)."},{id:"osmotic-nacl",steps:[6],q:"NaCl at 0.5 mol/kg has a molal osmotic coefficient of 0.92 at 298.15 K. With the molar volume of water 1.807e-5 m3/mol and M_w = 0.018015 kg/mol, what osmotic pressure follows?",options:["11.4 bar","45.5 bar","24.7 bar","22.7 bar"],correct:3,feedback:"ln a_w = -nu m M_w phi = -2 x 0.5 x 0.018015 x 0.92 = -0.016574; Pi = (8.314462618 x 298.15 / 1.807e-5) x 0.016574 = 2.274e6 Pa = 22.7 bar. The ideal solution (phi = 1) gives 24.7 bar."},{id:"no-pair",steps:[8],q:"A case asks for a salt pair for which no Pitzer or eNRTL record exists. What does the engine do?",options:["Substitutes a neighboring salt","Falls back to Davies silently","Sets the activity coefficient to one","Stops and names the files it searched"],correct:3,feedback:"The engine neither substitutes nor falls back; it stops by name, so an absent record is visible (section Pair records)."}],za=Object.freeze(Object.defineProperty({__proto__:null,EM_CITATIONS:Qn,EM_LIMITS:na,EM_OPENING:ea,EM_QUIZ:aa,EM_STEPS:ta},Symbol.toStringTag,{value:"Module"}));export{na as E,Ca as G,pa as K,ua as W,L as _,ea as a,aa as b,ta as c,b as d,Xn as e,Jn as f,$n as g,Y as h,X as i,He as j,za as k,ga as l,Fn as m,_a as n,Pa as o,ha as p,Zn as q,da as r,u as s,va as t,Ln as u,ca as v,ma as w,fa as x,ya as y,ba as z};
