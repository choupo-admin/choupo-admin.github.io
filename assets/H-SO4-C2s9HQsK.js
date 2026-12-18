const e=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,n=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,t=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`,i=`/*--------------------------------*- Choupo -*--------------------------------*\\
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
`;export{e as _,n as a,t as b,i as c};
