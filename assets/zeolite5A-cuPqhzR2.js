const e=`/*--------------------------------*- Choupo -----------------------*\\
  FILM KINETICS: CO2 + 2 MEA -> MEACOO- + MEAH+, the termolecular law of Aboudheir et al. 2003

  WHAT THIS RECORD IS.  The forward rate of CO2(aq) with monoethanolamine (MEA, RNH2) in
  loaded, concentrated aqueous MEA, for a column's \`kinetics { record Aboudheir2003-CO2-MEA; }\`
  under \`interface reactiveFilm;\` on the Austgen 1989 set
  (src/unitOperations/separation/packed/ReactiveFilmInterface.cpp; Theory Guide
  sec:reactiveFilmColumn).  The film's rate is
      r = (k_RNH2 c_MEA + k_H2O c_H2O) c_MEA c_CO2 (1 - Q_a/K)
  with the forward leg AS PUBLISHED, on CONCENTRATIONS (mol/dm3 in the paper), and the reverse
  leg the activity factor (1 - Q_a/K) whose K is the SET's own (K_f(MEACOO) K_f(MEAH)/K_f(CO2)
  from the Austgen 1989 records), NOT the paper's eq (44), whose K_RNH2 belongs to the authors'
  own equilibrium model (Barth et al. 1986, not in hand).

  SOURCE, read on the page images 2026-12-15: A. Aboudheir, P. Tontiwachwuthikul, A. Chakma and
  R. Idem, Kinetics of the reactive absorption of carbon dioxide in high CO2-loaded,
  concentrated aqueous monoethanolamine solutions, Chem. Eng. Sci. 58 (2003) 5195-5210:
    eq (41), p. 5204   k_app = k_RNH2 [RNH2]^2 + k_H2O [H2O][RNH2]          (r = k_app [CO2])
    eq (42), p. 5204   k_RNH2 = 4.61e9 exp(-4412/T)    dm6/(mol2 s), T in K
    eq (43), p. 5205   k_H2O  = 4.55e6 exp(-3287/T)    dm6/(mol2 s)
  Experiments (abstract, p. 5195): laminar jet, 293-333 K, 3-9 M MEA, loading about 0.1 to
  0.49 mol CO2/mol MEA.  The CO2 + OH- and CO2 + H2O paths are separate rates in the paper
  (p. 5199, Pinsent et al. 1956), NOT in k_app: this record carries the amine path only.

  CHECK ROWS.  \`identity\`: Table 5 (p. 5205) prints eqs (42)-(43) EVALUATED at 298 K by the
  authors (1713.2 and 73.7): the engine reproduces them to the transcription tolerance (half a
  unit of the last printed digit).  \`fitted\`: Table 4 (p. 5205), the per-temperature constants
  the authors fitted to their jet data before regressing eqs (42)-(43) on them; the engine prints
  eq (42)/(43) against them (k_RNH2 -6.8 to +8.2 %, k_H2O -18.6 to +41.8 %): the scatter of the
  regression, not a test of the physics.  \`uncertainty\`: Table 4's AAD of k_app at each
  temperature, 9.4-22.3 %, the record's stated uncertainty of the rate.

  WINDOW.  The data stop at 333 K.  A cell outside 293-333 K (a regenerator at about 393 K) is an
  EXTRAPOLATION of eqs (42)-(43): the unit announces it per cell, never refuses or clips.
\\*-----------------------------------------------------------------*/

name              Aboudheir2003-CO2-MEA;
kind              filmKinetics;
model             termolecularAmine;
reaction          "CO2aq + 2 MEA -> MEACOO- + MEAH+";

kAmine            { A 4.61e9; E 4412; }   // eq (42): k = A exp(-E/T), dm6/(mol2 s), E in K
kWater            { A 4.55e6; E 3287; }   // eq (43): k = A exp(-E/T), dm6/(mol2 s), E in K
kUnit             "dm6/(mol2 s)";

validity          { T (293 333); note "laminar jet, 3-9 M MEA, loading about 0.1-0.49 (abstract, p. 5195)"; }

checks
{
    identity        // Table 5, p. 5205: eqs (42)-(43) at 298 K as the authors printed them
    (
        { T 298; kAmine 1713.2; kWater 73.7; }
    );
    fitted          // Table 4, p. 5205: the per-T fitted constants (dm6/(mol2 s))
    (
        { T 293; kAmine 1372.0; kWater  56.3; }
        { T 303; kAmine 2021.7; kWater 108.7; }
        { T 313; kAmine 3541.8; kWater 129.7; }
        { T 323; kAmine 5784.2; kWater 122.1; }
        { T 333; kAmine 7766.9; kWater 287.1; }
    );
}

uncertainty       // Table 4, p. 5205: AAD % of k_app between the jet data and the fitted law
{
    T            (293 303 313 323 333);
    AADpercent   (16.8 9.4 12.6 22.3 15.5);
}

provenance
{
    source  "A. Aboudheir, P. Tontiwachwuthikul, A. Chakma, R. Idem, Chem. Eng. Sci. 58 (2003) 5195-5210, eq (41)-(43) p. 5204-5205, Tables 4 and 5 p. 5205";
    kAmine  { origin literature; method "eq (42), p. 5204, read on the page image"; }
    kWater  { origin literature; method "eq (43), p. 5205, read on the page image"; }
    checks  { origin literature; method "Tables 4 and 5, p. 5205, read on the page image 2026-12-15"; }
    uncertainty { origin literature; method "Table 4, row AAD% in k_app, p. 5205"; }
}
`,n=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane FUNCTIONAL CLASS: BWRO_HIGH_FLUX
  (a brackish-water reverse-osmosis membrane with a relatively high water permeability)

  WHAT THIS RECORD IS.  A membrane a student chooses by WHAT IT DOES,
  before -- or instead of -- choosing a product.  It is NOT a product: it
  names no manufacturer and no model number, and every number in it is an
  ILLUSTRATIVE teaching assumption, not a measurement
  (\`reviewStatus illustrative;\`, announced on every run that reads it).
  A case names it where it would name an element: \`module BWRO_HIGH_FLUX;\` with
  \`transport constantRejection;\` and \`rejection { NaCl fromRatedTest; }\`.

  WHAT IT DECLARES, and how each value was chosen (DEV.md 4c C189):
    * the OBSERVED rejection, feed to permeate, at its own reference test --
      ONE value, taken at the MIDDLE of the screening window the external
      specification gives for the class (\`bands {}\` below; a lower-bounded
      window "> x %" is read as [x, 100 %]).  The middle is a choice,
      recorded as one: the value a teaching profile can defend without
      claiming to be either end.
          NaCl   window > 95 %     -> 97.5 %
    * a water permeance A_w, a round teaching value (5 L m-2 h-1
      bar-1), chosen by the curator so that the class element delivers about
      its reference permeate at the reference test.  No source states it.
    * the element it is deployed in, BY REFERENCE: \`element Generic-4040;\`
      (data/standards/assets/Generic-4040.dat) -- its area, leaves, leaf
      length and feed spacer are adopted, never restated, and their own
      estimates are announced as that record's.
  The INTRINSIC rejection \`constantRejection\` needs is DERIVED from the
  observed one by inverting the reference test with the module's own film
  (src/unitOperations/membrane/RatedTestInversion), never typed here.

  THE REFERENCE TEST is the conventional brackish-water RO standard test (2,000 ppm NaCl, 15.5 bar gauge, 25 C, 15 % recovery) on the class element.  Its permeate
  flow is the class's own nominal figure, chosen with A_w; the run prints
  the engine's permeate at the test beside it.

  NOTHING PER ION, NO PORE.  A class states salt rejections; splitting a
  salt's rejection between its ions is a transport model (SDEM, DSPM-DE),
  not a datum, so only \`transport constantRejection;\` can run a class.
\\*---------------------------------------------------------------------------*/

name           BWRO_HIGH_FLUX;
kind           membraneClass;
membraneType   RO;
reviewStatus   illustrative;
description    "a brackish-water reverse-osmosis membrane with a relatively high water permeability";
application    "brackish-water desalination where energy (pressure) matters more than the last fraction of a per cent of salt";
element        Generic-4040;

A_w            1.39e-06 m/s/bar;    // 5 L m-2 h-1 bar-1, illustrative

ratedTests
(
    {
        id                 naclRef;
        solute             NaCl;
        feedMassFraction   0.002;
        P                  15.5 bar;
        pressureBasis      feedGauge;
        T                  298.15 K;
        recovery           0.15;
        permeateFlow       12.5 m3/d;
        permeateFlowBasis  sameTest;
        rejection          0.975;
        rejectionValueType typical;
        source             "illustrative class reference test (Choupo, DEV.md 4c C189); not a measurement";
    }
);

bands
{
    NaCl   { min 0.95; max 1; }
    source "external specification relayed by Vitor Geraldes 2026-10-31 (DEV.md 4c C189), section 3, example screening windows -- NOT universal guarantees";
}

provenance
{
    source  "Choupo functional class, DEV.md 4c C189 slice 3 (2026-10-31): an illustrative teaching profile; the rejection window from the external specification's section 3, the value at its middle, A_w a curator's round teaching value";
    A_w
    {
        origin  assumed;
        method  "a round teaching value consistent with the class's reference permeate";
    }
}
`,a=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane FUNCTIONAL CLASS: BWRO_HIGH_REJECTION
  (a brackish-water reverse-osmosis membrane for a high-purity permeate)

  WHAT THIS RECORD IS.  A membrane a student chooses by WHAT IT DOES,
  before -- or instead of -- choosing a product.  It is NOT a product: it
  names no manufacturer and no model number, and every number in it is an
  ILLUSTRATIVE teaching assumption, not a measurement
  (\`reviewStatus illustrative;\`, announced on every run that reads it).
  A case names it where it would name an element: \`module BWRO_HIGH_REJECTION;\` with
  \`transport constantRejection;\` and \`rejection { NaCl fromRatedTest; }\`.

  WHAT IT DECLARES, and how each value was chosen (DEV.md 4c C189):
    * the OBSERVED rejection, feed to permeate, at its own reference test --
      ONE value, taken at the MIDDLE of the screening window the external
      specification gives for the class (\`bands {}\` below; a lower-bounded
      window "> x %" is read as [x, 100 %]).  The middle is a choice,
      recorded as one: the value a teaching profile can defend without
      claiming to be either end.
          NaCl   window > 99 %     -> 99.5 %
    * a water permeance A_w, a round teaching value (3 L m-2 h-1
      bar-1), chosen by the curator so that the class element delivers about
      its reference permeate at the reference test.  No source states it.
    * the element it is deployed in, BY REFERENCE: \`element Generic-4040;\`
      (data/standards/assets/Generic-4040.dat) -- its area, leaves, leaf
      length and feed spacer are adopted, never restated, and their own
      estimates are announced as that record's.
  The INTRINSIC rejection \`constantRejection\` needs is DERIVED from the
  observed one by inverting the reference test with the module's own film
  (src/unitOperations/membrane/RatedTestInversion), never typed here.

  THE REFERENCE TEST is the conventional brackish-water RO standard test (2,000 ppm NaCl, 15.5 bar gauge, 25 C, 15 % recovery) on the class element.  Its permeate
  flow is the class's own nominal figure, chosen with A_w; the run prints
  the engine's permeate at the test beside it.

  NOTHING PER ION, NO PORE.  A class states salt rejections; splitting a
  salt's rejection between its ions is a transport model (SDEM, DSPM-DE),
  not a datum, so only \`transport constantRejection;\` can run a class.
\\*---------------------------------------------------------------------------*/

name           BWRO_HIGH_REJECTION;
kind           membraneClass;
membraneType   RO;
reviewStatus   illustrative;
description    "a brackish-water reverse-osmosis membrane for a high-purity permeate";
application    "brackish-water desalination for a high-purity product (boiler feed, process water)";
element        Generic-4040;

A_w            8.33e-07 m/s/bar;    // 3 L m-2 h-1 bar-1, illustrative

ratedTests
(
    {
        id                 naclRef;
        solute             NaCl;
        feedMassFraction   0.002;
        P                  15.5 bar;
        pressureBasis      feedGauge;
        T                  298.15 K;
        recovery           0.15;
        permeateFlow       7.5 m3/d;
        permeateFlowBasis  sameTest;
        rejection          0.995;
        rejectionValueType typical;
        source             "illustrative class reference test (Choupo, DEV.md 4c C189); not a measurement";
    }
);

bands
{
    NaCl   { min 0.99; max 1; }
    source "external specification relayed by Vitor Geraldes 2026-10-31 (DEV.md 4c C189), section 3, example screening windows -- NOT universal guarantees";
}

provenance
{
    source  "Choupo functional class, DEV.md 4c C189 slice 3 (2026-10-31): an illustrative teaching profile; the rejection window from the external specification's section 3, the value at its middle, A_w a curator's round teaching value";
    A_w
    {
        origin  assumed;
        method  "a round teaching value consistent with the class's reference permeate";
    }
}
`,t=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Berl saddle, ceramic, 13 mm (1/2 in), a RANDOM (dumped) packing

  WHAT THIS RECORD IS.  The nominal geometry and the constants the sources
  PRINT for one random packing, for a column's \`packing { record
  Berl-ceramic-13; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record, sec:packing-anchor).  It is the packing of Onda et al.'s
  Table 1 (1/2-in Berl saddles) and the size class of the 12.7 mm ceramic
  Berl saddles of Tontiwachwuthikul's column.

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image): Billet & Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a,
  p. 501 (PDF p. 4), row "Berl saddle", "Ceramic", size 13:
  a 545.0 m2/m3, void fraction 0.650, C_h 0.833, C_L 1.364, C_V 0.232.
  The same row of Billet & Schultes, Chem. Eng. Technol. 16 (1993) 1-9,
  Table 2a gives a 545.0, eps 0.650, C_L 1.364, C_V 0.232.

  MISSING, ON PURPOSE.  The row has NO C_S, C_Fl and C_P,0 (the loading
  point, the flooding point and the dry pressure drop): the table leaves
  them blank for both Berl saddle rows, and the 1993 paper and Billet's book
  (VCH 1995) print none either.  They are not typed.  \`model BilletSchultes;\`
  and \`model Onda;\` (whose hydraulics are Billet-Schultes') therefore refuse
  this record by naming CS, CFl and CP0; what the record serves is the
  comparison of its printed mass-transfer constants and the Onda block in
  bin/curate/check_packing_anchor.py.

  Onda block: nominalSize 0.0127 m (the 1/2-in of Onda et al. 1968, Table 1,
  p. 57); criticalSurfaceTension 0.061 N/m, ceramic, Bravo & Fair 1982
  (the 1968 paper names sigma_c and does not tabulate it).

  IN-SAMPLE for Billet-Schultes (their own fit, p. 498).
\\*-----------------------------------------------------------------*/

name              Berl-ceramic-13;
kind              packing;
arrangement       random;

specificArea      545.0;          // m2/m3 (Table 2a)
voidFraction      0.650;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        Ch   0.833;     // hydraulic area, holdup (Table 2a)
        CL   1.364;     // liquid film
        CV   0.232;     // gas film
        // CS, CFl, CP0: not printed for this packing (see above)
    }
    Onda
    {
        nominalSize             0.0127;    // m, 1/2 in (Onda et al. 1968, Table 1)
        criticalSurfaceTension  0.061;     // N/m, ceramic: Bravo & Fair 1982
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Berl saddle Ceramic 13 mm";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_h, C_L, C_V of the row; C_S, C_Fl, C_P,0 are blank in the table and absent here"; }
    Onda { origin literature; method "nominal size: Onda, Takeuchi and Okumoto, J. Chem. Eng. Japan 1 (1968) 56, Table 1, p. 57 (1/2-in Berl saddles); critical surface tension of ceramic: Bravo and Fair, Ind. Eng. Chem. Process Des. Dev. 21 (1982) 162, p. 163"; }
}
`,i=`/*--------------------------------*- Choupo -*-----------------------*\\
  Ion-exchange membrane PAIR: Neosepta CMX (cation) + AMX (anion)
  (Tokuyama Soda / ASTOM standard-grade homogeneous IEMs --- the
   textbook representative electrodialysis membrane pair)

  kind IEM  -- this is NOT a solution-diffusion (RO/NF) membrane: it has
  no water permeability A_w and no per-solute B_s.  The standard membrane
  reader (MembraneRegistry / Membrane::readFromDict) SKIPS \`kind IEM\`
  files (they would fail its required-A_w read); the electrodialysisStack
  unit reads this file with its own small reader.  Keeping it here (next
  to SW30HR / NF270) means "membranes live in one place" -- the kind tag,
  not the folder, distinguishes them.

  An electrodialysis CELL PAIR is one CEM (CMX) + one AEM (AMX).  This file
  bundles BOTH because they are deployed as a pair; the stack sums their
  area resistances per cell pair.

  PROPERTIES (per membrane):
    R_area  [Ohm.m2]  area (areal) resistance, measured in 0.5 M NaCl, 25 C
    t_cu    [-]       counter-ion transport number IN THE MEMBRANE
                      (permselectivity; CEM passes cations, AEM passes anions)
    thickness [m]

  Counter-ion = the ion the membrane is MEANT to pass (cation for the CEM,
  anion for the AEM).  Co-ion transport number t_co = 1 - t_cu (the leakage
  that lowers current efficiency); the Cowan-Brown limiting-current form uses
  (t_cu - t_co) = (2 t_cu - 1).

  SOURCES (primary, cited per value):
    * thickness, ion-exchange capacity, transport number t_cu:
        Golubenko et al., "Transport Characteristics of Fujifilm Ion-Exchange
        Membranes as Compared to Homogeneous Membranes AMX and CMX...",
        Int. J. Mol. Sci. 20 (2019) 3712 (PMC6680501), Tables 2 & 5
        (CMX 170-175 um, t* 0.995; AMX 135 um, t* 0.996; 0.5 M NaCl, 25 C).
    * area resistance R_area:
        Strathmann, "Ion-Exchange Membrane Separation Processes", Membrane
        Science and Technology Series 9, Elsevier (2004), Table (Neosepta
        standard-grade), and the Tokuyama/ASTOM Neosepta product nameplate:
        CMX ~ 3.0 Ohm.cm2, AMX ~ 2.4 Ohm.cm2 in 0.5 M NaCl at 25 C.
  Licence: representative literature/nameplate values (not a no-grant table);
  cite the primary per value as above.  See parameters/electrolyte/PROVENANCE.md ethos.
\\*---------------------------------------------------------------------------*/

name           CMX_AMX;
kind           IEM;
manufacturer   "Tokuyama / ASTOM (Neosepta)";

// Cation-exchange membrane (passes cations).
cem
{
    name       CMX;
    R_area     3.0e-4;     // Ohm.m2  (= 3.0 Ohm.cm2, 0.5 M NaCl, 25 C; Strathmann 2004)
    t_cu       0.98;       // apparent counter-ion (cation) transport number (Golubenko 2019)
    thickness  1.70e-4;    // m  (170 um wet; Golubenko 2019 Table 2)
}

// Anion-exchange membrane (passes anions).
aem
{
    name       AMX;
    R_area     2.4e-4;     // Ohm.m2  (= 2.4 Ohm.cm2, 0.5 M NaCl, 25 C; Strathmann 2004)
    t_cu       0.98;       // apparent counter-ion (anion) transport number (Golubenko 2019)
    thickness  1.35e-4;    // m  (135 um wet; Golubenko 2019 Table 5)
}
`,r=`/*--------------------------------*- Choupo -*-----------------------*\\
  ELECTRODIALYSIS STACK: Eurodia Industrie EUR2C-7P18 bench unit

  WHAT THIS RECORD IS.  The piece of hardware an \`electrodialysisStack\`
  is run in: how many cell pairs, how much active area, the channel the
  diluate flows through, the spacer, the hydraulic passes, the
  mass-transfer correlation fitted to THIS stack, and the operating
  limits.  A case names it (\`stack EUR2C-7P18;\` in the unit's operation)
  and stops typing geometry -- and stops typing a CROSSFLOW VELOCITY,
  which is not an operating knob at all but a consequence of the diluate
  flow the unit already receives on its inlet stream.

  VITOR'S RULING ON WHAT \`activeArea\` MEANS (2026-09-16), verbatim:
  *the active area is the CELL-PAIR area; a stack of 50 m2 has 50 m2 of
  anionic membrane AND 50 m2 of cationic membrane.*  So \`activeArea\` is
  the cell-pair active area of the WHOLE stack.  Everything else is
  DERIVED and ANNOUNCED by the engine, never stored here:
      area per cell pair        = activeArea / cellPairs   = 0.020 m2
      area per membrane KIND    = activeArea               = 0.140 m2
      total membrane area       = 2 x activeArea           = 0.280 m2

  VITOR'S RULING ON THE PASSES (2026-09-16): *the pass belongs to the
  EQUIPMENT, not the operation.*  \`hydraulicPasses\` is here; a case that
  also declares it beside \`stack\` is refused by name.

  SOURCE OF THE FACTS (numbers transcribed; no prose):
      V. Geraldes, M.D. Afonso, "Limiting current density in the
      electrodialysis of multi-ionic solutions", J. Membr. Sci. 360
      (2010) 499-508, doi:10.1016/j.memsci.2010.05.054.
    Section 3.1: bench-scale ED unit EUR2C-7P18 (Eurodia Industrie,
      France), a parallel path ED stack; seven anion- and seven
      cation-exchange membranes forming SEVEN CELLS, plus two further
      cation-exchange membranes forming the electrode compartments;
      membranes Neosepta AMX-SB and CMX-SB (Tokuyama Soda); concentrate
      and diluate channels 0.175 m long (L) and 0.114 m wide (W), giving
      an effective mass-transfer area per membrane A of 0.020 m2; the
      channels contain net-like spacers of non-conducting polymeric
      material 7.7e-4 m thick (h).
    Section 3.4 / Fig. 2: the mass-transfer correlation Sh = 0.29
      Re^0.5 Sc^0.33 fitted to the stack's OWN limiting-current data for
      NaCl at Re 50-86, average error 7 %; Sh on the diluate channel
      height and the effective salt diffusivity, Re on the SUPERFICIAL
      velocity and the same height, and the Schmidt exponent 1/3
      POSTULATED rather than fitted.
    Section 3.3: diluate flow rates 145, 175 and 230 L/h, corresponding
      to superficial velocities 0.066, 0.080 and 0.11 m/s.

  WHY \`hydraulicPasses 1\` IS A FACT AND NOT A GUESS.  The paper calls the
  unit a "parallel path" stack, and the arithmetic closes: with all seven
  diluate channels in parallel, 145 L/h over 7 x W x h gives 0.0656 m/s
  and 175 L/h gives 0.0791 m/s, which are the paper's own 0.066 and
  0.080 to both its digits.  (Its third entry, 0.11 m/s for 230 L/h,
  does not close on any pass count -- the same division gives 0.1040 --
  and the Re it lists there, 86, is likewise not proportional to the
  other two.  The engine derives the velocity from the flow; it does not
  reproduce that one printed figure.)

  WHY activeArea IS NOT cellPairs x W x L.  The paper states BOTH the
  channel dimensions (0.114 x 0.175 = 0.019950 m2 of spacer footprint)
  and the effective mass-transfer area per membrane (0.020 m2).  They
  are two different facts about the same cell and they differ by 0.25 %;
  neither is derived from the other here.  The engine prints the
  footprint beside the declared area and ANNOUNCES a disagreement above
  5 %.

  THE MEMBRANE GRADE.  The paper's stack carried Neosepta AMX-SB and
  CMX-SB; \`CMX_AMX\` in this catalogue is the standard grade.  That
  difference does NOT reach the limiting current predicted by
  GeraldesAfonso2010 -- the model computes its own limiting transport
  numbers from the ion diffusivities and takes the co-ion numbers as
  null, so no membrane property enters it.  It DOES reach the ohmic drop
  and the Nernst back-EMF, which read the record's areal resistances and
  t_cu.  Curating the -SB grades is a separate act.
\\*---------------------------------------------------------------------------*/

name            EUR2C-7P18;
kind            edStack;
manufacturer    "Eurodia Industrie";

membranes       CMX_AMX;           // the \`kind IEM\` pair this stack is built with
cellPairs       7;                 // seven cells (paper, section 3.1)
activeArea      0.140 m2;          // CELL-PAIR area of the whole stack = 7 x 0.020 m2

//  The diluate/concentrate channel.  The velocity is DERIVED from the flow.
channelHeight   0.77 mm;           // 7.7e-4 m spacer thickness (paper, section 3.1)
channelWidth    0.114 m;           // W (paper, section 3.1)
channelLength   0.175 m;           // L (paper, section 3.1)
spacerPorosity  0.90;              // ESTIMATE, see provenance
spacerType      mesh;              // net-like spacer (paper, section 3.1).  A DECLARED
                                   // fact, announced; no correlation selects on it today
hydraulicPasses 1;                 // parallel path (see the header's arithmetic)

//  THE SHERWOOD CORRELATION IS EQUIPMENT-AND-SPACER DATA, NOT A UNIVERSAL LAW.
//  It was fitted to THIS stack with THIS spacer, from its own NaCl
//  limiting-current measurements.  Sh = a Re^b Sc^c, with
//      Sh = k_c,eff h / D_eff,  Re = rho u h / mu,  Sc = mu / (rho D_eff)
//  and u the SUPERFICIAL velocity in the empty channel cross-section.
massTransfer
{
    model          powerLaw;       // powerLaw | leveque
    a              0.29;
    b              0.5;
    c              0.33;           // POSTULATED by the paper, not fitted -- see provenance
    velocityBasis  superficial;    // superficial | interstitial
}

//  Checked against the run and ANNOUNCED when exceeded, never refused: a
//  student may drive a stack past its rating on purpose and the run says
//  so.  A limit this record does not declare is ABSENT and is not checked;
//  the Eurodia data sheet is not in hand, so only two are stated and BOTH
//  are marked estimates.
limits
{
    i_max         200;             // A/m2 (raw SI) -- ESTIMATE, see provenance
    T_max         313.15 K;        // ESTIMATE, see provenance
}

provenance
{
    source  "V. Geraldes, M.D. Afonso, Limiting current density in the electrodialysis of multi-ionic solutions, J. Membr. Sci. 360 (2010) 499-508, doi:10.1016/j.memsci.2010.05.054, sections 3.1 and 3.4";
    licence "representative literature values, cited per value (the primary is the paper above); no vendor data sheet is redistributed here";

    spacerPorosity
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the paper states the spacer thickness but no porosity; 0.90 is typical of commercial net-like spacers, to be verified by weighing a spacer coupon: porosity = 1 - m/(rho_polymer * W * L * h)";
    }

    massTransfer
    {
        c
        {
            origin        estimated;
            reviewStatus  unverified;
            notes         "the paper POSTULATES the Schmidt exponent 1/3 (section 3.4) rather than fitting it; a and b ARE fitted to this stack's NaCl data.  To be verified by regressing c from limiting-current data over solutions of materially different effective diffusivity at fixed Re";
        }
    }

    limits
    {
        i_max
        {
            origin        estimated;
            reviewStatus  unverified;
            notes         "the paper states no stack current-density ceiling; 200 A/m2 is the current density at which its Table 1 quotes the membrane resistances and brackets the highest limiting current it measured (198 A/m2).  To be verified against the Eurodia EUR2C data sheet, which states the stack's own ceiling";
        }
        T_max
        {
            origin        estimated;
            reviewStatus  unverified;
            notes         "the paper ran the stack at 20 +/- 1 C and states no ceiling; 313.15 K (40 C) is the operating maximum usually quoted for standard-grade Neosepta membranes.  To be verified against the ASTOM Neosepta product brochure for the AMX-SB / CMX-SB grades and against the Eurodia data sheet for the stack body";
        }
    }
}
`,s=`/*--------------------------------*- Choupo -*-----------------------*\\
  ELECTRODIALYSIS STACK: a 100-cell-pair, 50 m2 INDUSTRIAL Eurodia unit

  WHAT THIS RECORD IS, and how it differs from EUR2C-7P18.dat.  That one
  is a BENCH unit transcribed from a published paper, every number of it
  in print.  This one is an INDUSTRIAL unit that Vitor Geraldes has
  OPERATED, and its facts are his own recollection of it -- not a data
  sheet, not a publication.  They are recorded as what they are: \`origin
  measured; reviewStatus unverified;\`, with the source naming him.

  SOURCE OF THE FACTS:
      V. Geraldes, personal communication / own operating experience,
      2026-09-16.  Stated by him: 100 cell pairs; 50 m2 of cell-pair
      active area (so 50 m2 of anionic membrane AND 50 m2 of cationic --
      his own ruling on what the area MEANS, see below); a spacer /
      channel height of "aprox" 0.7 mm; a zig-zag spacer; TWO hydraulic
      passes; a design diluate flow of 3000 L/h.

  VITOR'S RULING ON \`activeArea\` (2026-09-16), verbatim: *the active area
  is the CELL-PAIR area; a stack of 50 m2 has 50 m2 of anionic membrane
  AND 50 m2 of cationic membrane.*  This record is the unit that ruling
  was stated about.  Everything else is DERIVED and ANNOUNCED:
      area per cell pair        = activeArea / cellPairs   = 0.500 m2
      area per membrane KIND    = activeArea               = 50 m2
      total membrane area       = 2 x activeArea           = 100 m2

  VITOR'S RULING ON THE PASSES (2026-09-16): *the pass belongs to the
  EQUIPMENT, not the operation.*  Two passes here, so 50 of the 100
  channels run side by side in each pass and a parcel of diluate travels
  the channel length TWICE.

  WHAT IS NOT KNOWN, AND HOW IT IS HANDLED.  He gave neither the channel
  WIDTH nor its LENGTH.  Exactly ONE of the two is stored, and it is the
  one that is an estimate:

    * \`channelWidth 0.298 m\` is an ESTIMATE (see provenance).  It was
      BACK-CALCULATED from a superficial velocity of 0.080 m/s at the
      design flow of 3000 L/h -- the middle of the band his own 2010
      bench stack was run at -- and it must be verified by measuring a
      membrane sheet.  The engine announces it on every run.

    * THE CHANNEL LENGTH IS NOT STORED AT ALL.  It is
      activeArea / (cellPairs x channelWidth) = 50 / (100 x 0.298) =
      1.680 m, derived where it is used and announced as derived.
      Storing a back-calculated length BESIDE a back-calculated width
      would be two homes for one guess, and the second would read like a
      declaration.  (EUR2C-7P18 DOES declare its length, because its
      paper states the width, the length and the effective area as three
      separate facts.)

    The flow path is therefore 1.680 m per pass and 3.360 m over the two.

  THE MEMBRANE PAIR IS NOT NAMED HERE, and that is a fact rather than a
  gap: he did not say which membranes the unit carried.  A stack FRAME
  takes any ion-exchange pair, exactly as the SEPA CF laboratory cell
  takes any coupon, so a case that names this stack MUST declare
  \`membrane <name>;\` beside it, and the engine refuses by name if it does
  not.  Neither side guesses a pair on the owner's behalf.

  WHY THE PAPER'S CORRELATION IS NOT AN EXTRAPOLATION HERE, which is the
  check that matters and is the reason this record may carry it at all.
  The correlation \`Sh = 0.29 Re^0.5 Sc^0.33\` was fitted on EUR2C-7P18 over
  Re 50-86.  Run over the same 0.066-0.110 m/s superficial band that bench
  stack was operated at, and on pure water at 20 C:

      this stack,  h = 0.70 mm :  Re  46  ->  77
      EUR2C-7P18,  h = 0.77 mm :  Re  51  ->  84

  The two bands very nearly coincide, BECAUSE the two spacer thicknesses
  very nearly coincide -- Re is built on the channel height.  So the fit
  is being APPLIED INSIDE the band it was taken over rather than
  extrapolated beyond it.  That is the whole of the justification, and it
  is a justification about the REYNOLDS NUMBER only: the spacer here is
  ZIG-ZAG and the bench stack's was a MESH, and no correlation in this
  tree selects on the spacer type.  A zig-zag spacer mixes differently;
  the coefficients below are the mesh stack's and are marked as such.
  \`validity { Re ( 50 86 ); }\` is declared with them, and the engine
  ANNOUNCES any run that leaves the band.

  At the design flow of 3000 L/h this stack runs at u = 0.0800 m/s and
  Re = 55.9, inside the band.
\\*---------------------------------------------------------------------------*/

name            EurodiaED-100P-50;
kind            edStack;
manufacturer    "Eurodia Industrie";

//  No \`membranes\` key: the source does not name the pair, so the CASE does.

cellPairs       100;               // stated
activeArea      50 m2;             // CELL-PAIR area of the whole stack (stated)

channelHeight   0.7 mm;            // stated, "aprox" -- see provenance
channelWidth    0.298 m;           // ESTIMATE, back-calculated -- see provenance
//  No \`channelLength\`: it is activeArea/(cellPairs x channelWidth) = 1.680 m,
//  derived in the engine and announced as derived.
spacerPorosity  0.90;              // ESTIMATE, see provenance
spacerType      zigZag;            // stated.  A DECLARED fact, announced; no
                                   // correlation selects on it today
hydraulicPasses 2;                 // stated

//  THE CORRELATION IS THE BENCH STACK'S, and the header says why it may be
//  used here and on what that permission rests.  Sh = a Re^b Sc^c, with
//  Sh = k_c,eff h / D_eff, Re = rho u h / mu, Sc = mu/(rho D_eff), u the
//  SUPERFICIAL velocity in the empty channel cross-section.
massTransfer
{
    model          powerLaw;
    a              0.29;
    b              0.5;
    c              0.33;
    velocityBasis  superficial;
    validity       { Re ( 50 86 ); }   // the band the fit was taken over
}

//  NO \`limits {}\` BLOCK, and the absence is a decision rather than an
//  omission.  The only number in that family anyone stated is the DESIGN
//  diluate flow, 3000 L/h -- and a design point is not a ceiling.  Filing it
//  as \`flow_max\` would promote it to one silently, and the run would then
//  accuse a stack of exceeding its rating while doing exactly what it was
//  designed to do (it did: at the design flow the comparison lands a
//  floating-point hair above and printed a [limit] line).  A limit this
//  record does not declare is ABSENT and is not checked; curating the real
//  ceilings from the Eurodia data sheet is a separate act.

provenance
{
    source  "V. Geraldes, personal communication / own operating experience, 2026-09-16 (an industrial Eurodia electrodialysis unit he operated); the mass-transfer correlation is from V. Geraldes, M.D. Afonso, J. Membr. Sci. 360 (2010) 499-508, section 3.4, fitted to the EUR2C-7P18 bench stack";
    licence "the operating facts are the author's own, contributed to this project; the correlation is cited to the paper above";

    cellPairs
    {
        origin        measured;
        reviewStatus  unverified;
        notes         "stated from operating experience of the unit, not from a data sheet; to be verified against the Eurodia nameplate";
    }
    activeArea
    {
        origin        measured;
        reviewStatus  unverified;
        notes         "stated from operating experience as the CELL-PAIR area of the stack (50 m2 of anionic membrane and 50 m2 of cationic); to be verified against the Eurodia nameplate";
    }
    channelHeight
    {
        origin        measured;
        reviewStatus  unverified;
        notes         "stated as approximately 0.7 mm, in the owner's own word 'aprox'; to be verified with a micrometer on an installed spacer";
    }
    channelWidth
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "NOT stated by anyone: back-calculated from a superficial velocity of 0.080 m/s at the design flow of 3000 L/h through 50 channels (100 cell pairs over 2 hydraulic passes) of 0.7 mm height, 0.080 being the middle of the 0.066-0.110 m/s band the EUR2C-7P18 bench stack was run at.  To be verified by measuring the width of a membrane sheet; the channel LENGTH follows from it and the active area and is never stored";
    }
    spacerPorosity
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "not stated; 0.90 is typical of commercial spacers, to be verified by weighing a spacer coupon: porosity = 1 - m/(rho_polymer * W * L * h)";
    }
    spacerType
    {
        origin        measured;
        reviewStatus  unverified;
        notes         "stated as a zig-zag spacer from operating experience; to be verified by inspecting an installed spacer.  No correlation in this tree selects on the spacer type, and the mass-transfer coefficients below are a MESH stack's";
    }
    hydraulicPasses
    {
        origin        measured;
        reviewStatus  unverified;
        notes         "stated as two passes from operating experience; to be verified against the Eurodia flow schematic";
    }
    massTransfer
    {
        c
        {
            origin        estimated;
            reviewStatus  unverified;
            notes         "the source paper POSTULATES the Schmidt exponent 1/3 (section 3.4) rather than fitting it.  To be verified by regressing c from limiting-current data over solutions of materially different effective diffusivity at fixed Re";
        }
    }
}
`,o=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane MODULE: a GENERIC 16-inch x 40-inch spiral-wound element
  (the 1600 ft2 class)

  WHAT THIS RECORD IS.  A standard SIZE, not a product: the element a case
  names with \`module Generic-16040;\` when it wants "a 16-inch element"
  rather than a manufacturer's.  It replaces the hand table that sat in
  SpiralWoundModule.cpp until 2026-10-24 (\`moduleDiameter 16 in;\`, an area
  and nothing else) -- the same area, now beside the leaves, the leaf length
  and the feed spacer, so the channel the feed sees is a declared fact.
  It names NO membrane: the case declares the one it winds in, beside
  \`module\` (\`membrane <name>;\`).

  EVERY GEOMETRIC VALUE IS AN ESTIMATE, marked \`origin estimated;
  reviewStatus unverified;\` with a note saying how to verify it, and the
  engine announces each one on every run that reads this record:
    * activeArea 148.6 m2 -- the 1600 ft2 class area of the retired table;
    * leaves 64 -- see its note;
    * leafLength 0.854 m -- the active leaf length (without glue strips) of
      the FilmTec FT30 SW2540 element in Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344 (primary
      read): the axial dimension of a 40-inch element is set by its length,
      not its diameter, so the one measured leaf length serves the class.
  The element length 40 in (1.016 m) is the definition of the class.
  DERIVED, never stored: the leaf width W = A/(2 n L) = 1.3594 m.

  THE FEED SPACER is the FilmTec FT30 spacer Schock & Miquel measured
  (Tab. 1, p. 343): a documented spacer beats an invented one.  Its
  thickness (0.77 mm, 30 mil) sits between the 28 mil and 34 mil spacers
  current elements quote; that it is THIS class's spacer is an estimate.

  NO LIMITS ARE DECLARED: a generic class has no manufacturer's rating, and
  a limit the record does not declare is absent and not checked.
\\*---------------------------------------------------------------------------*/

name             Generic-16040;
kind             membraneModule;
manufacturer     "generic 16-inch x 40-inch element (estimated class)";
format           spiralWound;
feedSpacer       SchockMiquel-FilmTecFT30;   // the channel: data/standards/assets/

nominalDiameter  16 in;
elementLength    40 in;
activeArea       148.6 m2;            // ESTIMATE, see provenance
leaves           64;                  // ESTIMATE, see provenance
leafLength       0.854 m;              // ESTIMATE, see provenance

provenance
{
    source  "a generic size class (no data sheet); the leaf length from Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344";
    nominalDiameter { origin assumed; method "the nominal size that names the class"; }
    elementLength   { origin assumed; method "40-inch elements: the length that names the class"; }
    activeArea
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the 1600 ft2 class area of 16-inch x 40-inch elements, carried from the retired nominal table (manufacturers' sheets of the class quote it); to be verified against the data sheet of the element actually installed";
    }
    leaves
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "chosen so that the derived leaf width (A/(2 n L) = 1.36 m) equals that of the 8-inch estimate, for the reason given there (the permeate path, not the diameter, limits the leaf width; Schock & Miquel p. 349); to be verified against a large-format element's leaf count";
    }
    leafLength
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the active leaf length without glue strips (854 mm) of the FilmTec FT30 SW2540 element, Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344; applied to every 40-inch class because the axial dimension is set by the element length; to be verified by unrolling a leaf of the element installed";
    }
}
`,l=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane MODULE: a GENERIC 2.5-inch x 40-inch spiral-wound element
  (the 28 ft2 class)

  WHAT THIS RECORD IS.  A standard SIZE, not a product: the element a case
  names with \`module Generic-2540;\` when it wants "a 2.5-inch element"
  rather than a manufacturer's.  It replaces the hand table that sat in
  SpiralWoundModule.cpp until 2026-10-24 (\`moduleDiameter 2.5 in;\`, an area
  and nothing else) -- the same area, now beside the leaves, the leaf length
  and the feed spacer, so the channel the feed sees is a declared fact.
  It names NO membrane: the case declares the one it winds in, beside
  \`module\` (\`membrane <name>;\`).

  EVERY GEOMETRIC VALUE IS AN ESTIMATE, marked \`origin estimated;
  reviewStatus unverified;\` with a note saying how to verify it, and the
  engine announces each one on every run that reads this record:
    * activeArea 2.6 m2 -- the 28 ft2 class area of the retired table;
    * leaves 1 -- see its note;
    * leafLength 0.854 m -- the active leaf length (without glue strips) of
      the FilmTec FT30 SW2540 element in Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344 (primary
      read): the axial dimension of a 40-inch element is set by its length,
      not its diameter, so the one measured leaf length serves the class.
  The element length 40 in (1.016 m) is the definition of the class.
  DERIVED, never stored: the leaf width W = A/(2 n L) = 1.5222 m.

  THE FEED SPACER is the FilmTec FT30 spacer Schock & Miquel measured
  (Tab. 1, p. 343): a documented spacer beats an invented one.  Its
  thickness (0.77 mm, 30 mil) sits between the 28 mil and 34 mil spacers
  current elements quote; that it is THIS class's spacer is an estimate.

  NO LIMITS ARE DECLARED: a generic class has no manufacturer's rating, and
  a limit the record does not declare is absent and not checked.
\\*---------------------------------------------------------------------------*/

name             Generic-2540;
kind             membraneModule;
manufacturer     "generic 2.5-inch x 40-inch element (estimated class)";
format           spiralWound;
feedSpacer       SchockMiquel-FilmTecFT30;   // the channel: data/standards/assets/

nominalDiameter  2.5 in;
elementLength    40 in;
activeArea       2.6 m2;            // ESTIMATE, see provenance
leaves           1;                  // ESTIMATE, see provenance
leafLength       0.854 m;              // ESTIMATE, see provenance

provenance
{
    source  "a generic size class (no data sheet); the leaf length from Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344";
    nominalDiameter { origin assumed; method "the nominal size that names the class"; }
    elementLength   { origin assumed; method "40-inch elements: the length that names the class"; }
    activeArea
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the 28 ft2 class area of 2.5-inch x 40-inch elements, carried from the retired nominal table (manufacturers' sheets of the class quote it); to be verified against the data sheet of the element actually installed";
    }
    leaves
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "Schock & Miquel's Fig. 1 (p. 340) draws a spiral element 'with one leaf in its unwound state', and their Tab. 3 FT30 SW2540 dimensions (p. 344) describe one leaf; to be verified by unrolling an element of the class and counting its envelopes";
    }
    leafLength
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the active leaf length without glue strips (854 mm) of the FilmTec FT30 SW2540 element, Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344; applied to every 40-inch class because the axial dimension is set by the element length; to be verified by unrolling a leaf of the element installed";
    }
}
`,c=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane MODULE: a GENERIC 4-inch x 40-inch spiral-wound element
  (the 85 ft2 class)

  WHAT THIS RECORD IS.  A standard SIZE, not a product: the element a case
  names with \`module Generic-4040;\` when it wants "a 4-inch element"
  rather than a manufacturer's.  It replaces the hand table that sat in
  SpiralWoundModule.cpp until 2026-10-24 (\`moduleDiameter 4 in;\`, an area
  and nothing else) -- the same area, now beside the leaves, the leaf length
  and the feed spacer, so the channel the feed sees is a declared fact.
  It names NO membrane: the case declares the one it winds in, beside
  \`module\` (\`membrane <name>;\`).

  EVERY GEOMETRIC VALUE IS AN ESTIMATE, marked \`origin estimated;
  reviewStatus unverified;\` with a note saying how to verify it, and the
  engine announces each one on every run that reads this record:
    * activeArea 7.9 m2 -- the 85 ft2 class area of the retired table;
    * leaves 4 -- see its note;
    * leafLength 0.854 m -- the active leaf length (without glue strips) of
      the FilmTec FT30 SW2540 element in Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344 (primary
      read): the axial dimension of a 40-inch element is set by its length,
      not its diameter, so the one measured leaf length serves the class.
  The element length 40 in (1.016 m) is the definition of the class.
  DERIVED, never stored: the leaf width W = A/(2 n L) = 1.1563 m.

  THE FEED SPACER is the FilmTec FT30 spacer Schock & Miquel measured
  (Tab. 1, p. 343): a documented spacer beats an invented one.  Its
  thickness (0.77 mm, 30 mil) sits between the 28 mil and 34 mil spacers
  current elements quote; that it is THIS class's spacer is an estimate.

  NO LIMITS ARE DECLARED: a generic class has no manufacturer's rating, and
  a limit the record does not declare is absent and not checked.
\\*---------------------------------------------------------------------------*/

name             Generic-4040;
kind             membraneModule;
manufacturer     "generic 4-inch x 40-inch element (estimated class)";
format           spiralWound;
feedSpacer       SchockMiquel-FilmTecFT30;   // the channel: data/standards/assets/

nominalDiameter  4 in;
elementLength    40 in;
activeArea       7.9 m2;            // ESTIMATE, see provenance
leaves           4;                  // ESTIMATE, see provenance
leafLength       0.854 m;              // ESTIMATE, see provenance

provenance
{
    source  "a generic size class (no data sheet); the leaf length from Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344";
    nominalDiameter { origin assumed; method "the nominal size that names the class"; }
    elementLength   { origin assumed; method "40-inch elements: the length that names the class"; }
    activeArea
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the 85 ft2 class area of 4-inch x 40-inch elements, carried from the retired nominal table (manufacturers' sheets of the class quote it); to be verified against the data sheet of the element actually installed";
    }
    leaves
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "Schock & Miquel find the optimal leaf number of a 4-inch x 40-inch element at 3-4 with a glue line (p. 349, Fig. 10, Tab. 5) and give 4.3 m as the total leaf width including glue lines (Tab. 4, p. 348); to be verified by unrolling an element of the class and counting its envelopes";
    }
    leafLength
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the active leaf length without glue strips (854 mm) of the FilmTec FT30 SW2540 element, Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344; applied to every 40-inch class because the axial dimension is set by the element length; to be verified by unrolling a leaf of the element installed";
    }
}
`,h=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane MODULE: a GENERIC 8-inch x 40-inch spiral-wound element
  (the 400 ft2 class)

  WHAT THIS RECORD IS.  A standard SIZE, not a product: the element a case
  names with \`module Generic-8040;\` when it wants "a 8-inch element"
  rather than a manufacturer's.  It replaces the hand table that sat in
  SpiralWoundModule.cpp until 2026-10-24 (\`moduleDiameter 8 in;\`, an area
  and nothing else) -- the same area, now beside the leaves, the leaf length
  and the feed spacer, so the channel the feed sees is a declared fact.
  It names NO membrane: the case declares the one it winds in, beside
  \`module\` (\`membrane <name>;\`).

  EVERY GEOMETRIC VALUE IS AN ESTIMATE, marked \`origin estimated;
  reviewStatus unverified;\` with a note saying how to verify it, and the
  engine announces each one on every run that reads this record:
    * activeArea 37.2 m2 -- the 400 ft2 class area of the retired table;
    * leaves 16 -- see its note;
    * leafLength 0.854 m -- the active leaf length (without glue strips) of
      the FilmTec FT30 SW2540 element in Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344 (primary
      read): the axial dimension of a 40-inch element is set by its length,
      not its diameter, so the one measured leaf length serves the class.
  The element length 40 in (1.016 m) is the definition of the class.
  DERIVED, never stored: the leaf width W = A/(2 n L) = 1.3612 m.

  THE FEED SPACER is the FilmTec FT30 spacer Schock & Miquel measured
  (Tab. 1, p. 343): a documented spacer beats an invented one.  Its
  thickness (0.77 mm, 30 mil) sits between the 28 mil and 34 mil spacers
  current elements quote; that it is THIS class's spacer is an estimate.

  NO LIMITS ARE DECLARED: a generic class has no manufacturer's rating, and
  a limit the record does not declare is absent and not checked.
\\*---------------------------------------------------------------------------*/

name             Generic-8040;
kind             membraneModule;
manufacturer     "generic 8-inch x 40-inch element (estimated class)";
format           spiralWound;
feedSpacer       SchockMiquel-FilmTecFT30;   // the channel: data/standards/assets/

nominalDiameter  8 in;
elementLength    40 in;
activeArea       37.2 m2;            // ESTIMATE, see provenance
leaves           16;                  // ESTIMATE, see provenance
leafLength       0.854 m;              // ESTIMATE, see provenance

provenance
{
    source  "a generic size class (no data sheet); the leaf length from Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344";
    nominalDiameter { origin assumed; method "the nominal size that names the class"; }
    elementLength   { origin assumed; method "40-inch elements: the length that names the class"; }
    activeArea
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the 400 ft2 class area of 8-inch x 40-inch elements, carried from the retired nominal table (manufacturers' sheets of the class quote it); to be verified against the data sheet of the element actually installed";
    }
    leaves
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "chosen so that the derived leaf width (A/(2 n L) = 1.36 m) is close to that of the 4-inch estimate: the leaf width, the permeate's path to the central tube, is limited by the permeate-channel pressure loss (Schock & Miquel p. 349), not by the diameter; to be verified by unrolling an element of the class and counting its envelopes";
    }
    leafLength
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the active leaf length without glue strips (854 mm) of the FilmTec FT30 SW2540 element, Schock & Miquel, Desalination 64 (1987) 339-352, Tab. 3, p. 344; applied to every 40-inch class because the axial dimension is set by the element length; to be verified by unrolling a leaf of the element installed";
    }
}
`,d=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Hiflow ring, metal, 25 mm

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record Hiflow-metal-25; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "Hiflow-ring, Metal, size 25 (N = 40790 1/m3)":
  a 202.9 m2/m3, void fraction 0.962,
  C_S 2.918, C_Fl 2.177, C_h 0.799, C_P,0 0.689, C_L 1.641, C_V 0.402.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              Hiflow-metal-25;
kind              packing;
arrangement       random;

specificArea      202.9;          // m2/m3 (Table 2a)
voidFraction      0.962;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.918;     // loading point (Table 2a)
        CFl  2.177;     // flooding point
        Ch   0.799;     // hydraulic area, holdup
        CP0  0.689;     // dry pressure drop
        CL   1.641;     // liquid film
        CV   0.402;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Hiflow-ring, Metal, size 25 (N = 40790 1/m3)";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,m=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Hiflow ring, metal, 50 mm (first metal row)

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record Hiflow-metal-50; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "Hiflow-ring, Metal, first row, size 50 (N = 5000 1/m3)":
  a 92.3 m2/m3, void fraction 0.977,
  C_S 2.702, C_Fl 1.626, C_h 0.876, C_P,0 0.421, C_L 1.168, C_V 0.408.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              Hiflow-metal-50;
kind              packing;
arrangement       random;

specificArea      92.3;          // m2/m3 (Table 2a)
voidFraction      0.977;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.702;     // loading point (Table 2a)
        CFl  1.626;     // flooding point
        Ch   0.876;     // hydraulic area, holdup
        CP0  0.421;     // dry pressure drop
        CL   1.168;     // liquid film
        CV   0.408;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Hiflow-ring, Metal, first row, size 50 (N = 5000 1/m3)";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,p=`/*--------------------------------*- Choupo -*-----------------------*\\
  PACKING: Mellapak 250Y, a corrugated sheet-metal structured packing
  (45 deg corrugations)

  WHAT THIS RECORD IS.  The NOMINAL geometry and surface constant of one
  structured packing, as its sources printed them, for a column's
  \`packing { record Mellapak-250Y; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record, sec:packing-anchor).

  EVERY VALUE, AND WHERE IT WAS READ (primaries read 2026-12-15 on the page
  images):
   - Tsai, Seibert, Eldridge & Rochelle, AIChE J. 57 (2011) 1173-1184,
     Table 2, p. 1176: Mellapak 250Y: a_p 250 m2/m3, corrugation angle 45 deg,
     channel side S 17 mm, channel base B 24.1 mm, crimp height h 11.9 mm
     (their parameter source for the geometry is Petre et al.).
   - Rocha, Bravo & Fair, Ind. Eng. Chem. Res. 35 (1996) 1660-1667, Table 1,
     p. 1661: Mellapak 250Y: surface area 250, void fraction 0.95,
     surface enhancement factor F_SE 0.350, corrugation angle 45 deg.
   - Perry's Chemical Engineers' Handbook, 9th ed. (2019), Section 14,
     Table 14-14, p. 14-60: Mellapak 250Y (metal, corrugated sheets),
     normal packing factor F_P 66 1/m (the table's footnote: from Kister,
     Distillation Design, 1992, and Kister, Larson & Gill 1995), read by
     \`hydraulics GPDC;\` (C715 S4h).
  Two void fractions are printed: 0.95 (Rocha et al. 1996, kept here) and
  0.970 (Billet & Schultes 1999, Table 2b); the packing's own value differs
  by 2 % between sources and the correlations of this record read the first.

  MISSING, ON PURPOSE.  No element height (h_pe) is printed in either source
  for the Mellapak 250Y that this record describes, so \`model Delft;\` refuses
  the record naming it.  Billet & Schultes' Table 2b has no C_L and C_V for
  this packing (blank), so \`model BilletSchultes;\` refuses it naming them.
  Nothing is borrowed.

  WHAT IT SERVES.  \`model RochaBravoFair;\` (sheet-metal surface, Eq 10 with
  F_SE) and the comparison with Valenz et al. 2011 in
  bin/curate/check_packing_anchor.py.
\\*---------------------------------------------------------------------------*/

name              Mellapak-250Y;
kind              packing;
arrangement       structured;

specificArea      250;          // m2/m3 (Tsai 2011 Table 2; Rocha 1996 Table 1)
voidFraction      0.95;         // (Rocha 1996 Table 1)
corrugationAngle  45;           // deg from the horizontal (Tsai 2011 Table 2)
corrugationSide   0.017 m;      // S (Tsai 2011 Table 2)
corrugationBase   0.0241 m;     // B (Tsai 2011 Table 2)
corrugationHeight 0.0119 m;     // h (Tsai 2011 Table 2)
surface           sheetMetal;   // Mellapak is a sheet-metal packing

correlations
{
    RochaBravoFair
    {
        surfaceEnhancement 0.350;   // F_SE (Rocha et al. 1996 Table 1)
    }
    GPDC
    {
        packingFactor 66;           // F_P, 1/m (Perry 9th ed. Table 14-14)
    }
}

provenance
{
    source  "R. E. Tsai, A. F. Seibert, R. B. Eldridge, G. T. Rochelle, A dimensionless model for predicting the mass-transfer area of structured packing, AIChE J. 57 (2011) 1173-1184, Table 2, p. 1176; J. A. Rocha, J. L. Bravo, J. R. Fair, Distillation columns containing structured packings: a comprehensive model for their performance. 2. Mass-transfer model, Ind. Eng. Chem. Res. 35 (1996) 1660-1667, Table 1, p. 1661";
    specificArea      { origin literature; method "Tsai 2011 Table 2 (250); Rocha 1996 Table 1 (250)"; }
    voidFraction      { origin literature; method "Rocha 1996 Table 1"; }
    corrugationAngle  { origin literature; method "Tsai 2011 Table 2"; }
    corrugationSide   { origin literature; method "Tsai 2011 Table 2, S"; }
    corrugationBase   { origin literature; method "Tsai 2011 Table 2, B"; }
    corrugationHeight { origin literature; method "Tsai 2011 Table 2, h"; }
    surface           { origin literature; method "Mellapak is a corrugated sheet-metal packing (Rocha 1996 Table 1 lists it with the sheet-metal packings; Valenz 2011 p. 12134)"; }
    RochaBravoFair    { origin literature; method "Rocha 1996 Table 1, F_SE"; }
    GPDC              { origin literature; method "Perry's Chemical Engineers' Handbook 9th ed. (2019) Table 14-14 p. 14-60, normal F_P 66 1/m (20.1 1/ft)"; }
}
`,u=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Montz B1-200, metal, a REGULAR (structured) packing

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record MontzB1-200; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 502, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2b, row "Montz packing, Metal, B1-200":
  a 200.0 m2/m3, void fraction 0.979,
  C_S 3.116, C_Fl 2.339, C_h 0.547, C_P,0 0.355, C_L 0.971, C_V 0.39.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              MontzB1-200;
kind              packing;
arrangement       structured;

specificArea      200.0;          // m2/m3 (Table 2b)
voidFraction      0.979;          // (Table 2b)

correlations
{
    BilletSchultes
    {
        CS   3.116;     // loading point (Table 2b)
        CFl  2.339;     // flooding point
        Ch   0.547;     // hydraulic area, holdup
        CP0  0.355;     // dry pressure drop
        CL   0.971;     // liquid film
        CV   0.39;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2b, p. 502, row Montz packing, Metal, B1-200";
    specificArea  { origin literature; method "Table 2b (p. 502), a"; }
    voidFraction  { origin literature; method "Table 2b (p. 502), eps"; }
    BilletSchultes { origin literature; method "Table 2b (p. 502), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,f=`/*--------------------------------*- Choupo -*-----------------------*\\
  PACKING: Montz B1-250, a corrugated sheet-metal structured packing
  (shallow embossed, unperforated; 45 deg corrugations)

  WHAT THIS RECORD IS.  The NOMINAL geometry of one structured packing, as
  its source printed it, for a column's \`packing { record MontzB1-250; ... }\`
  (kind packing, read by src/unitOperations/distillation/PackingRecord.cpp;
  Theory Guide sec:packing-record).  What a column measures on its own
  installed bed is the CASE's (\`installed {}\`), never this record's.

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-11-14): Fair,
  Seibert, Behrens, Saraber & Olujic, Ind. Eng. Chem. Res. 39 (2000) 1788,
  Table 1 ("Characteristics of the Packings Tested", p. 1789), row B1-250:
  a_p 244 m2/m3, void fraction 0.980, corrugation angle 45 deg, element
  height h_pe 0.194 m, channel base b 0.0225 m, height h 0.0120 m, side s
  0.01645 m, "shallow embossed, unperforated" (so the hole fraction is 0).
  The packings are sheet metal (p. 1788: "new performance data for sheet
  metal packings"; the set furnished by the maker had "two surfaces (shallow
  embossed, nonperforated and expanded metal, perforated)").
  The table prints a_p and s beside b and h; they agree with the paper's own
  Eqs 2-3 (a_p = 4s/(bh) = 243.7, s = (b^2/4 + h^2)^(1/2) = 0.016449 m) to
  0.1 %, and are stored as printed.

  WHAT IT SERVES.  The Delft model in full (Fair et al. 2000 Tables 2 and 4:
  geometry only, no per-packing constant).  NOT Rocha-Bravo-Fair: on a
  sheet-metal surface that model needs the surface-enhancement factor F_SE
  (1996 Eq 10), a constant of the packing that no source in hand gives for
  B1-250, so the column refuses \`model RochaBravoFair;\` on this record
  naming it.  A case that wants it declares a borrowed value, with its
  reason, as its own hypothesis.
\\*---------------------------------------------------------------------------*/

name              MontzB1-250;
kind              packing;
arrangement       structured;

specificArea      244;          // m2/m3, nominal (Table 1)
voidFraction      0.980;        // (Table 1)
corrugationAngle  45;           // deg from the horizontal (Table 1)
corrugationSide   0.01645 m;    // s (Table 1)
corrugationBase   0.0225 m;     // b (Table 1)
corrugationHeight 0.0120 m;     // h (Table 1)
elementHeight     0.194 m;      // h_pe (Table 1)
holeFraction      0;            // "unperforated" (Table 1)
surface           sheetMetal;   // (p. 1788)

provenance
{
    source  "J. R. Fair, A. F. Seibert, M. Behrens, P. P. Saraber, Z. Olujic, Structured packing performance -- experimental evaluation of two predictive models, Ind. Eng. Chem. Res. 39 (2000) 1788-1796, Table 1, p. 1789, row B1-250; p. 1788";
    specificArea      { origin literature; method "Table 1 (p. 1789), a_p"; }
    voidFraction      { origin literature; method "Table 1 (p. 1789)"; }
    corrugationAngle  { origin literature; method "Table 1 (p. 1789)"; }
    corrugationSide   { origin literature; method "Table 1 (p. 1789), s"; }
    corrugationBase   { origin literature; method "Table 1 (p. 1789), b"; }
    corrugationHeight { origin literature; method "Table 1 (p. 1789), h"; }
    elementHeight     { origin literature; method "Table 1 (p. 1789), h_pe"; }
    holeFraction      { origin literature; method "Table 1 (p. 1789), description 'shallow embossed, unperforated'"; }
    surface           { origin literature; method "p. 1788: the tested set are sheet-metal packings"; }
}
`,g=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Montz B2-300, metal, a REGULAR (structured) packing

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record MontzB2-300; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 502, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2b, row "Montz packing, Metal, B2-300":
  a 300.0 m2/m3, void fraction 0.93,
  C_S 3.098, C_Fl 2.464, C_h 0.482, C_P,0 0.295, C_L 1.165, C_V 0.422.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              MontzB2-300;
kind              packing;
arrangement       structured;

specificArea      300.0;          // m2/m3 (Table 2b)
voidFraction      0.93;          // (Table 2b)

correlations
{
    BilletSchultes
    {
        CS   3.098;     // loading point (Table 2b)
        CFl  2.464;     // flooding point
        Ch   0.482;     // hydraulic area, holdup
        CP0  0.295;     // dry pressure drop
        CL   1.165;     // liquid film
        CV   0.422;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2b, p. 502, row Montz packing, Metal, B2-300";
    specificArea  { origin literature; method "Table 2b (p. 502), a"; }
    voidFraction  { origin literature; method "Table 2b (p. 502), eps"; }
    BilletSchultes { origin literature; method "Table 2b (p. 502), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,b=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane MODULE: DuPont FilmTec NF270-4040 element
  (a 4-inch x 40-inch commercial nanofiltration element)

  WHAT THIS RECORD IS.  The piece of HARDWARE the NF270 membrane
  (data/standards/assets/NF270.dat, kind NF -- transport only) is wound
  into: the active area, the feed-channel geometry, the manufacturer's
  operating limits and the standard test the data sheet quotes.  A case
  names it with \`module NF270-4040;\` and types no geometry.

  SOURCE OF THE FACTS (numbers transcribed; no prose):
      DuPont FilmTec NF270 Element Product Data Sheet,
      Form No. 45-D01529-en, Rev. 8, January 2025.
    Typical properties row (NF270-4040, part 12096027):
      active area 82 ft2 (7.6 m2); applied pressure 70 psi (4.8 bar);
      permeate flow 2,500 gpd (9.5 m3/d); stabilized salt rejection > 97.0 %
      -- at 2,000 ppm MgSO4, 77 F (25 C), 15 % recovery.
    Element dimensions: A 40.0 in (1,016 mm), B 3.9 in (99 mm),
      C 0.75 in (19 mm), D 1.05 in (27 mm).
    Suggested operating conditions: max temperature 113 F (45 C); max
      pressure 600 psi (41 bar); max pressure drop 15 psi (1.0 bar);
      pH 3-10 continuous, 1-12 short-term cleaning; max feed flow 16 gpm
      (3.6 m3/h); SDI 5; free chlorine < 0.1 ppm.

  WHAT THE SHEET DOES NOT STATE, and what stands in for it.  The feed
  spacer thickness, the spacer porosity and the leaf length are NOT on
  this sheet (nor on the Rev. 2 2020 sheet, nor in DuPont's midsize
  design guidelines).  Each carries an EDUCATED value below, marked
  \`origin estimated; reviewStatus unverified;\` with a note saying HOW to
  verify it (Vitor Geraldes, 2026-09-15: "onde faltam parametros coloca um
  valor educado, com uma nota a dizer que tem de ser verificado").  The
  engine announces every one of them on every run that reads this record.

  ON THE SPACER.  The sibling sheet for the BW30 PRO-4040 (Form No.
  45-D03970-en, Rev. 5, October 2024) was fetched and read on 2026-09-15
  to see whether DuPont states 28 mil for its 4040 elements: it does NOT
  state a feed spacer thickness either.  The 28 mil (0.711 mm) below is
  therefore the spacer DuPont states for its 8-inch SW30HR-380 (Form No.
  45-D00971-en, Rev. 7), carried over as the estimate.

  The rated test is VERIFIABLE: bin/curate/check_membrane_modules.py runs
  this element at the sheet's conditions through the engine and prints the
  engine's permeate flow and rejection beside the sheet's, as a MEASUREMENT
  (the NF270 record's A_w is a fit to a teaching case, so the ratio is a
  finding, never tuned).
\\*---------------------------------------------------------------------------*/

name           NF270-4040;
kind           membraneModule;
manufacturer   "DuPont FilmTec";
membrane       NF270;              // the membrane record this element is wound with
format         spiralWound;        // spiralWound | flatSheetCell

activeArea     7.6 m2;             // 82 ft2 (data sheet)
channelHeight  0.7112 mm;          // 28 mil -- ESTIMATE, see provenance
spacerPorosity 0.90;               // ESTIMATE, see provenance
leafLength     0.95 m;             // ESTIMATE, see provenance (element A = 1,016 mm incl. end caps)

limits
{
    P_max         41 bar;          // 600 psi, maximum operating pressure
    T_max         318.15 K;        // 45 C (113 F), maximum operating temperature
    dP_max        1.0 bar;         // 15 psi, maximum pressure drop
    feedFlow_max  3.6 m3/h;        // 16 gpm, maximum feed flow
    pH_min        3;               // continuous operation
    pH_max        10;
}

//  The manufacturer's standard test, as quoted (fractions: 2,000 ppm ->
//  2.0e-3 kg/kg; 15 % -> 0.15; "> 97.0 %" -> 0.97).
ratedTest
{
    solute            MgSO4;
    feedMassFraction  2.0e-3;      // 2,000 ppm MgSO4
    P                 4.8 bar;     // 70 psi applied
    pressureBasis     feedGauge;   // the sheet: "applied pressure 70 psi (4.8 bar)" -- a data sheet's
                                   // applied pressure is gauge unless it says otherwise (DEV.md C189)
    T                 298.15 K;    // 77 F (25 C)
    recovery          0.15;
    permeateFlow      9.5 m3/d;    // 2,500 gpd
    rejection         0.97;        // stabilized salt rejection > 97.0 %
}

provenance
{
    source  "DuPont FilmTec NF270 Element Product Data Sheet, Form No. 45-D01529-en, Rev. 8, January 2025";

    channelHeight
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "28 mil (0.7112 mm) is the feed spacer DuPont states for its 8-inch SW30HR-380 (Form No. 45-D00971-en, Rev. 7); the NF270-4040 sheet states none, and neither does the sibling BW30 PRO-4040 sheet (Form No. 45-D03970-en, Rev. 5, fetched 2026-09-15); to be verified by measuring the NF270-4040 feed spacer on an unrolled leaf";
    }
    spacerPorosity
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "0.90 is typical for commercial diamond feed spacers; to be verified by weighing a spacer coupon: porosity = 1 - m/(rho_PP * A * h)";
    }
    leafLength
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "element length 1.016 m (dimension A) per the data sheet includes the end caps; the leaf length is not published; to be verified against the element's leaf dimensions (unroll one)";
    }
}
`,T=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane: NF270-style loose-NF
  (DuPont FilmTec NF270-400 archetype)

  A thin-film composite polyamide NF membrane with intermediate
  selectivity: high rejection of divalent ions (MgSO4 ~ 98 %),
  moderate rejection of small uncharged solutes like glucose
  (~50 %), low rejection of monovalent salts (NaCl ~ 50-70 %).
  Used for water softening, sugar concentration, and partial
  desalination at modest pressures (5--10 bar).

  Solution-diffusion permeabilities (v0.26 transport model):
     A_w (water)  ≈ 1.0 × 10⁻⁵  m / (s · bar)
                   = 36 × 10⁻³  m / (h · bar)
                   = 36 LMH / bar
                   (NF270 is ~10× more permeable to water than SW30HR --- the
                    classic NF vs RO trade-off)

  THE PERMEABILITIES BELOW ARE FITTED, NOT MEASURED, and the record now says
  so in a field the engine reads (\`provenance fittedToCase\`) rather than only
  in this comment.  What was published is a REJECTION; what Choupo needs is a
  solution-diffusion B.  Those are different quantities, and the fit is the
  bridge between them.

  TARGET REJECTIONS the fit aims at (these are the sourced quantities):
      MgSO4    ≥ 97 %   — DuPont FilmTec NF270-400 Product Data Sheet, at its
                          own standard test: 2000 ppm MgSO4, 4.8 bar (70 psi),
                          25 °C, 15 % recovery
      NaCl     ~ 50 %   — same document's stated NaCl performance at 2000 ppm,
                          70 psi, 25 °C
      glucose    (no citable figure obtained)

  WHY THIS HEADER WAS REWRITTEN (2026-08-05).  It used to list three
  PERMEABILITIES "~2e-6 / ~5e-8 / ~2e-7 m/s" beside the three it ships
  (5.0e-6 / 5.0e-8 / 8.0e-6).  Two of the three disagreed — glucose by 40x —
  so the file contained two conflicting claims about the same quantity and one
  of them had to be false.  It is fixed by removing the false KIND of claim,
  not by picking a number: the datasheet publishes rejections, so rejections
  are what this header may quote.  The permeabilities have exactly one home,
  the block below, and they are labelled for what they are.

  A NOTE ON THE PHYSICS, because a previous audit got this wrong and the
  correction is worth keeping.  Glucose is shipped MORE permeable than NaCl,
  which was flagged as "backwards for a loose NF membrane".  It is not
  obviously backwards for NF270 specifically: NaCl gains DONNAN exclusion from
  a negatively charged membrane, while a neutral sugar at 180 Da against a
  ~200 Da cutoff has only steric hindrance to rely on.  Low glucose rejection
  on a loose NF is a reported behaviour, not an obvious error.  What is NOT
  established is the NUMBER — no citable NF270 glucose rejection was found,
  which is precisely why the value is marked fitted and the case that uses it
  is calibration rather than validation.
\\*---------------------------------------------------------------------------*/

name           NF270;
kind           NF;
manufacturer   "DuPont FilmTec";

A_w            1.0e-5  m/s/bar;     // much more permeable than RO

//  PROVENANCE OF THE PERMEABILITY SET -- machine-readable, because a tier that
//  changes how a number should be READ must not live only in a comment.
provenance     fittedToCase;
fittedAgainst  membrane02_NF_sugar;
intendedUse    pedagogicalCalibration;

permeabilities
{
    NaCl       5.0e-6  m/s;     // R_obs ~ 60-70 % at 2 g/L
    MgSO4      5.0e-8  m/s;     // R_obs ~ 98 % (divalent retention)
    glucose    8.0e-6  m/s;     // R_obs ~ 50 % at typical NF conditions
}

P_max          41.4;            // bar (600 psi)
T_max          318;             // K (45 °C)
pH_min         3;
pH_max         10;
MWCO           200;              // Da (loose NF)
`,S=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane: NF270 with the DSPM-DE charged-pore tier
  (DuPont FilmTec NF270 archetype, characterised for the Donnan-Steric
   Pore Model with Dielectric Exclusion)

  This is the SAME polyamide NF membrane as NF270.dat, but augmented with
  the pore-geometry / charge / dielectric parameters the DSPM-DE transport
  law needs (\`transport DSPM-DE;\`).  It is kept as a SEPARATE catalogue
  entry so NF270.dat (the solution-diffusion archetype) stays byte-identical
  and existing tutorials are untouched.

  DSPM-DE physics (Bowen & Welfoot, Chem. Eng. Sci. 57 (2002) 1121):
    j_i = -K_d D_i dc/dx - (z c D K_d F/RT) dpsi/dx + K_c c J_v
  with Deen (AIChE J. 33 (1987) 1409) hindrance factors K_d, K_c from
  lambda = r_ion/r_p, an interfacial Donnan + steric + Born partition, pore
  electroneutrality (sum z_i c_i + X_d = 0) and zero net current.

  PER-VALUE PRIMARY PROVENANCE
  ----------------------------
  A_w           1.0e-5 m/s/bar -- same as NF270.dat (DuPont FilmTec NF270
                 water permeability archetype; ~10x SW30HR).
  poreRadius    0.60 nm (6.0e-10 m) -- effective pore radius.  NOTE the choice:
                 the ion-transport tier in ions.dat carries HYDRATED (Nightingale
                 1959) radii (~0.33-0.43 nm), so the steric hindrance lambda =
                 r_ion/r_p is referenced to those.  A 0.6 nm pore against hydrated
                 radii reproduces the published NF270 salt-rejection magnitudes
                 (NaCl ~50-70 %, MgSO4 ~95-98 %); the bare-pore 0.43 nm of the
                 Bowen-Welfoot fits is referenced to STOKES radii (~0.12-0.27 nm),
                 a different radius convention.  Stated honestly: r_p here is the
                 value CONSISTENT WITH the catalogue's hydrated-radius tier, not a
                 mismatched transplant.  PRIMARY for the NF270 archetype: Bowen &
                 Welfoot, CES 57 (2002) 1121, Table 2.
  porosityOverThickness  5.0e6 1/m  (= A_k/Delta_x; A_k ~ 0.05, Delta_x ~ 1e-8
                 m active layer) -- effective porosity-over-thickness ratio
                 from pure-water permeability + r_p (Hagen-Poiseuille pore
                 consistency).  PRIMARY: Bowen & Welfoot 2002 Eq. 1 + Table 2.
  chargeDensity -5 mol/m3 (SIGNED, NEGATIVE -- carboxylate/sulfonate fixed
                 charge of the polyamide at near-neutral pH).  PRIMARY: Bowen,
                 Mohammad & Hilal, JMS 126 (1997) 91 (effective X_d from salt-
                 rejection fits, -1 to -60 mol/m3 depending on pH, salt and feed
                 concentration).
                 LIMITATION (v1): X_d is a CONSTANT scalar here; the real NF270
                 charge is pH- AND feed-concentration-dependent (its magnitude
                 grows on dilution and with rising pH).  This single value is
                 representative of ~50 mM near pH 6-7; a different operating
                 point needs a different entry.
  poreDielectric 35 [-] -- reduced pore-fluid dielectric constant (vs bulk
                 water ~78), the Born dielectric-exclusion parameter.  PRIMARY:
                 Bowen & Welfoot, CES 57 (2002) 1121 (fitted eps_p ~ 30-45 for
                 polyamide NF).  Set < eps_water to turn the Born term ON; the
                 dspmde tutorials toggle it to SEE the dielectric contribution.

  Ratings / B_s permeabilities are carried for parity with NF270.dat but the
  DSPM-DE law does NOT use the solution-diffusion B_s (it derives rejection
  from the pore model); they are kept so the same membrane can also be run
  under \`transport solutionDiffusion;\` for comparison.

  This file is curated DATA, aggregation under the per-source manifest; the
  cited primaries (Bowen-Mohammad-Hilal 1997, Bowen-Welfoot 2002, Deen 1987)
  are journal-published characterisation parameters, NOT a proprietary table.
\\*---------------------------------------------------------------------------*/

name           NF270_dspmde;
kind           NF;
manufacturer   "DuPont FilmTec";

A_w            1.0e-5  m/s/bar;     // same as NF270.dat
//  PROVENANCE OF THE TRANSPORT PARAMETERS -- machine-readable, because a
//  tier that changes how a number should be READ must not live only in a
//  comment.  The header says these values 'reproduce' a published
//  rejection; that makes them a FIT to a sourced target, not a vendor
//  coefficient, and the two must never be read as the same thing.
provenance     fittedToCase;
fittedAgainst  membrane10_dspmde_divalent;
intendedUse    pedagogicalCalibration;


permeabilities                       // solution-diffusion B_s (unused by DSPM-DE)
{
    NaCl       5.0e-6  m/s;
    MgSO4      5.0e-8  m/s;
    CaCl2      1.0e-6  m/s;
    glucose    8.0e-6  m/s;
}

poreModel
{
    poreRadius             6.0e-10;   // m   (0.60 nm, hydrated-radius basis)
    porosityOverThickness  5.0e6;     // 1/m (A_k/Delta_x)  Bowen-Welfoot 2002
    chargeDensity          -5;        // mol/m3, SIGNED   Bowen-Mohammad-Hilal 1997
    poreDielectric         35;        // [-]              Bowen-Welfoot 2002
}

P_max          41.4;            // bar (600 psi)
T_max          318;             // K (45 °C)
pH_min         3;
pH_max         10;
MWCO           200;              // Da (loose NF)
`,E=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane FUNCTIONAL CLASS: NF_DIVALENT_SELECTIVE
  (a nanofilter that holds sulphate and lets sodium chloride through)

  WHAT THIS RECORD IS.  A membrane a student chooses by WHAT IT DOES,
  before -- or instead of -- choosing a product.  It is NOT a product: it
  names no manufacturer and no model number, and every number in it is an
  ILLUSTRATIVE teaching assumption, not a measurement
  (\`reviewStatus illustrative;\`, announced on every run that reads it).
  A case names it where it would name an element: \`module
  NF_DIVALENT_SELECTIVE;\` with \`transport constantRejection;\` and
  \`rejection { NaCl fromRatedTest; MgSO4 fromRatedTest; }\`.

  WHAT IT DECLARES, and how each value was chosen (DEV.md 4c C189):
    * OBSERVED rejections, feed to permeate, at its own reference test --
      ONE value per salt, taken at the MIDDLE of the screening window the
      external specification gives for the class (the \`bands {}\` block
      below; a lower-bounded window "> 90 %" is read as [0.90, 1.0]).  The
      middle is a choice, recorded as one: it is the value a teaching
      profile can defend without claiming to be either end.
          NaCl   window 10-50 %   -> 30 %
          MgSO4  window > 90 %    -> 95 %
    * A water permeance A_w, a round teaching value (10 L m-2 h-1 bar-1),
      chosen by the curator so that the class element delivers about its
      reference permeate at the reference test.  No source states it.
    * The element it is deployed in, BY REFERENCE: \`element Generic-4040;\`
      (data/standards/assets/Generic-4040.dat) -- its area, leaves, leaf
      length and feed spacer are adopted, never restated, and their own
      estimates are announced as that record's.
  The INTRINSIC rejection \`constantRejection\` needs is DERIVED from the
  observed one by inverting the reference test with the module's own film
  (src/unitOperations/membrane/RatedTestInversion), never typed here.

  THE REFERENCE TEST is the conventional nanofiltration standard test
  (2,000 ppm of the salt, 4.8 bar gauge, 25 C, 15 % recovery) on the class
  element.  Its permeate flow is the class's own nominal figure, chosen with
  A_w; the run prints the engine's permeate at the test beside it.

  NOTHING PER ION, NO PORE.  A class states salt rejections; splitting a
  salt's rejection between its ions is a transport model (SDEM, DSPM-DE),
  not a datum, so only \`transport constantRejection;\` can run a class.
\\*---------------------------------------------------------------------------*/

name           NF_DIVALENT_SELECTIVE;
kind           membraneClass;
membraneType   NF;
reviewStatus   illustrative;
description    "high sulphate (divalent-salt) retention with sodium chloride passage";
application    "sulphate removal, softening of a brackish or sea water with the monovalent salt left in the permeate";
element        Generic-4040;

A_w            2.78e-6 m/s/bar;    // 10 L m-2 h-1 bar-1, illustrative

ratedTests
(
    {
        id                 naclRef;
        solute             NaCl;
        feedMassFraction   2.0e-3;
        P                  4.8 bar;
        pressureBasis      feedGauge;
        T                  298.15 K;
        recovery           0.15;
        permeateFlow       7.5 m3/d;
        permeateFlowBasis  sameTest;
        rejection          0.30;
        rejectionValueType typical;
        source             "illustrative class reference test (Choupo, DEV.md 4c C189); not a measurement";
    }
    {
        id                 mgso4Ref;
        solute             MgSO4;
        feedMassFraction   2.0e-3;
        P                  4.8 bar;
        pressureBasis      feedGauge;
        T                  298.15 K;
        recovery           0.15;
        permeateFlow       7.0 m3/d;
        permeateFlowBasis  sameTest;
        rejection          0.95;
        rejectionValueType typical;
        source             "illustrative class reference test (Choupo, DEV.md 4c C189); not a measurement";
    }
);

bands
{
    NaCl   { min 0.10; max 0.50; }
    MgSO4  { min 0.90; max 1.0;  }
    source "external specification relayed by Vitor Geraldes 2026-10-31 (DEV.md 4c C189), section 3, example screening windows -- NOT universal guarantees";
}

provenance
{
    source  "Choupo functional class, DEV.md 4c C189 slice 3 (2026-10-31): an illustrative teaching profile; the rejection windows from the external specification's section 3, the values at their middle, A_w a curator's round teaching value";
    A_w
    {
        origin  assumed;
        method  "a round teaching value consistent with the class's reference permeate";
    }
}
`,v=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane FUNCTIONAL CLASS: NF_OPEN
  (an open nanofilter: monovalent salts pass almost freely, larger and divalent solutes are partly retained)

  WHAT THIS RECORD IS.  A membrane a student chooses by WHAT IT DOES,
  before -- or instead of -- choosing a product.  It is NOT a product: it
  names no manufacturer and no model number, and every number in it is an
  ILLUSTRATIVE teaching assumption, not a measurement
  (\`reviewStatus illustrative;\`, announced on every run that reads it).
  A case names it where it would name an element: \`module NF_OPEN;\` with
  \`transport constantRejection;\` and \`rejection { NaCl fromRatedTest; }\`.

  WHAT IT DECLARES, and how each value was chosen (DEV.md 4c C189):
    * the OBSERVED rejection, feed to permeate, at its own reference test --
      ONE value, taken at the MIDDLE of the screening window the external
      specification gives for the class (\`bands {}\` below; a lower-bounded
      window "> x %" is read as [x, 100 %]).  The middle is a choice,
      recorded as one: the value a teaching profile can defend without
      claiming to be either end.
          NaCl   window 0-30 %     -> 15 %
    * a water permeance A_w, a round teaching value (15 L m-2 h-1
      bar-1), chosen by the curator so that the class element delivers about
      its reference permeate at the reference test.  No source states it.
    * the element it is deployed in, BY REFERENCE: \`element Generic-4040;\`
      (data/standards/assets/Generic-4040.dat) -- its area, leaves, leaf
      length and feed spacer are adopted, never restated, and their own
      estimates are announced as that record's.
  The INTRINSIC rejection \`constantRejection\` needs is DERIVED from the
  observed one by inverting the reference test with the module's own film
  (src/unitOperations/membrane/RatedTestInversion), never typed here.

  THE REFERENCE TEST is the conventional nanofiltration standard test (2,000 ppm NaCl, 4.8 bar gauge, 25 C, 15 % recovery) on the class element.  Its permeate
  flow is the class's own nominal figure, chosen with A_w; the run prints
  the engine's permeate at the test beside it.

  NOTHING PER ION, NO PORE.  A class states salt rejections; splitting a
  salt's rejection between its ions is a transport model (SDEM, DSPM-DE),
  not a datum, so only \`transport constantRejection;\` can run a class.
\\*---------------------------------------------------------------------------*/

name           NF_OPEN;
kind           membraneClass;
membraneType   NF;
reviewStatus   illustrative;
description    "an open nanofilter: monovalent salts pass almost freely, larger and divalent solutes are partly retained";
application    "partial demineralisation, colour or organic-matter removal with the salt left in the water";
element        Generic-4040;

A_w            4.17e-06 m/s/bar;    // 15 L m-2 h-1 bar-1, illustrative

ratedTests
(
    {
        id                 naclRef;
        solute             NaCl;
        feedMassFraction   0.002;
        P                  4.8 bar;
        pressureBasis      feedGauge;
        T                  298.15 K;
        recovery           0.15;
        permeateFlow       12 m3/d;
        permeateFlowBasis  sameTest;
        rejection          0.15;
        rejectionValueType typical;
        source             "illustrative class reference test (Choupo, DEV.md 4c C189); not a measurement";
    }
);

bands
{
    NaCl   { min 0; max 0.3; }
    source "external specification relayed by Vitor Geraldes 2026-10-31 (DEV.md 4c C189), section 3, example screening windows -- NOT universal guarantees";
}

provenance
{
    source  "Choupo functional class, DEV.md 4c C189 slice 3 (2026-10-31): an illustrative teaching profile; the rejection window from the external specification's section 3, the value at its middle, A_w a curator's round teaching value";
    A_w
    {
        origin  assumed;
        method  "a round teaching value consistent with the class's reference permeate";
    }
}
`,C=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane FUNCTIONAL CLASS: NF_TIGHT
  (a tight nanofilter: stronger salt retention, a partial desalination)

  WHAT THIS RECORD IS.  A membrane a student chooses by WHAT IT DOES,
  before -- or instead of -- choosing a product.  It is NOT a product: it
  names no manufacturer and no model number, and every number in it is an
  ILLUSTRATIVE teaching assumption, not a measurement
  (\`reviewStatus illustrative;\`, announced on every run that reads it).
  A case names it where it would name an element: \`module NF_TIGHT;\` with
  \`transport constantRejection;\` and \`rejection { NaCl fromRatedTest; }\`.

  WHAT IT DECLARES, and how each value was chosen (DEV.md 4c C189):
    * the OBSERVED rejection, feed to permeate, at its own reference test --
      ONE value, taken at the MIDDLE of the screening window the external
      specification gives for the class (\`bands {}\` below; a lower-bounded
      window "> x %" is read as [x, 100 %]).  The middle is a choice,
      recorded as one: the value a teaching profile can defend without
      claiming to be either end.
          NaCl   window 50-90 %    -> 70 %
    * a water permeance A_w, a round teaching value (7 L m-2 h-1
      bar-1), chosen by the curator so that the class element delivers about
      its reference permeate at the reference test.  No source states it.
    * the element it is deployed in, BY REFERENCE: \`element Generic-4040;\`
      (data/standards/assets/Generic-4040.dat) -- its area, leaves, leaf
      length and feed spacer are adopted, never restated, and their own
      estimates are announced as that record's.
  The INTRINSIC rejection \`constantRejection\` needs is DERIVED from the
  observed one by inverting the reference test with the module's own film
  (src/unitOperations/membrane/RatedTestInversion), never typed here.

  THE REFERENCE TEST is the conventional nanofiltration standard test (2,000 ppm NaCl, 4.8 bar gauge, 25 C, 15 % recovery) on the class element.  Its permeate
  flow is the class's own nominal figure, chosen with A_w; the run prints
  the engine's permeate at the test beside it.

  NOTHING PER ION, NO PORE.  A class states salt rejections; splitting a
  salt's rejection between its ions is a transport model (SDEM, DSPM-DE),
  not a datum, so only \`transport constantRejection;\` can run a class.
\\*---------------------------------------------------------------------------*/

name           NF_TIGHT;
kind           membraneClass;
membraneType   NF;
reviewStatus   illustrative;
description    "a tight nanofilter: stronger salt retention, a partial desalination";
application    "partial desalination, hardness and nitrate reduction where an RO permeate would be purer than needed";
element        Generic-4040;

A_w            1.94e-06 m/s/bar;    // 7 L m-2 h-1 bar-1, illustrative

ratedTests
(
    {
        id                 naclRef;
        solute             NaCl;
        feedMassFraction   0.002;
        P                  4.8 bar;
        pressureBasis      feedGauge;
        T                  298.15 K;
        recovery           0.15;
        permeateFlow       4.5 m3/d;
        permeateFlowBasis  sameTest;
        rejection          0.7;
        rejectionValueType typical;
        source             "illustrative class reference test (Choupo, DEV.md 4c C189); not a measurement";
    }
);

bands
{
    NaCl   { min 0.5; max 0.9; }
    source "external specification relayed by Vitor Geraldes 2026-10-31 (DEV.md 4c C189), section 3, example screening windows -- NOT universal guarantees";
}

provenance
{
    source  "Choupo functional class, DEV.md 4c C189 slice 3 (2026-10-31): an illustrative teaching profile; the rejection window from the external specification's section 3, the value at its middle, A_w a curator's round teaching value";
    A_w
    {
        origin  assumed;
        method  "a round teaching value consistent with the class's reference permeate";
    }
}
`,w=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: NOR PAC ring, plastic, 35 mm

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record NORPAC-plastic-35; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "NOR PAC ring, Plastic, size 35":
  a 141.8 m2/m3, void fraction 0.944,
  C_S 3.179, C_Fl 2.242, C_h 0.587, C_P,0 0.371, C_L 0.756, C_V 0.425.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              NORPAC-plastic-35;
kind              packing;
arrangement       random;

specificArea      141.8;          // m2/m3 (Table 2a)
voidFraction      0.944;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   3.179;     // loading point (Table 2a)
        CFl  2.242;     // flooding point
        Ch   0.587;     // hydraulic area, holdup
        CP0  0.371;     // dry pressure drop
        CL   0.756;     // liquid film
        CV   0.425;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row NOR PAC ring, Plastic, size 35";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,y=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: NOR PAC ring, plastic, 50 mm

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record NORPAC-plastic-50; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "NOR PAC ring, Plastic, size 50":
  a 86.8 m2/m3, void fraction 0.947,
  C_S 2.959, C_Fl 1.786, C_h 0.651, C_P,0 0.35, C_L 1.08, C_V 0.322.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              NORPAC-plastic-50;
kind              packing;
arrangement       random;

specificArea      86.8;          // m2/m3 (Table 2a)
voidFraction      0.947;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.959;     // loading point (Table 2a)
        CFl  1.786;     // flooding point
        Ch   0.651;     // hydraulic area, holdup
        CP0  0.35;     // dry pressure drop
        CL   1.08;     // liquid film
        CV   0.322;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row NOR PAC ring, Plastic, size 50";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,A=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Pall ring, metal, 25 mm, a RANDOM (dumped) packing

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  random packing under the Billet & Schultes correlation, for a column's
  \`packing { record PallRing-metal-25; model BilletSchultes; ... }\` (kind packing,
  read by src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes; design record
  docs/design/random-packings.md).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-11-25 on the page
  image, twice): Billet & Schultes, Trans IChemE 77 Part A (1999) 498-504,
  Table 2a, p. 501, row "Pall ring", "Metal", size 25 mm:
  a 223.5 m2/m3, void fraction 0.954,
  C_S 2.627, C_Fl 2.083, C_h 0.719, C_P,0 0.957, C_L 1.44, C_V 0.336.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.  The paper's
  stated accuracy is Table 3 (p. 503): 5 % loading/flooding, 6.7 % holdup,
  9.1 % pressure drop, 12.4 % absorption, 14.1 % rectification (their data).

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).
  Not Rocha-Bravo-Fair or Delft: those are models of a corrugated structured
  packing.
\\*-----------------------------------------------------------------*/

name              PallRing-metal-25;
kind              packing;
arrangement       random;

specificArea      223.5;          // m2/m3 (Table 2a)
voidFraction      0.954;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.627;     // loading point (Table 2a)
        CFl  2.083;     // flooding point
        Ch   0.719;     // hydraulic area, holdup
        CP0  0.957;     // dry pressure drop
        CL   1.44;     // liquid film
        CV   0.336;     // gas film
    }
    Onda
    {
        nominalSize             0.025;     // m, the size column of the row (25 mm)
        criticalSurfaceTension  0.075;     // N/m, steel: Bravo & Fair 1982
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Pall ring Metal 25 mm";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
    Onda { origin literature; method "nominal size: the size of the Billet-Schultes row; critical surface tension of steel: Bravo and Fair, Ind. Eng. Chem. Process Des. Dev. 21 (1982) 162, p. 163 (the 1968 Onda paper names sigma_c and does not tabulate it); the material class is read from the row's packing material"; }
}
`,_=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Pall ring, metal, 35 mm

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record PallRing-metal-35; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "Pall ring, Metal, size 35 mm":
  a 139.4 m2/m3, void fraction 0.965,
  C_S 2.629, C_Fl 1.679, C_h 0.644, C_P,0 0.967, C_L 1.012, C_V 0.341.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              PallRing-metal-35;
kind              packing;
arrangement       random;

specificArea      139.4;          // m2/m3 (Table 2a)
voidFraction      0.965;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.629;     // loading point (Table 2a)
        CFl  1.679;     // flooding point
        Ch   0.644;     // hydraulic area, holdup
        CP0  0.967;     // dry pressure drop
        CL   1.012;     // liquid film
        CV   0.341;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Pall ring, Metal, size 35 mm";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,R=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Pall ring, metal, 50 mm, a RANDOM (dumped) packing

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  random packing under the Billet & Schultes correlation, for a column's
  \`packing { record PallRing-metal-50; model BilletSchultes; ... }\` (kind packing,
  read by src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes; design record
  docs/design/random-packings.md).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-11-25 on the page
  image, twice): Billet & Schultes, Trans IChemE 77 Part A (1999) 498-504,
  Table 2a, p. 501, row "Pall ring", "Metal", size 50 mm:
  a 112.6 m2/m3, void fraction 0.951,
  C_S 2.725, C_Fl 1.58, C_h 0.784, C_P,0 0.763, C_L 1.192, C_V 0.41.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.  The paper's
  stated accuracy is Table 3 (p. 503): 5 % loading/flooding, 6.7 % holdup,
  9.1 % pressure drop, 12.4 % absorption, 14.1 % rectification (their data).

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).
  Not Rocha-Bravo-Fair or Delft: those are models of a corrugated structured
  packing.
\\*-----------------------------------------------------------------*/

name              PallRing-metal-50;
kind              packing;
arrangement       random;

specificArea      112.6;          // m2/m3 (Table 2a)
voidFraction      0.951;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.725;     // loading point (Table 2a)
        CFl  1.58;     // flooding point
        Ch   0.784;     // hydraulic area, holdup
        CP0  0.763;     // dry pressure drop
        CL   1.192;     // liquid film
        CV   0.41;     // gas film
    }
    Onda
    {
        nominalSize             0.05;     // m, the size column of the row (50 mm)
        criticalSurfaceTension  0.075;     // N/m, steel: Bravo & Fair 1982
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Pall ring Metal 50 mm";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
    Onda { origin literature; method "nominal size: the size of the Billet-Schultes row; critical surface tension of steel: Bravo and Fair, Ind. Eng. Chem. Process Des. Dev. 21 (1982) 162, p. 163 (the 1968 Onda paper names sigma_c and does not tabulate it); the material class is read from the row's packing material"; }
}
`,k=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Pall ring, plastic, 25 mm, a RANDOM (dumped) packing

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  random packing under the Billet & Schultes correlation, for a column's
  \`packing { record PallRing-plastic-25; model BilletSchultes; ... }\` (kind packing,
  read by src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes; design record
  docs/design/random-packings.md).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-11-25 on the page
  image, twice): Billet & Schultes, Trans IChemE 77 Part A (1999) 498-504,
  Table 2a, p. 501, row "Pall ring", "Plastic", size 25 mm:
  a 225.0 m2/m3, void fraction 0.887,
  C_S 2.696, C_Fl 2.064, C_h 0.528, C_P,0 0.865, C_L 0.905, C_V 0.446.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.  The paper's
  stated accuracy is Table 3 (p. 503): 5 % loading/flooding, 6.7 % holdup,
  9.1 % pressure drop, 12.4 % absorption, 14.1 % rectification (their data).

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).
  Not Rocha-Bravo-Fair or Delft: those are models of a corrugated structured
  packing.
\\*-----------------------------------------------------------------*/

name              PallRing-plastic-25;
kind              packing;
arrangement       random;

specificArea      225.0;          // m2/m3 (Table 2a)
voidFraction      0.887;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.696;     // loading point (Table 2a)
        CFl  2.064;     // flooding point
        Ch   0.528;     // hydraulic area, holdup
        CP0  0.865;     // dry pressure drop
        CL   0.905;     // liquid film
        CV   0.446;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Pall ring Plastic 25 mm";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,I=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Pall ring, plastic, 35 mm

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record PallRing-plastic-35; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "Pall ring, Plastic, size 35 mm":
  a 151.1 m2/m3, void fraction 0.906,
  C_S 2.654, C_Fl 1.742, C_h 0.718, C_P,0 0.927, C_L 0.856, C_V 0.38.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              PallRing-plastic-35;
kind              packing;
arrangement       random;

specificArea      151.1;          // m2/m3 (Table 2a)
voidFraction      0.906;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.654;     // loading point (Table 2a)
        CFl  1.742;     // flooding point
        Ch   0.718;     // hydraulic area, holdup
        CP0  0.927;     // dry pressure drop
        CL   0.856;     // liquid film
        CV   0.38;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Pall ring, Plastic, size 35 mm";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,N=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Pall ring, plastic, 50 mm, a RANDOM (dumped) packing

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  random packing under the Billet & Schultes correlation, for a column's
  \`packing { record PallRing-plastic-50; model BilletSchultes; ... }\` (kind packing,
  read by src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes; design record
  docs/design/random-packings.md).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-11-25 on the page
  image, twice): Billet & Schultes, Trans IChemE 77 Part A (1999) 498-504,
  Table 2a, p. 501, row "Pall ring", "Plastic", size 50 mm:
  a 111.1 m2/m3, void fraction 0.919,
  C_S 2.816, C_Fl 1.757, C_h 0.593, C_P,0 0.698, C_L 1.239, C_V 0.368.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.  The paper's
  stated accuracy is Table 3 (p. 503): 5 % loading/flooding, 6.7 % holdup,
  9.1 % pressure drop, 12.4 % absorption, 14.1 % rectification (their data).

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).
  Not Rocha-Bravo-Fair or Delft: those are models of a corrugated structured
  packing.
\\*-----------------------------------------------------------------*/

name              PallRing-plastic-50;
kind              packing;
arrangement       random;

specificArea      111.1;          // m2/m3 (Table 2a)
voidFraction      0.919;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.816;     // loading point (Table 2a)
        CFl  1.757;     // flooding point
        Ch   0.593;     // hydraulic area, holdup
        CP0  0.698;     // dry pressure drop
        CL   1.239;     // liquid film
        CV   0.368;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Pall ring Plastic 50 mm";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,O=`/*--------------------------------*- Choupo -----------------------*\\
  FILM KINETICS: CO2 + OH- -> HCO3-, apparent rate constant in electrolyte solutions

  WHAT THIS RECORD IS.  The second-order rate constant of CO2(aq) + OH- -> HCO3- as a
  function of temperature and of the ions present, for a column's
  \`kinetics { record PohoreckiMoniuk1988-CO2-OH; }\` under \`interface reactiveFilm;\`
  (src/unitOperations/separation/packed/ReactiveFilmInterface.cpp; Theory Guide
  sec:reactiveFilmColumn).  The constant is APPARENT, on CONCENTRATIONS (the activity
  effects are folded into eq 33), so the film's rate is k c_CO2 c_OH (1 - Q_a/K).

  SOURCE, read on the page images 2026-12-15: R. Pohorecki and W. Moniuk, Kinetics of
  reaction between carbon dioxide and hydroxyl ions in aqueous electrolyte solutions,
  Chem. Eng. Sci. 43 (1988) 1677-1684, p. 1682-1683:
    eq (34)   log10 k_OH^inf = 11.916 - 2382/T            (m3/(kmol s), T in K)
    eq (33)   log10 (k_OH / k_OH^inf) = sum_ion b_ion I_ion
    I_ion = (1/2) c_ion z_ion^2, kmol/m3 (the ion's own share of the ionic strength).
  Table 6 (p. 1682), b_ion in m3/kmol: K+ 0.220, Na+ 0.120, Li+ -0.050; OH- 0.220,
  CO3-- 0.085, Br- -0.217, Cl- -0.061, NO3- -0.082, SO4-- -0.006.

  WHAT IS NOT HERE, ON PURPOSE.  The paper prints no b for HCO3-.  The record carries none;
  the unit refuses a bulk in which an ion with no b holds more than 0.1 % of the ionic
  strength, unless the case states a value (with its reason) under \`kinetics { b { } }\`.
  This record is a PAPER's correlation and is NOT adjusted: Tontiwachwuthikul et al. (1992,
  p. 382) used the earlier form log10 k = 11.895 - 2382/T of the same authors (1976), about
  5 % lower.

  CHECK ROWS (\`checks\`).  Table 5 (p. 1682): the k_OH the paper MEASURED at 20 C (laminar
  jet) in 26 mixed solutions (the scan prints 26 rows), with the solution's ions in kmol/m3
  (a normality N of a salt is its equivalents per m3: Na2CO3 0.970 N = 0.485 kmol/m3).  The
  engine's report evaluates eq (33)-(34) on every row and prints the deviation and the AAD:
  the correlation is a regression of these very rows (the paper's Fig. 5), so the rows
  hold the engine's EVALUATION of the equations against the paper's scatter (AAD 15 %, the
  worst row -41 to +48 %); they are not a test of the physics.  \`tolerance\` is the log10
  band that contains every printed row.
\\*-----------------------------------------------------------------*/

name              PohoreckiMoniuk1988-CO2-OH;
kind              filmKinetics;
reaction          "CO2aq + OH- -> HCO3-";

A                 11.916;       // eq (34), log10 k_inf with k in m3/(kmol s)
B                 2382;         // K, eq (34)
b                 // m3/kmol, Table 6 (p. 1682); the ion names are the species records'
{
    K     0.220;
    Na    0.120;
    Li   -0.050;
    OH    0.220;
    CO3   0.085;
    Br   -0.217;
    Cl   -0.061;
    NO3  -0.082;
    SO4  -0.006;
}

z                 // valence |z| of each ion in the table (the I_ion weight; Table 6's b+ and b- columns)
{
    K 1;  Na 1;  Li 1;  OH 1;  CO3 2;  Br 1;  Cl 1;  NO3 1;  SO4 2;
}

validity { T (288.15 313.15); note "the laminar-jet measurements are at 20 C (Table 5); eq (34) is the same authors' fit of the infinite-dilution constant over their temperature range, which the page does not state"; }

checks
{
    T          293.15;      // K, Table 5 heading "20 C"
    tolerance  0.20;        // log10 units
    kUnit      "m3/(kmol s)";
    rows
    (
        { k 1.319e+04; ions { Na 1.918; OH 0.948; CO3 0.485; } }
        { k 1.911e+04; ions { Na 2.942; OH 1.918; CO3 0.512; } }
        { k 2.816e+04; ions { Na 3.92; OH 2.92; CO3 0.5; } }
        { k 3.088e+04; ions { Na 4.028; OH 1.612; CO3 1.208; } }
        { k 3.273e+04; ions { Na 4.055; OH 0.955; CO3 1.55; } }
        { k 1.105e+04; ions { Na 2.896; OH 0.931; Cl 1.965; } }
        { k 1.104e+04; ions { Na 2.68; OH 1.68; Cl 1; } }
        { k 9910; ions { Na 2.833; OH 0.965; NO3 1.868; } }
        { k 9960; ions { Na 2.722; OH 1.823; NO3 0.899; } }
        { k 1.551e+04; ions { Na 3.08; OH 0.98; SO4 1.05; } }
        { k 1.319e+04; ions { Na 2.739; OH 1.767; SO4 0.486; } }
        { k 1.56e+04; ions { K 2.882; OH 0.857; Cl 2.025; } }
        { k 1.473e+04; ions { K 2.773; OH 1.753; Cl 1.02; } }
        { k 1.461e+04; ions { K 2.946; OH 0.818; NO3 2.128; } }
        { k 1.766e+04; ions { K 2.781; OH 1.707; NO3 1.074; } }
        { k 1.862e+04; ions { K 2.704; OH 1.725; NO3 0.979; } }
        { k 1.021e+04; ions { K 1.476; OH 0.806; SO4 0.335; } }
        { k 1.471e+04; ions { K 2.097; OH 1.713; SO4 0.192; } }
        { k 1.644e+04; ions { K 2.81; OH 0.86; Br 1.95; } }
        { k 1.572e+04; ions { K 1.923; OH 0.833; Br 1.09; } }
        { k 2.067e+04; ions { K 3.43; OH 1.03; CO3 1.2; } }
        { k 2.365e+04; ions { K 2.84; OH 1.72; CO3 0.56; } }
        { k 1.244e+04; ions { K 0.967; OH 0.967; Na 1.278; SO4 0.639; } }
        { k 1.426e+04; ions { Na 2.275; OH 2.275; K 0.74; Br 0.74; } }
        { k 1.714e+04; ions { Na 2.13; OH 2.13; K 1.12; CO3 0.56; } }
        { k 9240; ions { Li 1.5; OH 1.5; K 1.055; Cl 1.055; } }
    );
}

provenance
{
    source  "R. Pohorecki, W. Moniuk, Chem. Eng. Sci. 43 (1988) 1677-1684, eq (33)-(34) p. 1682-1683, Table 6 p. 1682, Table 5 p. 1682";
    A  { origin literature; method "eq (34), p. 1683"; }
    B  { origin literature; method "eq (34), p. 1683"; }
    b  { origin literature; method "Table 6, p. 1682; b of HCO3- is not printed and is absent"; }
    checks { origin literature; method "Table 5, p. 1682, read on the page image; ion concentrations derived from the printed normalities"; }
}
`,D=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Raschig ring, ceramic, 25 mm, a RANDOM (dumped) packing

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  random packing under the Billet & Schultes correlation, for a column's
  \`packing { record Raschig-ceramic-25; model BilletSchultes; ... }\` (kind packing,
  read by src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes; design record
  docs/design/random-packings.md).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-11-25 on the page
  image, twice): Billet & Schultes, Trans IChemE 77 Part A (1999) 498-504,
  Table 2a, p. 501, row "Raschig ring", "Ceramic", size 25 mm:
  a 190.0 m2/m3, void fraction 0.68,
  C_S 2.454, C_Fl 1.899, C_h 0.577, C_P,0 1.329, C_L 1.361, C_V 0.412.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.  The paper's
  stated accuracy is Table 3 (p. 503): 5 % loading/flooding, 6.7 % holdup,
  9.1 % pressure drop, 12.4 % absorption, 14.1 % rectification (their data).

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).
  Not Rocha-Bravo-Fair or Delft: those are models of a corrugated structured
  packing.
\\*-----------------------------------------------------------------*/

name              Raschig-ceramic-25;
kind              packing;
arrangement       random;

specificArea      190.0;          // m2/m3 (Table 2a)
voidFraction      0.68;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   2.454;     // loading point (Table 2a)
        CFl  1.899;     // flooding point
        Ch   0.577;     // hydraulic area, holdup
        CP0  1.329;     // dry pressure drop
        CL   1.361;     // liquid film
        CV   0.412;     // gas film
    }
    Onda
    {
        nominalSize             0.025;     // m, the size column of the row (25 mm)
        criticalSurfaceTension  0.061;     // N/m, ceramic: Bravo & Fair 1982
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Raschig ring Ceramic 25 mm";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
    Onda { origin literature; method "nominal size: the size of the Billet-Schultes row; critical surface tension of ceramic: Bravo and Fair, Ind. Eng. Chem. Process Des. Dev. 21 (1982) 162, p. 163 (the 1968 Onda paper names sigma_c and does not tabulate it); the material class is read from the row's packing material"; }
}
`,P=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Raschig Super-Ring, metal, No. 0.3

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record RaschigSuperRing-metal-No0.3; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "Raschig Super-Ring, Metal, size 0.3":
  a 315 m2/m3, void fraction 0.96,
  C_S 3.56, C_Fl 2.34, C_h 0.75, C_P,0 0.76, C_L 1.5, C_V 0.45.
  This is the size Wang (2015, Table 5.2) calls RSR#0.3: 15 mm, 96 %, 315 m2/m3.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WANG'S MIXING-POINT DENSITIES.  Wang, PhD dissertation, UT Austin (2015), Table 5.3,
  p. 82: M_kL and M_kG of this packing (1/m3), for \`filmCoefficients Wang;\` under
  \`model BilletSchultes;\` (Theory Guide sec:packing-wang-films).  Wang back-calculated them
  from her own k_L and k_G measurements of this packing, so they are in-sample for those data.

  WHAT IT SERVES.  \`model BilletSchultes;\` (hydraulics and mass transfer), and with
  \`filmCoefficients Wang;\` Wang's films on Billet-Schultes' hydraulics and area.  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              RaschigSuperRing-metal-No0.3;
kind              packing;
arrangement       random;

specificArea      315;          // m2/m3 (Table 2a)
voidFraction      0.96;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   3.56;     // loading point (Table 2a)
        CFl  2.34;     // flooding point
        Ch   0.75;     // hydraulic area, holdup
        CP0  0.76;     // dry pressure drop
        CL   1.5;     // liquid film
        CV   0.45;     // gas film
    }
    Wang
    {
        MkL  2.44e6;     // 1/m3, mixing-point density for k_L (Wang 2015 Table 5.3, p. 82)
        MkG  4.33e6;     // 1/m3, mixing-point density for k_G (Wang 2015 Table 5.3, p. 82)
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Raschig Super-Ring, Metal, size 0.3";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    Wang { origin literature; method "Wang 2015 Table 5.3 (p. 82), M_kL and M_kG of the packing, back-calculated by Wang from her own k_L and k_G data (in-sample for them)"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,M=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Raschig Super-Ring, metal, No. 0.5

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record RaschigSuperRing-metal-No0.5; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "Raschig Super-Ring, Metal, size 0.5":
  a 250 m2/m3, void fraction 0.975,
  C_S 3.35, C_Fl 2.2, C_h 0.62, C_P,0 0.78, C_L 1.45, C_V 0.43.
  This is the size Wang (2015, Table 5.2) calls RSR#0.5: 20 mm, 97 % (0.975 here), 250 m2/m3.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WANG'S MIXING-POINT DENSITIES.  Wang, PhD dissertation, UT Austin (2015), Table 5.3,
  p. 82: M_kL and M_kG of this packing (1/m3), for \`filmCoefficients Wang;\` under
  \`model BilletSchultes;\` (Theory Guide sec:packing-wang-films).  Wang back-calculated them
  from her own k_L and k_G measurements of this packing, so they are in-sample for those data.

  WHAT IT SERVES.  \`model BilletSchultes;\` (hydraulics and mass transfer), and with
  \`filmCoefficients Wang;\` Wang's films on Billet-Schultes' hydraulics and area.  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              RaschigSuperRing-metal-No0.5;
kind              packing;
arrangement       random;

specificArea      250;          // m2/m3 (Table 2a)
voidFraction      0.975;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   3.35;     // loading point (Table 2a)
        CFl  2.2;     // flooding point
        Ch   0.62;     // hydraulic area, holdup
        CP0  0.78;     // dry pressure drop
        CL   1.45;     // liquid film
        CV   0.43;     // gas film
    }
    Wang
    {
        MkL  0.47e6;     // 1/m3, mixing-point density for k_L (Wang 2015 Table 5.3, p. 82)
        MkG  0.56e6;     // 1/m3, mixing-point density for k_G (Wang 2015 Table 5.3, p. 82)
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Raschig Super-Ring, Metal, size 0.5";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    Wang { origin literature; method "Wang 2015 Table 5.3 (p. 82), M_kL and M_kG of the packing, back-calculated by Wang from her own k_L and k_G data (in-sample for them)"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,F=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Raschig Super-Ring, metal, No. 1

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record RaschigSuperRing-metal-No1; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "Raschig Super-Ring, Metal, size 1":
  a 160 m2/m3, void fraction 0.98,
  C_S 3.491, C_Fl 2.2, C_h 0.75, C_P,0 0.5, C_L 1.29, C_V 0.44.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              RaschigSuperRing-metal-No1;
kind              packing;
arrangement       random;

specificArea      160;          // m2/m3 (Table 2a)
voidFraction      0.98;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   3.491;     // loading point (Table 2a)
        CFl  2.2;     // flooding point
        Ch   0.75;     // hydraulic area, holdup
        CP0  0.5;     // dry pressure drop
        CL   1.29;     // liquid film
        CV   0.44;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Raschig Super-Ring, Metal, size 1";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,H=`/*--------------------------------*- Choupo -----------------------*\\
  PACKING: Raschig Super-Ring, metal, No. 2

  WHAT THIS RECORD IS.  The nominal geometry and the six constants of one
  packing under the Billet & Schultes correlation, for a column's
  \`packing { record RaschigSuperRing-metal-No2; model BilletSchultes; ... }\` (kind packing, read by
  src/unitOperations/distillation/PackingRecord.cpp; Theory Guide
  sec:packing-record and sec:billetSchultes).

  EVERY VALUE, AND WHERE IT WAS READ (primary read 2026-12-15 on the page
  image of p. 501, and the text layer agrees): Billet & Schultes, Trans IChemE 77
  Part A (1999) 498-504, Table 2a, row "Raschig Super-Ring, Metal, size 2":
  a 97.6 m2/m3, void fraction 0.985,
  C_S 3.326, C_Fl 2.096, C_h 0.72, C_P,0 0.464, C_L 1.323, C_V 0.4.

  IN-SAMPLE.  The authors fitted the six constants to their own database
  (over 3500 points, 70 packings, p. 498): every number here is a value of
  that fit, so this packing cannot be a held-out test of the law.

  WHAT IT SERVES.  \`model BilletSchultes;\` only (hydraulics and mass transfer).  Not Onda (no nominal size or critical surface
  tension is stated) and not Rocha-Bravo-Fair or Delft.
\\*-----------------------------------------------------------------*/

name              RaschigSuperRing-metal-No2;
kind              packing;
arrangement       random;

specificArea      97.6;          // m2/m3 (Table 2a)
voidFraction      0.985;          // (Table 2a)

correlations
{
    BilletSchultes
    {
        CS   3.326;     // loading point (Table 2a)
        CFl  2.096;     // flooding point
        Ch   0.72;     // hydraulic area, holdup
        CP0  0.464;     // dry pressure drop
        CL   1.323;     // liquid film
        CV   0.4;     // gas film
    }
}

provenance
{
    source  "R. Billet, M. Schultes, Prediction of mass transfer columns with dumped and arranged packings: updated summary of the calculation method of Billet and Schultes, Trans IChemE 77 Part A (1999) 498-504, Table 2a, p. 501, row Raschig Super-Ring, Metal, size 2";
    specificArea  { origin literature; method "Table 2a (p. 501), a"; }
    voidFraction  { origin literature; method "Table 2a (p. 501), eps"; }
    BilletSchultes { origin literature; method "Table 2a (p. 501), columns C_S, C_Fl, C_h, C_P,0, C_L, C_V of the row"; }
}
`,B=`/*---------------------------------------------------------------------------*\\
  Choupo electrolyte catalogue --- ION-EXCHANGE RESIN (nameplate).

  SAC_Na --- a Strong-Acid Cation exchange resin in the SODIUM form, the
  workhorse of household / industrial water softening (sulfonated
  polystyrene-DVB, e.g. Dowex/Amberlite/Purolite SAC grades).

  This is the resin NOUN (resolved BY EXACT NAME, like materials/ and
  membranes/): it names the fixed exchanger (X), the Gaines-Thomas convention
  it equilibrates under (so the engine reads exchange.dat for the half-reaction
  selectivities), and its CAPACITY in the two bases a vendor quotes:

    CEC      [eq/L bed]      --- per litre of settled bed (the volumetric
                                nameplate used to size a contactor); the engine
                                converts to eq/kg WATER through the water/resin
                                loading of the contact (announced).
    CEC_dry  [eq/kg dry]     --- the intrinsic exchange capacity per kg of dry
                                resin (the material property, basis-independent).
    rho_bulk [kg/m3]         --- settled-bed bulk density (ties the two bases:
                                CEC ~ CEC_dry * rho_dry-fraction).

  form        the ionic form as shipped/regenerated (Na for a softener: every
              site starts loaded with Na, released eq-for-eq as hardness binds).
  T_max       the manufacturer's maximum service temperature.

  Nameplate values (textbook representatives, NOT a specific product datasheet
  --- a real selection reads the vendor's certificate):
  source "Wachinski, Ion Exchange Treatment for Water (2017), Ch. 2-3;
          Helfferich, Ion Exchange (1962, Dover reprint) --- SAC nameplate".
\\*---------------------------------------------------------------------------*/

name        SAC_Na;
kind        ionExchangeResin;
exchanger   X;
convention  GainesThomas;

CEC         2.0  eq/L;       // total exchange capacity, per litre of settled bed
CEC_dry     4.4  eq/kg;      // intrinsic capacity, per kg of dry resin
rho_bulk    800  kg/m3;      // settled-bed bulk density

form        Na;             // shipped / regenerated in the sodium form
T_max       333  K;          // ~60 C service ceiling

source      "Wachinski 2017; Helfferich 1962 (textbook nameplate)";
`,L=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane MODULE: Sterlitech SEPA CF laboratory flat-sheet crossflow cell

  WHAT THIS RECORD IS.  A laboratory cell that takes ANY flat-sheet coupon:
  the case declares the membrane beside it (\`module SEPA_CF; membrane
  <name>;\`) and this record supplies the cell -- the coupon's active area,
  the slot it sits in, the installed channel height, and the body's limits.
  A flat cell has ONE membrane face over the channel (the coupon lies on
  the permeate carrier; a steel lid closes the channel), so the engine
  takes the channel width as activeArea / channel length and says so; a
  spiral leaf has two.  The channel LENGTH is not stored: it is
  activeArea / slotWidth, derived where it is used.

  SOURCE OF THE FACTS (numbers transcribed; no prose):
      Sterlitech Corporation, SEPA CF Cell Assembly & Operation Manual,
      https://media.sterlitech.com/media/wysiwyg/Manual_SS_Sepa_CF.pdf,
      retrieved 2026-09-15 (no revision date printed).
    Table 1 (manual p. 1): membrane active area 140 cm2 (22 in2); hold-up
      volume 70 ml; maximum pressure 69 bar (1000 psig), 316SS cell body;
      maximum temperature 177 C (350 F), 316SS body; slot depth 1.09 mm
      (0.075 in); slot width 95.3 mm (3.75 in); pH range membrane
      dependent; crossflow velocity variable.
    Table 2 (manual p. 12): upper temperature limits -- 316SS cell 177 C,
      feed spacer (PP) 82 C, permeate carrier (PP) 82 C.
    Table 3 (manual p. 13): feed spacers (PP) 17, 31, 47 and 65 mil, plus a
      47 mil parallel spacer; shims 2, 5, 10, 15, 25 mil.
    Section 5.1 (manual p. 12): spiral-wound spacer channels are usually
      run at 0.1-0.5 m/s crossflow.

  THE CHANNEL HEIGHT IS THE USER'S STACK.  The slot is 1.09 mm deep and is
  shimmed down to the installed feed spacer, so the operating channel is
  the spacer the user chose plus shims -- not a fact of the cell.  The
  0.787 mm (31 mil) below, the second-thinnest spacer Sterlitech ships, is
  an EDUCATED DEFAULT marked \`origin estimated; reviewStatus unverified;\`,
  as is the spacer porosity; the engine announces both on every run.  The
  slot depth is stored beside it as the MEASURED cell fact.

  THE BINDING TEMPERATURE LIMIT is the polypropylene feed spacer's 82 C
  (Table 2), not the steel body's 177 C -- the spacer is in the channel on
  every run.  No pH band (membrane dependent), no feed-flow limit and no
  rated test: a cell has none.
\\*---------------------------------------------------------------------------*/

name           SEPA_CF;
kind           membraneModule;
manufacturer   "Sterlitech Corporation";
format         flatSheetCell;      // spiralWound | flatSheetCell -- the case declares \`membrane\` beside \`module\`

activeArea     140 cm2;            // 22 in2 (manual Table 1)
slotDepth      1.09 mm;            // 0.075 in (manual Table 1) -- the MEASURED cell fact
slotWidth      95.3 mm;            // 3.75 in (manual Table 1); channel length = activeArea / slotWidth, derived in the engine
channelHeight  0.787 mm;           // 31 mil installed spacer -- ESTIMATE, see provenance
spacerPorosity 0.90;               // ESTIMATE, see provenance
holdUpVolume   70 ml;              // manual Table 1

//  The feed spacers Sterlitech ships (manual Table 3), in metres:
//  17, 31, 47 and 65 mil.  A user's channel is one of these plus shims.
availableSpacers ( 0.4318e-3  0.7874e-3  1.1938e-3  1.651e-3 );

limits
{
    P_max         69 bar;          // 1000 psig, 316SS cell body (Table 1)
    T_max         355.15 K;        // 82 C: the PP feed spacer / permeate carrier (Table 2) -- binding; the 316SS body allows 177 C
}

provenance
{
    source  "Sterlitech Corporation, SEPA CF Cell Assembly & Operation Manual, https://media.sterlitech.com/media/wysiwyg/Manual_SS_Sepa_CF.pdf, retrieved 2026-09-15";

    channelHeight
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "the SEPA CF channel height is the installed feed spacer plus shims (the 1.09 mm slot is shimmed down to it); 31 mil (0.787 mm) is one of the four spacers Sterlitech ships (manual Table 3); to be verified for your own shim/spacer stack";
    }
    spacerPorosity
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "0.90 is typical for commercial diamond feed spacers; to be verified by weighing a spacer coupon: porosity = 1 - m/(rho_PP * A * h)";
    }
}
`,W=`/*--------------------------------*- Choupo -*-----------------------*\\
  Material: Stainless steel 304 (AISI 304 / UNS S30400, 18Cr-8Ni austenitic)

  Costing + construction-limits record: F_M feeds the Turton costing
  pass (Guthrie's bare-module form); sigma_y / maxT / maxP bound the design envelope;
  thermalConductivity is the HX wall-conduction value.

  Sources
    F_M 2.34                 Turton et al., "Analysis, Synthesis and
                             Design of Chemical Processes", 4th ed.,
                             Appendix A (also flagged inline below).
    density 8000 kg/m3,
    thermalConductivity 16.2 W/(m K)
                             handbook-typical austenitic-stainless
                             values; primary re-citation pending
                             (IST review).
    sigma_y 138 MPa, maxT 870 K, maxP 100 bar
                             allowable-stress / service envelope of
                             pressure-vessel-code lineage; primary
                             re-citation pending (IST review).
\\*---------------------------------------------------------------------------*/

name      SS304;
kind           constructionMaterial;
density   8000;
F_M       2.34;      // Turton 4th ed. Appendix A
sigma_y   138;
maxT      870;
maxP      100;
thermalConductivity 16.2;  // W/(m·K)  (typical, for HX wall conduction)
`,x=`/*--------------------------------*- Choupo -*-----------------------*\\
  Material: Stainless steel 316 (AISI 316 / UNS S31600,
  18Cr-10Ni-2Mo austenitic -- the Mo grade, better chloride resistance)

  Costing + construction-limits record: F_M feeds the Turton costing
  pass (Guthrie's bare-module form); sigma_y / maxT / maxP bound the design envelope;
  thermalConductivity is the HX wall-conduction value.

  Sources
    F_M 3.05                 Turton et al., "Analysis, Synthesis and
                             Design of Chemical Processes", 4th ed.,
                             Appendix A (also flagged inline below).
    density 8000 kg/m3,
    thermalConductivity 16.3 W/(m K)
                             handbook-typical austenitic-stainless
                             values; primary re-citation pending
                             (IST review).
    sigma_y 138 MPa, maxT 925 K, maxP 100 bar
                             allowable-stress / service envelope of
                             pressure-vessel-code lineage; primary
                             re-citation pending (IST review).
\\*---------------------------------------------------------------------------*/

name      SS316;
kind           constructionMaterial;
density   8000;
F_M       3.05;      // Turton 4th ed. Appendix A
sigma_y   138;
maxT      925;
maxP      100;
thermalConductivity 16.3;  // W/(m·K)  (typical, for HX wall conduction)
`,V=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane MODULE: DuPont FilmTec SW30HR-380 element
  (the 8-inch x 40-inch seawater reverse-osmosis element)

  WHAT THIS RECORD IS.  The hardware the SW30HR membrane
  (data/standards/assets/SW30HR.dat, kind RO -- transport only) is wound
  into: active area, feed-channel geometry, the manufacturer's limits and
  the standard test the data sheet quotes.  \`module SW30HR-380;\` in a case.

  SOURCE OF THE FACTS (numbers transcribed; no prose):
      DuPont FilmTec SW30HR-380 Element Product Data Sheet,
      Form No. 45-D00971-en, Rev. 7, January 2026.
    Typical properties row: active area 380 ft2 (35 m2); feed spacer
      thickness 28 mil; permeate flow 6,900 gpd (26 m3/d); stabilized
      salt rejection 99.7 %, minimum 99.65 % -- at 32,000 ppm NaCl, 5 ppm
      boron, 800 psi (55 bar), 77 F (25 C), pH 8, 8 % recovery.
    Element dimensions: A 40.0 in (1,016 mm), B 7.9 in (201 mm),
      C 1.125 in ID (29 mm).
    Suggested operating conditions: max temperature 113 F (45 C); max
      pressure 1,200 psi (83 bar); max pressure drop 15 psi (1.0 bar) per
      element, 50 psi (3.5 bar) per pressure vessel; pH 2-11 continuous,
      1-13 short-term cleaning; SDI 5; free chlorine < 0.1 ppm.
    NOT stated on this sheet: a maximum feed flow (no limit declared below).

  THE SPACER IS A DATA-SHEET FACT HERE (28 mil), unlike on the NF270-4040
  sheet, so since 2026-10-24 (C146) the channel is the spacer RECORD the
  element names (\`feedSpacer Spacer-28mil;\`): its thickness is the sheet's,
  its porosity and filament diameter are announced estimates there, and its
  hydraulic diameter is Schock & Miquel's Eq. (17) -- no longer the inline
  channelHeight / spacerPorosity pair, whose 2 h eps is not that diameter.
  The leaf length is NOT stated and carries an EDUCATED value, marked
  \`origin estimated; reviewStatus unverified;\` with a note saying how to
  verify it (Vitor Geraldes, 2026-09-15); the engine announces it, and the
  spacer's two estimates, on every run that reads this record.

  The rated test is VERIFIABLE: bin/curate/check_membrane_modules.py runs
  this element at the sheet's conditions and prints the engine's permeate
  flow and rejection beside the sheet's, as a measurement, never tuned.
\\*---------------------------------------------------------------------------*/

name           SW30HR-380;
kind           membraneModule;
manufacturer   "DuPont FilmTec";
membrane       SW30HR;             // the membrane record this element is wound with
format         spiralWound;        // spiralWound | flatSheetCell

activeArea     35 m2;              // 380 ft2 (data sheet)
feedSpacer     Spacer-28mil;       // the channel: 28 mil thickness (data sheet), assets/Spacer-28mil.dat
leafLength     0.95 m;             // ESTIMATE, see provenance (element A = 1,016 mm incl. end caps)

limits
{
    P_max         83 bar;          // 1,200 psi, maximum operating pressure
    T_max         318.15 K;        // 45 C (113 F), maximum operating temperature
    dP_max        1.0 bar;         // 15 psi per element (3.5 bar per vessel of >= 4)
    pH_min        2;               // continuous operation
    pH_max        11;
}

ratedTest
{
    solute            NaCl;
    feedMassFraction  32.0e-3;     // 32,000 ppm NaCl (+ 5 ppm boron, not modelled)
    P                 55 bar;      // 800 psi applied
    pressureBasis     feedGauge;   // the sheet: "800 psi (55 bar)", no "absolute" -- a data sheet's
                                   // applied pressure is gauge unless it says otherwise (DEV.md C189)
    T                 298.15 K;    // 77 F (25 C), pH 8
    recovery          0.08;
    permeateFlow      26 m3/d;     // 6,900 gpd
    rejection         0.997;       // stabilized 99.7 % (minimum 99.65 %)
}

provenance
{
    source  "DuPont FilmTec SW30HR-380 Element Product Data Sheet, Form No. 45-D00971-en, Rev. 7, January 2026";

    leafLength
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "element length 1.016 m (dimension A) per the data sheet includes the end caps; the leaf length is not published; to be verified against the element's leaf dimensions (unroll one)";
    }
}
`,q=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane: SW30HR-style high-rejection seawater RO
  (DuPont FilmTec SW30HR-380 archetype)

  A thin-film composite polyamide RO membrane for seawater
  desalination.  The values below are representative of the
  manufacturer-published envelope for clean-water permeance and
  NaCl rejection at standard test conditions (32 g/L NaCl,
  55 bar, 25 °C, 8 % recovery): observed NaCl rejection ≈ 99.7 %,
  water flux ≈ 14 LMH per bar of effective driving pressure.

  Solution-diffusion permeabilities (v0.26 transport model):
     A_w (water)  ≈ 1.0 × 10⁻⁶  m / (s · bar)
                   = 3.6 × 10⁻³  m / (h · bar)
                   = 14 L / (m² · h · bar)     (a.k.a. LMH/bar)

     B_s (NaCl)   ≈ 2.0 × 10⁻⁸  m / s          (m/s in the form
                                                  J_s = B_s · Δc
                                                  with Δc in kmol/m³)

  These numbers reproduce ~99 % observed rejection in
  membrane01_RO_NaCl_seawater within the standard concentration-
  polarization film model.  For research-grade modelling against a
  specific element, replace these values with regression fits to
  your own test-loop data.

  Source (named public document):
     DuPont Water Solutions, FilmTec SW30HR-380 Product Data Sheet
     (public).  Standard test conditions there: 32 000 ppm NaCl,
     55 bar (800 psi), 25 °C, pH 8, 8 % recovery — minimum salt
     rejection 99.60 %, stabilized 99.70 %.  A_w / B_s below are
     Choupo solution-diffusion fits reproducing that envelope,
     NOT vendor-tabulated coefficients.
\\*---------------------------------------------------------------------------*/

name           SW30HR;
kind           RO;
manufacturer   "DuPont FilmTec";

A_w            1.0e-6  m/s/bar;
//  PROVENANCE OF THE TRANSPORT PARAMETERS -- machine-readable, because a
//  tier that changes how a number should be READ must not live only in a
//  comment.  The header says these values 'reproduce' a published
//  rejection; that makes them a FIT to a sourced target, not a vendor
//  coefficient, and the two must never be read as the same thing.
provenance     fittedToCase;
fittedAgainst  membrane01_RO_NaCl_seawater;
intendedUse    pedagogicalCalibration;

permeabilities
{
    NaCl       2.0e-8  m/s;
    MgSO4      1.0e-9  m/s;     // essentially fully rejected
    glucose    5.0e-10 m/s;     // way below MWCO --- rejected
}

P_max          82.7;            // bar (1200 psi)
T_max          318;             // K (45 °C)
pH_min         2;
pH_max         11;
MWCO           100;              // Da (RO --- nominal "tight")
`,G=`/*--------------------------------*- Choupo -*-----------------------*\\
  Membrane FUNCTIONAL CLASS: SWRO
  (a seawater reverse-osmosis membrane)

  WHAT THIS RECORD IS.  A membrane a student chooses by WHAT IT DOES,
  before -- or instead of -- choosing a product.  It is NOT a product: it
  names no manufacturer and no model number, and every number in it is an
  ILLUSTRATIVE teaching assumption, not a measurement
  (\`reviewStatus illustrative;\`, announced on every run that reads it).
  A case names it where it would name an element: \`module SWRO;\` with
  \`transport constantRejection;\` and \`rejection { NaCl fromRatedTest; }\`.

  WHAT IT DECLARES, and how each value was chosen (DEV.md 4c C189):
    * the OBSERVED rejection, feed to permeate, at its own reference test --
      ONE value, taken at the MIDDLE of the screening window the external
      specification gives for the class (\`bands {}\` below; a lower-bounded
      window "> x %" is read as [x, 100 %]).  The middle is a choice,
      recorded as one: the value a teaching profile can defend without
      claiming to be either end.
          NaCl   window > 99.5 %   -> 99.75 %
    * a water permeance A_w, a round teaching value (1.1 L m-2 h-1
      bar-1), chosen by the curator so that the class element delivers about
      its reference permeate at the reference test.  No source states it.
    * the element it is deployed in, BY REFERENCE: \`element Generic-4040;\`
      (data/standards/assets/Generic-4040.dat) -- its area, leaves, leaf
      length and feed spacer are adopted, never restated, and their own
      estimates are announced as that record's.
  The INTRINSIC rejection \`constantRejection\` needs is DERIVED from the
  observed one by inverting the reference test with the module's own film
  (src/unitOperations/membrane/RatedTestInversion), never typed here.

  THE REFERENCE TEST is the conventional seawater RO standard test (32,000 ppm NaCl, 55 bar gauge, 25 C, 8 % recovery) on the class element.  Its permeate
  flow is the class's own nominal figure, chosen with A_w; the run prints
  the engine's permeate at the test beside it.

  NOTHING PER ION, NO PORE.  A class states salt rejections; splitting a
  salt's rejection between its ions is a transport model (SDEM, DSPM-DE),
  not a datum, so only \`transport constantRejection;\` can run a class.
\\*---------------------------------------------------------------------------*/

name           SWRO;
kind           membraneClass;
membraneType   RO;
reviewStatus   illustrative;
description    "a seawater reverse-osmosis membrane";
application    "seawater desalination";
element        Generic-4040;

A_w            3.06e-07 m/s/bar;    // 1.1 L m-2 h-1 bar-1, illustrative

ratedTests
(
    {
        id                 naclRef;
        solute             NaCl;
        feedMassFraction   0.032;
        P                  55 bar;
        pressureBasis      feedGauge;
        T                  298.15 K;
        recovery           0.08;
        permeateFlow       5 m3/d;
        permeateFlowBasis  sameTest;
        rejection          0.9975;
        rejectionValueType typical;
        source             "illustrative class reference test (Choupo, DEV.md 4c C189); not a measurement";
    }
);

bands
{
    NaCl   { min 0.995; max 1; }
    source "external specification relayed by Vitor Geraldes 2026-10-31 (DEV.md 4c C189), section 3, example screening windows -- NOT universal guarantees";
}

provenance
{
    source  "Choupo functional class, DEV.md 4c C189 slice 3 (2026-10-31): an illustrative teaching profile; the rejection window from the external specification's section 3, the value at its middle, A_w a curator's round teaching value";
    A_w
    {
        origin  assumed;
        method  "a round teaching value consistent with the class's reference permeate";
    }
}
`,U=`/*--------------------------------*- Choupo -*-----------------------*\\
  FEED SPACER: Desal RO, as characterised by Schock & Miquel (1987)

  WHAT THIS RECORD IS.  The feed-channel net of a spiral-wound element
  (kind feedSpacer): its thickness, which IS the channel height (p. 341,
  "the assumption is made that the effective channel height is equal to
  the spacer thickness"), its filament diameter and its porosity, plus the
  two correlations the paper fits for spacer-filled channels.  An element
  record names it with \`feedSpacer SchockMiquel-DesalRO;\`.

  SOURCE (PRIMARY, READ 2026-10-24 from the paper itself -- numbers
  transcribed; the paper is Elsevier copyright and is NOT in the tree):
      G. Schock, A. Miquel, Mass transfer and pressure loss in spiral
      wound modules, Desalination 64 (1987) 339-352.
  Tab. 1, p. 343, "geometrical data of different feed spacers", row
  "Desal RO":  h_SP 0.82 mm,  d_F 0.41 mm,  l_M 2.7 mm,  eps 0.88,
  S_V,SP 9.8 1/mm,  d_h 0.97 mm.
  On the correlations: it is in Fig. 6 (friction) but not among the Fig. 9 mass-transfer spacers; Eq. (30) is attached on the paper's statement that it holds 'independently of the type of spacer and membrane' (p. 347).

  WHAT IS STORED AND WHAT IS DERIVED.  The record stores h_SP, d_F and the
  paper's porosity.  The engine DERIVES S_V,SP = 4/d_F (Eq. 23) and
  d_h = 4 eps / (2/h + (1 - eps) S_V,SP) (Eq. 17); bin/curate/
  check_spiral_array.py holds both to the Tab. 1 columns (9.8 1/mm,
  0.97 mm) within their printed rounding.  The mesh length l_M = 2.7 mm is
  NOT a key: with the filament it would compute the porosity a second time
  (Eqs. 20-22 give 0.8807 against the table's 0.88), and the
  paper's own d_h column follows from the TABLE's porosity, which is
  therefore the one stored; the gate holds the mesh route to it.

  NO VISCOSITY CORRECTION.  The paper evaluates every dimensionless number
  on "average bulk physical properties" and assumes the concentration
  dependence "to be insignificant" (p. 340); it gives no wall-viscosity
  term, and none is applied.
\\*---------------------------------------------------------------------------*/

name              SchockMiquel-DesalRO;
kind              feedSpacer;
manufacturer      "Desal RO (characterised by Schock & Miquel 1987)";

thickness         0.82 mm;          // h_SP, Tab. 1
filamentDiameter  0.41 mm;         // d_F,  Tab. 1
porosity          0.88;             // eps,  Tab. 1

//  THE CORRELATIONS, AS DATA (Schock & Miquel 1987, primary read).  The
//  case selects one by naming its model in its own massTransfer /
//  pressureDrop block; the coefficients and the window come from here.
//      Re = rho v d_h / eta (Eq. 5),  v = V / (b h eps) (Eqs. 11-12),
//      Sc = nu / D (Eq. 8),  Sh = k d_h / D (Eq. 7),
//      lambda = 2 dp d_h / (rho v^2 l) (Eq. 6).
massTransfer
{
    model    SchockMiquel;            // Sh = a Re^b Sc^c
    a        0.065;                   // Eq. (30), p. 347
    b        0.875;
    c        0.25;
    validity { Re ( 100 1000 ); }     // the Reynolds axis of Fig. 9 (p. 348)
}
pressureDrop
{
    model    SchockMiquel;            // lambda = a Re^-b
    a        6.23;                    // Eq. (24), p. 345
    b        0.3;
    validity { Re ( 100 1000 ); }     // "only be valid in the tested flow regime, i.e. 100<Re<1000" (p. 345)
}

provenance
{
    source  "G. Schock, A. Miquel, Mass transfer and pressure loss in spiral wound modules, Desalination 64 (1987) 339-352";
    licence "facts transcribed from a copyrighted paper and cited per value; the paper itself is not redistributed";
    thickness        { origin literature; method "Tab. 1, p. 343, h_SP (primary read 2026-10-24)"; }
    filamentDiameter { origin literature; method "Tab. 1, p. 343, d_F (primary read 2026-10-24)"; }
    porosity         { origin literature; method "Tab. 1, p. 343, eps (primary read 2026-10-24)"; }
    massTransfer     { origin literature; method "Eq. (30), p. 347; window: Fig. 9's Reynolds axis, p. 348 (primary read 2026-10-24)"; }
    pressureDrop     { origin literature; method "Eq. (24) and its stated window 100 < Re < 1000, p. 345 (primary read 2026-10-24)"; }
}
`,z=`/*--------------------------------*- Choupo -*-----------------------*\\
  FEED SPACER: Desal UF, as characterised by Schock & Miquel (1987)

  WHAT THIS RECORD IS.  The feed-channel net of a spiral-wound element
  (kind feedSpacer): its thickness, which IS the channel height (p. 341,
  "the assumption is made that the effective channel height is equal to
  the spacer thickness"), its filament diameter and its porosity, plus the
  two correlations the paper fits for spacer-filled channels.  An element
  record names it with \`feedSpacer SchockMiquel-DesalUF;\`.

  SOURCE (PRIMARY, READ 2026-10-24 from the paper itself -- numbers
  transcribed; the paper is Elsevier copyright and is NOT in the tree):
      G. Schock, A. Miquel, Mass transfer and pressure loss in spiral
      wound modules, Desalination 64 (1987) 339-352.
  Tab. 1, p. 343, "geometrical data of different feed spacers", row
  "Desal UF":  h_SP 1.51 mm,  d_F 0.755 mm,  l_M 3.1 mm,  eps 0.81,
  S_V,SP 5.3 1/mm,  d_h 1.39 mm.
  On the correlations: it is in Fig. 6 (friction) but not among the Fig. 9 mass-transfer spacers; Eq. (30) is attached on the paper's statement that it holds 'independently of the type of spacer and membrane' (p. 347).

  WHAT IS STORED AND WHAT IS DERIVED.  The record stores h_SP, d_F and the
  paper's porosity.  The engine DERIVES S_V,SP = 4/d_F (Eq. 23) and
  d_h = 4 eps / (2/h + (1 - eps) S_V,SP) (Eq. 17); bin/curate/
  check_spiral_array.py holds both to the Tab. 1 columns (5.3 1/mm,
  1.39 mm) within their printed rounding.  The mesh length l_M = 3.1 mm is
  NOT a key: with the filament it would compute the porosity a second time
  (Eqs. 20-22 give 0.8087 against the table's 0.81), and the
  paper's own d_h column follows from the TABLE's porosity, which is
  therefore the one stored; the gate holds the mesh route to it.

  NO VISCOSITY CORRECTION.  The paper evaluates every dimensionless number
  on "average bulk physical properties" and assumes the concentration
  dependence "to be insignificant" (p. 340); it gives no wall-viscosity
  term, and none is applied.
\\*---------------------------------------------------------------------------*/

name              SchockMiquel-DesalUF;
kind              feedSpacer;
manufacturer      "Desal UF (characterised by Schock & Miquel 1987)";

thickness         1.51 mm;          // h_SP, Tab. 1
filamentDiameter  0.755 mm;         // d_F,  Tab. 1
porosity          0.81;             // eps,  Tab. 1

//  THE CORRELATIONS, AS DATA (Schock & Miquel 1987, primary read).  The
//  case selects one by naming its model in its own massTransfer /
//  pressureDrop block; the coefficients and the window come from here.
//      Re = rho v d_h / eta (Eq. 5),  v = V / (b h eps) (Eqs. 11-12),
//      Sc = nu / D (Eq. 8),  Sh = k d_h / D (Eq. 7),
//      lambda = 2 dp d_h / (rho v^2 l) (Eq. 6).
massTransfer
{
    model    SchockMiquel;            // Sh = a Re^b Sc^c
    a        0.065;                   // Eq. (30), p. 347
    b        0.875;
    c        0.25;
    validity { Re ( 100 1000 ); }     // the Reynolds axis of Fig. 9 (p. 348)
}
pressureDrop
{
    model    SchockMiquel;            // lambda = a Re^-b
    a        6.23;                    // Eq. (24), p. 345
    b        0.3;
    validity { Re ( 100 1000 ); }     // "only be valid in the tested flow regime, i.e. 100<Re<1000" (p. 345)
}

provenance
{
    source  "G. Schock, A. Miquel, Mass transfer and pressure loss in spiral wound modules, Desalination 64 (1987) 339-352";
    licence "facts transcribed from a copyrighted paper and cited per value; the paper itself is not redistributed";
    thickness        { origin literature; method "Tab. 1, p. 343, h_SP (primary read 2026-10-24)"; }
    filamentDiameter { origin literature; method "Tab. 1, p. 343, d_F (primary read 2026-10-24)"; }
    porosity         { origin literature; method "Tab. 1, p. 343, eps (primary read 2026-10-24)"; }
    massTransfer     { origin literature; method "Eq. (30), p. 347; window: Fig. 9's Reynolds axis, p. 348 (primary read 2026-10-24)"; }
    pressureDrop     { origin literature; method "Eq. (24) and its stated window 100 < Re < 1000, p. 345 (primary read 2026-10-24)"; }
}
`,K=`/*--------------------------------*- Choupo -*-----------------------*\\
  FEED SPACER: FilmTec FT30, as characterised by Schock & Miquel (1987)

  WHAT THIS RECORD IS.  The feed-channel net of a spiral-wound element
  (kind feedSpacer): its thickness, which IS the channel height (p. 341,
  "the assumption is made that the effective channel height is equal to
  the spacer thickness"), its filament diameter and its porosity, plus the
  two correlations the paper fits for spacer-filled channels.  An element
  record names it with \`feedSpacer SchockMiquel-FilmTecFT30;\`.

  SOURCE (PRIMARY, READ 2026-10-24 from the paper itself -- numbers
  transcribed; the paper is Elsevier copyright and is NOT in the tree):
      G. Schock, A. Miquel, Mass transfer and pressure loss in spiral
      wound modules, Desalination 64 (1987) 339-352.
  Tab. 1, p. 343, "geometrical data of different feed spacers", row
  "FilmTec FT30":  h_SP 0.77 mm,  d_F 0.385 mm,  l_M 2.8 mm,  eps 0.89,
  S_V,SP 10.4 1/mm,  d_h 0.95 mm.
  On the correlations: it is the spacer extracted from the FilmTec FT30 SW2540 element of Tab. 3 (p. 344), on which the spiral-element friction of Fig. 5 was measured.

  WHAT IS STORED AND WHAT IS DERIVED.  The record stores h_SP, d_F and the
  paper's porosity.  The engine DERIVES S_V,SP = 4/d_F (Eq. 23) and
  d_h = 4 eps / (2/h + (1 - eps) S_V,SP) (Eq. 17); bin/curate/
  check_spiral_array.py holds both to the Tab. 1 columns (10.4 1/mm,
  0.95 mm) within their printed rounding.  The mesh length l_M = 2.8 mm is
  NOT a key: with the filament it would compute the porosity a second time
  (Eqs. 20-22 give 0.8920 against the table's 0.89), and the
  paper's own d_h column follows from the TABLE's porosity, which is
  therefore the one stored; the gate holds the mesh route to it.

  NO VISCOSITY CORRECTION.  The paper evaluates every dimensionless number
  on "average bulk physical properties" and assumes the concentration
  dependence "to be insignificant" (p. 340); it gives no wall-viscosity
  term, and none is applied.
\\*---------------------------------------------------------------------------*/

name              SchockMiquel-FilmTecFT30;
kind              feedSpacer;
manufacturer      "FilmTec FT30 (characterised by Schock & Miquel 1987)";

thickness         0.77 mm;          // h_SP, Tab. 1
filamentDiameter  0.385 mm;         // d_F,  Tab. 1
porosity          0.89;             // eps,  Tab. 1

//  THE CORRELATIONS, AS DATA (Schock & Miquel 1987, primary read).  The
//  case selects one by naming its model in its own massTransfer /
//  pressureDrop block; the coefficients and the window come from here.
//      Re = rho v d_h / eta (Eq. 5),  v = V / (b h eps) (Eqs. 11-12),
//      Sc = nu / D (Eq. 8),  Sh = k d_h / D (Eq. 7),
//      lambda = 2 dp d_h / (rho v^2 l) (Eq. 6).
massTransfer
{
    model    SchockMiquel;            // Sh = a Re^b Sc^c
    a        0.065;                   // Eq. (30), p. 347
    b        0.875;
    c        0.25;
    validity { Re ( 100 1000 ); }     // the Reynolds axis of Fig. 9 (p. 348)
}
pressureDrop
{
    model    SchockMiquel;            // lambda = a Re^-b
    a        6.23;                    // Eq. (24), p. 345
    b        0.3;
    validity { Re ( 100 1000 ); }     // "only be valid in the tested flow regime, i.e. 100<Re<1000" (p. 345)
}

provenance
{
    source  "G. Schock, A. Miquel, Mass transfer and pressure loss in spiral wound modules, Desalination 64 (1987) 339-352";
    licence "facts transcribed from a copyrighted paper and cited per value; the paper itself is not redistributed";
    thickness        { origin literature; method "Tab. 1, p. 343, h_SP (primary read 2026-10-24)"; }
    filamentDiameter { origin literature; method "Tab. 1, p. 343, d_F (primary read 2026-10-24)"; }
    porosity         { origin literature; method "Tab. 1, p. 343, eps (primary read 2026-10-24)"; }
    massTransfer     { origin literature; method "Eq. (30), p. 347; window: Fig. 9's Reynolds axis, p. 348 (primary read 2026-10-24)"; }
    pressureDrop     { origin literature; method "Eq. (24) and its stated window 100 < Re < 1000, p. 345 (primary read 2026-10-24)"; }
}
`,j=`/*--------------------------------*- Choupo -*-----------------------*\\
  FEED SPACER: Naltex 1228, as characterised by Schock & Miquel (1987)

  WHAT THIS RECORD IS.  The feed-channel net of a spiral-wound element
  (kind feedSpacer): its thickness, which IS the channel height (p. 341,
  "the assumption is made that the effective channel height is equal to
  the spacer thickness"), its filament diameter and its porosity, plus the
  two correlations the paper fits for spacer-filled channels.  An element
  record names it with \`feedSpacer SchockMiquel-Naltex1228;\`.

  SOURCE (PRIMARY, READ 2026-10-24 from the paper itself -- numbers
  transcribed; the paper is Elsevier copyright and is NOT in the tree):
      G. Schock, A. Miquel, Mass transfer and pressure loss in spiral
      wound modules, Desalination 64 (1987) 339-352.
  Tab. 1, p. 343, "geometrical data of different feed spacers", row
  "Naltex 1228":  h_SP 0.75 mm,  d_F 0.375 mm,  l_M 3.0 mm,  eps 0.9,
  S_V,SP 10.7 1/mm,  d_h 0.96 mm.
  On the correlations: it is NOT among the spacers of Fig. 6 (friction) or Fig. 9 (mass transfer); the correlations are attached on the paper's statement that Eq. (24) describes 'all types of feed spacers' of known geometry (p. 345) and that Eq. (30) holds 'independently of the type of spacer' (p. 347).

  WHAT IS STORED AND WHAT IS DERIVED.  The record stores h_SP, d_F and the
  paper's porosity.  The engine DERIVES S_V,SP = 4/d_F (Eq. 23) and
  d_h = 4 eps / (2/h + (1 - eps) S_V,SP) (Eq. 17); bin/curate/
  check_spiral_array.py holds both to the Tab. 1 columns (10.7 1/mm,
  0.96 mm) within their printed rounding.  The mesh length l_M = 3.0 mm is
  NOT a key: with the filament it would compute the porosity a second time
  (Eqs. 20-22 give 0.9018 against the table's 0.9), and the
  paper's own d_h column follows from the TABLE's porosity, which is
  therefore the one stored; the gate holds the mesh route to it.

  NO VISCOSITY CORRECTION.  The paper evaluates every dimensionless number
  on "average bulk physical properties" and assumes the concentration
  dependence "to be insignificant" (p. 340); it gives no wall-viscosity
  term, and none is applied.
\\*---------------------------------------------------------------------------*/

name              SchockMiquel-Naltex1228;
kind              feedSpacer;
manufacturer      "Naltex 1228 (characterised by Schock & Miquel 1987)";

thickness         0.75 mm;          // h_SP, Tab. 1
filamentDiameter  0.375 mm;         // d_F,  Tab. 1
porosity          0.9;             // eps,  Tab. 1

//  THE CORRELATIONS, AS DATA (Schock & Miquel 1987, primary read).  The
//  case selects one by naming its model in its own massTransfer /
//  pressureDrop block; the coefficients and the window come from here.
//      Re = rho v d_h / eta (Eq. 5),  v = V / (b h eps) (Eqs. 11-12),
//      Sc = nu / D (Eq. 8),  Sh = k d_h / D (Eq. 7),
//      lambda = 2 dp d_h / (rho v^2 l) (Eq. 6).
massTransfer
{
    model    SchockMiquel;            // Sh = a Re^b Sc^c
    a        0.065;                   // Eq. (30), p. 347
    b        0.875;
    c        0.25;
    validity { Re ( 100 1000 ); }     // the Reynolds axis of Fig. 9 (p. 348)
}
pressureDrop
{
    model    SchockMiquel;            // lambda = a Re^-b
    a        6.23;                    // Eq. (24), p. 345
    b        0.3;
    validity { Re ( 100 1000 ); }     // "only be valid in the tested flow regime, i.e. 100<Re<1000" (p. 345)
}

provenance
{
    source  "G. Schock, A. Miquel, Mass transfer and pressure loss in spiral wound modules, Desalination 64 (1987) 339-352";
    licence "facts transcribed from a copyrighted paper and cited per value; the paper itself is not redistributed";
    thickness        { origin literature; method "Tab. 1, p. 343, h_SP (primary read 2026-10-24)"; }
    filamentDiameter { origin literature; method "Tab. 1, p. 343, d_F (primary read 2026-10-24)"; }
    porosity         { origin literature; method "Tab. 1, p. 343, eps (primary read 2026-10-24)"; }
    massTransfer     { origin literature; method "Eq. (30), p. 347; window: Fig. 9's Reynolds axis, p. 348 (primary read 2026-10-24)"; }
    pressureDrop     { origin literature; method "Eq. (24) and its stated window 100 < Re < 1000, p. 345 (primary read 2026-10-24)"; }
}
`,Y=`/*--------------------------------*- Choupo -*-----------------------*\\
  FEED SPACER: Toray PEC-1000, as characterised by Schock & Miquel (1987)

  WHAT THIS RECORD IS.  The feed-channel net of a spiral-wound element
  (kind feedSpacer): its thickness, which IS the channel height (p. 341,
  "the assumption is made that the effective channel height is equal to
  the spacer thickness"), its filament diameter and its porosity, plus the
  two correlations the paper fits for spacer-filled channels.  An element
  record names it with \`feedSpacer SchockMiquel-TorayPEC1000;\`.

  SOURCE (PRIMARY, READ 2026-10-24 from the paper itself -- numbers
  transcribed; the paper is Elsevier copyright and is NOT in the tree):
      G. Schock, A. Miquel, Mass transfer and pressure loss in spiral
      wound modules, Desalination 64 (1987) 339-352.
  Tab. 1, p. 343, "geometrical data of different feed spacers", row
  "Toray PEC-1000":  h_SP 0.54 mm,  d_F 0.27 mm,  l_M 2.3 mm,  eps 0.91,
  S_V,SP 14.8 1/mm,  d_h 0.72 mm.
  On the correlations: its feed spacer is the one photographed in Fig. 2 (p. 342).

  WHAT IS STORED AND WHAT IS DERIVED.  The record stores h_SP, d_F and the
  paper's porosity.  The engine DERIVES S_V,SP = 4/d_F (Eq. 23) and
  d_h = 4 eps / (2/h + (1 - eps) S_V,SP) (Eq. 17); bin/curate/
  check_spiral_array.py holds both to the Tab. 1 columns (14.8 1/mm,
  0.72 mm) within their printed rounding.  The mesh length l_M = 2.3 mm is
  NOT a key: with the filament it would compute the porosity a second time
  (Eqs. 20-22 give 0.9078 against the table's 0.91), and the
  paper's own d_h column follows from the TABLE's porosity, which is
  therefore the one stored; the gate holds the mesh route to it.

  NO VISCOSITY CORRECTION.  The paper evaluates every dimensionless number
  on "average bulk physical properties" and assumes the concentration
  dependence "to be insignificant" (p. 340); it gives no wall-viscosity
  term, and none is applied.
\\*---------------------------------------------------------------------------*/

name              SchockMiquel-TorayPEC1000;
kind              feedSpacer;
manufacturer      "Toray PEC-1000 (characterised by Schock & Miquel 1987)";

thickness         0.54 mm;          // h_SP, Tab. 1
filamentDiameter  0.27 mm;         // d_F,  Tab. 1
porosity          0.91;             // eps,  Tab. 1

//  THE CORRELATIONS, AS DATA (Schock & Miquel 1987, primary read).  The
//  case selects one by naming its model in its own massTransfer /
//  pressureDrop block; the coefficients and the window come from here.
//      Re = rho v d_h / eta (Eq. 5),  v = V / (b h eps) (Eqs. 11-12),
//      Sc = nu / D (Eq. 8),  Sh = k d_h / D (Eq. 7),
//      lambda = 2 dp d_h / (rho v^2 l) (Eq. 6).
massTransfer
{
    model    SchockMiquel;            // Sh = a Re^b Sc^c
    a        0.065;                   // Eq. (30), p. 347
    b        0.875;
    c        0.25;
    validity { Re ( 100 1000 ); }     // the Reynolds axis of Fig. 9 (p. 348)
}
pressureDrop
{
    model    SchockMiquel;            // lambda = a Re^-b
    a        6.23;                    // Eq. (24), p. 345
    b        0.3;
    validity { Re ( 100 1000 ); }     // "only be valid in the tested flow regime, i.e. 100<Re<1000" (p. 345)
}

provenance
{
    source  "G. Schock, A. Miquel, Mass transfer and pressure loss in spiral wound modules, Desalination 64 (1987) 339-352";
    licence "facts transcribed from a copyrighted paper and cited per value; the paper itself is not redistributed";
    thickness        { origin literature; method "Tab. 1, p. 343, h_SP (primary read 2026-10-24)"; }
    filamentDiameter { origin literature; method "Tab. 1, p. 343, d_F (primary read 2026-10-24)"; }
    porosity         { origin literature; method "Tab. 1, p. 343, eps (primary read 2026-10-24)"; }
    massTransfer     { origin literature; method "Eq. (30), p. 347; window: Fig. 9's Reynolds axis, p. 348 (primary read 2026-10-24)"; }
    pressureDrop     { origin literature; method "Eq. (24) and its stated window 100 < Re < 1000, p. 345 (primary read 2026-10-24)"; }
}
`,X=`/*--------------------------------*- Choupo -*-----------------------*\\
  FEED SPACER: a 28 mil diamond feed spacer (the thickness DuPont states
  for the SW30HR-380 element)

  WHAT THIS RECORD IS.  The feed spacer named by data/standards/assets/
  SW30HR-380.dat.  Of its geometry the data sheet states ONE number, the
  thickness: "Feed Spacer Thickness 28 mil" (DuPont FilmTec SW30HR-380
  Element Product Data Sheet, Form No. 45-D00971-en, Rev. 7, January 2026,
  Typical Properties).  28 mil = 0.7112 mm.

  WHAT IS ESTIMATED, AND FROM WHAT.  The porosity and the filament
  diameter are not on the sheet.  Each is an EDUCATED value, marked
  \`origin estimated; reviewStatus unverified;\` with a note saying how to
  verify it, and announced on every run that reads this record:
    * filamentDiameter = h/2 = 0.3556 mm: Schock & Miquel (1987) take the
      filament diameter as half the spacer thickness and judge that
      "sufficient for feed spacer materials" (p. 346); every feed spacer of
      their Tab. 1 has d_F = h_SP / 2 exactly;
    * porosity 0.90: inside the band 0.88-0.91 that Tab. 1 reports for the
      four RO-range spacers of 0.54-0.82 mm.
  With them, Eq. (17) gives d_h = 0.9144 mm.

  THE CORRELATIONS are Schock & Miquel's (Eqs. 24 and 30), carried with
  their window; that they apply to THIS spacer is the paper's claim of
  generality (pp. 345, 347), not a measurement on it.
\\*---------------------------------------------------------------------------*/

name              Spacer-28mil;
kind              feedSpacer;
manufacturer      "generic 28 mil diamond feed spacer";

thickness         0.7112 mm;       // 28 mil (data sheet)
filamentDiameter  0.3556 mm;       // ESTIMATE, see provenance
porosity          0.90;            // ESTIMATE, see provenance

//  THE CORRELATIONS, AS DATA (Schock & Miquel 1987, primary read).  The
//  case selects one by naming its model in its own massTransfer /
//  pressureDrop block; the coefficients and the window come from here.
//      Re = rho v d_h / eta (Eq. 5),  v = V / (b h eps) (Eqs. 11-12),
//      Sc = nu / D (Eq. 8),  Sh = k d_h / D (Eq. 7),
//      lambda = 2 dp d_h / (rho v^2 l) (Eq. 6).
massTransfer
{
    model    SchockMiquel;            // Sh = a Re^b Sc^c
    a        0.065;                   // Eq. (30), p. 347
    b        0.875;
    c        0.25;
    validity { Re ( 100 1000 ); }     // the Reynolds axis of Fig. 9 (p. 348)
}
pressureDrop
{
    model    SchockMiquel;            // lambda = a Re^-b
    a        6.23;                    // Eq. (24), p. 345
    b        0.3;
    validity { Re ( 100 1000 ); }     // "only be valid in the tested flow regime, i.e. 100<Re<1000" (p. 345)
}

provenance
{
    source  "DuPont FilmTec SW30HR-380 Element Product Data Sheet, Form No. 45-D00971-en, Rev. 7, January 2026 (the thickness); G. Schock, A. Miquel, Mass transfer and pressure loss in spiral wound modules, Desalination 64 (1987) 339-352 (the estimates' basis and the correlations)";
    thickness        { origin literature; method "data sheet, Typical Properties: Feed Spacer Thickness 28 mil"; }
    filamentDiameter
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "half the spacer thickness, Schock & Miquel's own assumption for feed spacers (Desalination 64 (1987) p. 346; every Tab. 1 spacer has d_F = h_SP/2); to be verified by measuring the filaments of an unrolled leaf's spacer under a microscope, as the paper did";
    }
    porosity
    {
        origin        estimated;
        reviewStatus  unverified;
        notes         "0.90 lies in the 0.88-0.91 band Schock & Miquel's Tab. 1 reports for RO feed spacers of 0.54-0.82 mm; to be verified by weighing a spacer coupon: porosity = 1 - (m/rho_PP)/(l b h), their Eq. (19)";
    }
    massTransfer     { origin literature; method "Schock & Miquel Eq. (30), p. 347, applied on its stated generality (primary read 2026-10-24)"; }
    pressureDrop     { origin literature; method "Schock & Miquel Eq. (24), 100 < Re < 1000, p. 345, applied on its stated generality (primary read 2026-10-24)"; }
}
`,J=`/*--------------------------------*- Choupo -*-----------------------*\\
  PACKING: Sulzer BX, a corrugated wire-gauze structured packing

  WHAT THIS RECORD IS.  The NOMINAL geometry of one structured packing, as
  its source printed it, for a column's \`packing { record SulzerBX; ... }\`
  (kind packing, read by src/unitOperations/distillation/PackingRecord.cpp;
  Theory Guide sec:packing-record).  What a column measures on its own
  installed bed is the CASE's (\`installed {}\`), never this record's.

  EVERY VALUE, AND WHERE IT WAS READ (primary reads 2026-11-14):
    specificArea 492 m2/m3, voidFraction 0.90, corrugationSide 0.009 m:
        Rocha, Bravo & Fair, Ind. Eng. Chem. Res. 32 (1993) 641, Table IV
        (p. 649, "Test Equipment and Packings for Distillation Tests");
        the same area and void fraction in Rocha, Bravo & Fair, Ind. Eng.
        Chem. Res. 35 (1996) 1660, Table 1 (p. 1661).
    corrugationAngle 60 deg from the horizontal: 1996 Table 1, note a
        ("All packings listed have a corrugation angle with the horizontal
        of 45 deg except Sulzer BX, which has a 60 deg angle").
    surface gauze: 1996 p. 1665 ("except for Sulzer BX where eq 14 was used
        for a_e"; "For the gauze surfaces (Sulzer BX)").  1993 Table IV's
        footnote gives the material of the test packings as 316 SS.

  WHAT IT SERVES.  Rocha-Bravo-Fair in full: the area of a gauze surface is
  their Eq 14, which carries no per-packing constant, so the record needs no
  \`correlations {}\` block.  It does NOT serve the Delft model: the source
  prints no corrugation base, crimp height or element height, and the column
  refuses Delft on this record naming them.
\\*---------------------------------------------------------------------------*/

name              SulzerBX;
kind              packing;
arrangement       structured;

specificArea      492;          // m2/m3, nominal (1993 Table IV; 1996 Table 1)
voidFraction      0.90;         // (1993 Table IV; 1996 Table 1)
corrugationAngle  60;           // deg from the horizontal (1996 Table 1, note a)
corrugationSide   0.009 m;      // S (1993 Table IV)
surface           gauze;        // (1996 p. 1665)

provenance
{
    source  "J. A. Rocha, J. L. Bravo, J. R. Fair, Distillation columns containing structured packings: a comprehensive model for their performance. 1. Hydraulic models, Ind. Eng. Chem. Res. 32 (1993) 641-651, Table IV, p. 649; 2. Mass-transfer model, Ind. Eng. Chem. Res. 35 (1996) 1660-1667, Table 1, p. 1661, and p. 1665";
    specificArea     { origin literature; method "1993 Table IV (p. 649) and 1996 Table 1 (p. 1661), both 492 m2/m3"; }
    voidFraction     { origin literature; method "1993 Table IV (p. 649) and 1996 Table 1 (p. 1661), both 0.90"; }
    corrugationAngle { origin literature; method "1996 Table 1, note a (p. 1661): 60 deg from the horizontal"; }
    corrugationSide  { origin literature; method "1993 Table IV (p. 649): S = 0.009 m"; }
    surface          { origin literature; method "1996 p. 1665: the gauze surface of Sulzer BX, area by Eq 14"; }
}
`,Z=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorbent: Activated carbon (BPL)

  What this IS: the INTRINSIC identity of one adsorbent material -- name,
  material class and packed bulk density.  Nothing pair-dependent lives here:
  the per-species adsorption equilibria are (adsorbent x adsorbate) PAIR data
  and live one record per pair under
      data/standards/parameters/adsorption/equilibria/activatedCarbon/
  (migrated there 1:1 on 2026-07-12, numbers unchanged; the engine REFUSES a
  file that still embeds an isotherms block, and
  bin/curate/check_adsorption_tree.py gates the layout).  A species with no
  record in that catalogue adsorbs nothing -> reports fully to the raffinate.
\\*-----------------------------------------------------------------------------*/

kind adsorbent;
adsorbent
{
    name        activatedCarbon;
    type        "activated carbon (microporous)";
    rho_bulk    480;            // kg/m3 packed bulk density
}

provenance
{
    identity { origin literature; method "material class + packed bulk density: Yang, Gas Separation by Adsorption Processes (1987/1997) -- representative BPL-carbon value"; }
}
`,Q=`/*--------------------------------*- Choupo -*-----------------------*\\
  Material: Aluminium (wrought, commercially-pure 1xxx-class typical)

  Costing + construction-limits record: F_M feeds the Turton costing
  pass (Guthrie's bare-module form); sigma_y / maxT / maxP bound the design envelope;
  thermalConductivity is the HX wall-conduction value.

  Sources
    F_M 1.50                 Guthrie material-factor lineage (same family
                             as carbonSteel F_M 1.00 and the SS304/SS316
                             Turton 4th ed. Appendix A factors in this
                             folder); primary re-citation pending
                             (IST review).
    density 2700 kg/m3,
    thermalConductivity 205 W/(m K)
                             handbook-typical values for commercially
                             pure aluminium; primary re-citation pending
                             (IST review).
    sigma_y 80 MPa, maxT 500 K, maxP 50 bar
                             conservative service envelope for aluminium
                             process equipment; primary re-citation
                             pending (IST review).
\\*---------------------------------------------------------------------------*/

name      aluminium;
kind           constructionMaterial;
density   2700;
F_M       1.50;
sigma_y   80;
maxT      500;
maxP      50;
thermalConductivity 205;  // W/(m·K)  (typical, for HX wall conduction)
`,$=`/*--------------------------------*- Choupo -*-----------------------*\\
  Material: Carbon Steel (ASME SA-516 Gr. 70)  — baseline reference.

  PROVENANCE: THESE SIX NUMBERS ARE UNSOURCED DESIGN ASSERTIONS (AP6,
  2026-08-05).  Stated plainly because the record's own title names a code
  — ASME SA-516 Gr. 70 — and \`sigma_y 140 MPa @ 250 °C\` therefore READS as a
  code-derived allowable.  It may equally be a round engineering assertion;
  nothing here could tell you which, and all three sibling asset records
  carry a source block while this one did not.

  That matters more than for a peripheral record: carbonSteel is the
  REFERENCE material against which every costing \`F_M\` is normalised, so
  \`F_M 1.00\` is a definition rather than a measurement, while the other five
  are physical claims about a real alloy.

  A CITATION WAS DELIBERATELY NOT INVENTED.  Writing a plausible ASME clause
  would convert "unsourced" into "falsely sourced", and no reader and no gate
  can detect the second.  A visible gap is strictly better than an invisible
  falsehood — the same rule applied to the eighteen uncited species records
  the same day.

  CURATION REMEDY: replace this block with the code edition, table and year
  each value comes from (Sec. II Part D for the allowable stress), or keep
  this note if they are to remain teaching assertions.  Until then the
  numbers are usable and UNVERIFIED, and that is now said rather than
  implied.
\\*---------------------------------------------------------------------------*/

name      carbonSteel;
kind           constructionMaterial;
density   7850;      // kg/m³
F_M       1.00;      // Guthrie/Turton material factor (reference)
sigma_y   140;       // MPa  allowable stress @ 250 °C
maxT      700;       // K
maxP      100;       // bar  (typical pressure-vessel rating)
thermalConductivity 50;  // W/(m·K)  (typical, for HX wall conduction)
`,ee=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorbent: Zeolite 13X

  What this IS: the INTRINSIC identity of one adsorbent material -- name,
  material class and packed bulk density.  Nothing pair-dependent lives here:
  the per-species adsorption equilibria are (adsorbent x adsorbate) PAIR data
  and live one record per pair under
      data/standards/parameters/adsorption/equilibria/zeolite13X/
  (migrated there 1:1 on 2026-07-12, numbers unchanged; the engine REFUSES a
  file that still embeds an isotherms block, and
  bin/curate/check_adsorption_tree.py gates the layout).  A species with no
  record in that catalogue adsorbs nothing -> reports fully to the raffinate.
\\*-----------------------------------------------------------------------------*/

kind adsorbent;
adsorbent
{
    name        zeolite13X;
    type        "zeolite (Na-exchanged FAU)";
    rho_bulk    640;            // kg/m3 packed bulk density
}

provenance
{
    identity { origin literature; method "material class + packed bulk density: Yang, Gas Separation by Adsorption Processes (1987/1997) -- representative 13X value"; }
}
`,ne=`/*--------------------------------*- Choupo -*--------------------------------*\\
  Adsorbent: Zeolite 5A

  What this IS: the INTRINSIC identity of one adsorbent material -- name,
  material class and packed bulk density.  Nothing pair-dependent lives here:
  the per-species adsorption equilibria are (adsorbent x adsorbate) PAIR data
  and live one record per pair under
      data/standards/parameters/adsorption/equilibria/zeolite5A/
  (migrated there 1:1 on 2026-07-12, numbers unchanged; the engine REFUSES a
  file that still embeds an isotherms block, and
  bin/curate/check_adsorption_tree.py gates the layout).  A species with no
  record in that catalogue adsorbs nothing -> reports fully to the raffinate.
\\*-----------------------------------------------------------------------------*/

kind adsorbent;
adsorbent
{
    name        zeolite5A;
    type        "zeolite (Ca-exchanged LTA)";
    rho_bulk    700;            // kg/m3 packed bulk density
}

provenance
{
    identity { origin literature; method "material class + packed bulk density: Ruthven, Principles of Adsorption and Adsorption Processes (Wiley, 1984) -- representative 5A value"; }
}
`;export{o as $,P as A,M as B,F as C,H as D,B as E,L as F,W as G,i as H,x as I,V as J,q as K,G as L,U as M,z as N,K as O,j as P,Y as Q,X as R,r as S,J as T,Z as U,Q as V,$ as W,ee as X,ne as Y,s as Z,e as _,n as a,l as a0,c as a1,h as b,d as c,m as d,p as e,u as f,f as g,g as h,b as i,T as j,S as k,a as l,E as m,v as n,C as o,w as p,y as q,A as r,_ as s,R as t,k as u,I as v,t as w,N as x,O as y,D as z};
