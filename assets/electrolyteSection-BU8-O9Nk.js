const n=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,i=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,a=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,o="electrolyteSection",r=298.15,s=6,p=["recordType    thermophysicalPropertySystem;","schemaVersion 1;","","components    ( water );","","equilibrium","{","    formulation gammaPhi;","    liquid { activityModel ideal; standardState pureLiquid; }","    vapour { fugacityModel idealGas; }","}",""].join(`
`),l=(e,t)=>100*(e/t-1);export{o as E,a as _,s as a,p as b,r as c,n as d,i as e,l as f};
