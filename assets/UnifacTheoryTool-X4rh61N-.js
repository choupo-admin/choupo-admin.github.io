import{iQ as E,hE as e,bs as ee,bz as O,f as oe,bm as Te,bq as de,T as ce,aq as ye,d as Ce,bw as f,jr as Ne,gV as we,bD as De,b as Pe}from"./index-Btb7x9_t.js";import{u as _e}from"./methodRun-BPSBaWiI.js";import{X as Ke}from"./AdsorptionIsothermsTool-K8ZfyLJS.js";import{K as ae}from"./knobPanel-ByDyWw7-.js";import{L as Re}from"./lessonDocument-DTqUGGle.js";import{a as S}from"./origin-CxzukwbO.js";import{c as ie,U as Ee,b as Ie,a as Fe}from"./unifacTheoryLesson-DGrBPUrI.js";import"./engineCaveats-CCFmVVqD.js";import"./adsorptionIsothermsLesson-C2-Rj_bO.js";import"./axisTicks-CHtnC4ZY.js";const xe=`/*---------------------------------------------------------------------------*\\
  UNIFAC subgroups (R_k, Q_k) + their main group -- FULL original/VLE table (111 subgroups).

  Source: the ChemSep database (Artistic-2.0, (c) H. Kooijman & R. Taylor),
  compiling the original UNIFAC (VLE) parameters of Hansen, Rasmussen,
  Fredenslund, Schiller & Gmehling, Ind. Eng. Chem. Res. 30 (1991) 2352.
  Imported by bin/curate/unifac_gct_to_choupo.py.  Cite the PRIMARY (Hansen 1991).
  Subgroup names are tokenizer-sanitised (parens -> '_'); '=' kept verbatim.
\\*---------------------------------------------------------------------------*/

subgroups
(
    // name           mainGroup        R          Q
    { name CH3; mainGroup CH2; R 0.9011; Q 0.848; }
    { name CH2; mainGroup CH2; R 0.6744; Q 0.540; }
    { name CH; mainGroup CH2; R 0.4469; Q 0.228; }
    { name C; mainGroup CH2; R 0.2195; Q 0.000; }
    { name CH2=CH; mainGroup C=C; R 1.3454; Q 1.176; }
    { name CH=CH; mainGroup C=C; R 1.1167; Q 0.867; }
    { name CH2=C; mainGroup C=C; R 1.1173; Q 0.988; }
    { name CH=C; mainGroup C=C; R 0.8886; Q 0.676; }
    { name C=C; mainGroup C=C; R 0.6605; Q 0.485; }
    { name ACH; mainGroup ACH; R 0.5313; Q 0.400; }
    { name AC; mainGroup ACH; R 0.3652; Q 0.120; }
    { name ACCH3; mainGroup ACCH2; R 1.2663; Q 0.968; }
    { name ACCH2; mainGroup ACCH2; R 1.0396; Q 0.660; }
    { name ACCH; mainGroup ACCH2; R 0.8121; Q 0.348; }
    { name OH; mainGroup OH; R 1.0000; Q 1.200; }
    { name CH3OH; mainGroup CH3OH; R 1.4311; Q 1.432; }
    { name H2O; mainGroup H2O; R 0.9200; Q 1.400; }
    { name ACOH; mainGroup ACOH; R 0.8952; Q 0.680; }
    { name CH3CO; mainGroup CH2CO; R 1.6724; Q 1.488; }
    { name CH2CO; mainGroup CH2CO; R 1.4457; Q 1.180; }
    { name CHO; mainGroup CHO; R 0.9980; Q 0.948; }
    { name CH3COO; mainGroup CCOO; R 1.9031; Q 1.728; }
    { name CH2COO; mainGroup CCOO; R 1.6764; Q 1.420; }
    { name HCOO; mainGroup HCOO; R 1.2420; Q 1.188; }
    { name CH3O; mainGroup CH2O; R 1.1450; Q 1.088; }
    { name CH2O; mainGroup CH2O; R 0.9183; Q 0.780; }
    { name CH-O; mainGroup CH2O; R 0.6908; Q 0.468; }
    { name FCH2O; mainGroup CH2O; R 0.9183; Q 1.100; }
    { name CH3NH2; mainGroup CNH2; R 1.5959; Q 1.544; }
    { name CH2NH2; mainGroup CNH2; R 1.3692; Q 1.236; }
    { name CHNH2; mainGroup CNH2; R 1.1417; Q 0.924; }
    { name CH3NH; mainGroup CNH; R 1.4337; Q 1.244; }
    { name CH2NH; mainGroup CNH; R 1.2070; Q 0.936; }
    { name CHNH; mainGroup CNH; R 0.9795; Q 0.624; }
    { name CH3N; mainGroup _C_3N; R 1.1865; Q 0.940; }
    { name CH2N; mainGroup _C_3N; R 0.9597; Q 0.632; }
    { name ACNH2; mainGroup ACNH2; R 1.0600; Q 0.816; }
    { name C5H5N; mainGroup Pyridine; R 2.9993; Q 2.113; }
    { name C5H4N; mainGroup Pyridine; R 2.8332; Q 1.833; }
    { name C5H3N; mainGroup Pyridine; R 2.6670; Q 1.553; }
    { name CH3CN; mainGroup CCN; R 1.8701; Q 1.724; }
    { name CH2CN; mainGroup CCN; R 1.6434; Q 1.416; }
    { name COOH; mainGroup COOH; R 1.3013; Q 1.224; }
    { name HCOOH; mainGroup COOH; R 1.5280; Q 1.532; }
    { name CH2Cl; mainGroup CCl; R 1.4654; Q 1.264; }
    { name CHCl; mainGroup CCl; R 1.2380; Q 0.952; }
    { name CCl; mainGroup CCl; R 1.0060; Q 0.724; }
    { name CH2Cl2; mainGroup CCl2; R 2.2564; Q 1.988; }
    { name CHCl2; mainGroup CCl2; R 2.0606; Q 1.684; }
    { name CCl2; mainGroup CCl2; R 1.8016; Q 1.448; }
    { name CHCl3; mainGroup CCl3; R 2.8700; Q 2.410; }
    { name CCl3; mainGroup CCl3; R 2.6401; Q 2.184; }
    { name CCl4; mainGroup CCl4; R 3.3900; Q 2.910; }
    { name ACCl; mainGroup ACCl; R 1.1562; Q 0.844; }
    { name CH3NO2; mainGroup CNO2; R 2.0086; Q 1.868; }
    { name CH2NO2; mainGroup CNO2; R 1.7818; Q 1.560; }
    { name CHNO2; mainGroup CNO2; R 1.5544; Q 1.248; }
    { name ACNO2; mainGroup ACNO2; R 1.4199; Q 1.104; }
    { name CS2; mainGroup CS2; R 2.0570; Q 1.650; }
    { name CH3SH; mainGroup CH3SH; R 1.8770; Q 1.676; }
    { name CH2SH; mainGroup CH3SH; R 1.6510; Q 1.368; }
    { name Furfural; mainGroup Furfural; R 3.1680; Q 2.481; }
    { name _CH2OH_2; mainGroup DOH; R 2.4088; Q 2.248; }
    { name I; mainGroup I; R 1.2640; Q 0.992; }
    { name Br; mainGroup Br; R 0.9492; Q 0.832; }
    { name CH_C; mainGroup C_C; R 1.2920; Q 1.088; }
    { name C_C; mainGroup C_C; R 1.0613; Q 0.784; }
    { name Me2SO; mainGroup Me2SO; R 2.8266; Q 2.472; }
    { name ACRY; mainGroup ACRY; R 2.3144; Q 2.052; }
    { name Cl_C=C_; mainGroup ClCC; R 0.7910; Q 0.724; }
    { name ACF; mainGroup ACF; R 0.6948; Q 0.524; }
    { name DMF-1; mainGroup DMF; R 3.0856; Q 2.736; }
    { name DMF-2; mainGroup DMF; R 2.6322; Q 2.120; }
    { name CF3; mainGroup CF2; R 1.4060; Q 1.380; }
    { name CF2; mainGroup CF2; R 1.0105; Q 0.920; }
    { name CF; mainGroup CF2; R 0.6150; Q 0.460; }
    { name COO; mainGroup COO; R 1.3800; Q 1.200; }
    { name SiH3; mainGroup SiH2; R 1.6035; Q 1.263; }
    { name SiH2; mainGroup SiH2; R 1.4443; Q 1.006; }
    { name SiH; mainGroup SiH2; R 1.2853; Q 0.749; }
    { name Si; mainGroup SiH2; R 1.0470; Q 0.410; }
    { name SiH2O; mainGroup SiO; R 1.4838; Q 1.062; }
    { name SiHO; mainGroup SiO; R 1.3030; Q 0.764; }
    { name SiO; mainGroup SiO; R 1.1044; Q 0.466; }
    { name NMP; mainGroup NMP; R 3.9810; Q 3.200; }
    { name CCl3F; mainGroup CClF; R 3.0356; Q 2.644; }
    { name CCl2F; mainGroup CClF; R 2.2287; Q 1.916; }
    { name HCCl2F; mainGroup CClF; R 2.4060; Q 2.116; }
    { name HCClF; mainGroup CClF; R 1.6493; Q 1.416; }
    { name CClF2; mainGroup CClF; R 1.8174; Q 1.648; }
    { name HCClF2; mainGroup CClF; R 1.9670; Q 1.828; }
    { name CClF3; mainGroup CClF; R 2.1721; Q 2.100; }
    { name CCl2F2; mainGroup CClF; R 2.6243; Q 2.376; }
    { name CONH2; mainGroup CON; R 1.4515; Q 1.248; }
    { name CONHCH3; mainGroup CON; R 2.1905; Q 1.796; }
    { name CONHCH2; mainGroup CON; R 1.9637; Q 1.488; }
    { name CON_CH3_2; mainGroup CON; R 2.8589; Q 2.428; }
    { name CONCH3CH2; mainGroup CON; R 2.6322; Q 2.120; }
    { name CON_CH2_2; mainGroup CON; R 2.4054; Q 1.812; }
    { name C2H5O2; mainGroup OCCOH; R 2.1226; Q 1.904; }
    { name C2H4O2; mainGroup OCCOH; R 1.8952; Q 1.592; }
    { name CH3S; mainGroup CH2S; R 1.6130; Q 1.368; }
    { name CH2S; mainGroup CH2S; R 1.3863; Q 1.060; }
    { name CHS; mainGroup CH2S; R 1.1589; Q 0.748; }
    { name Morpholine; mainGroup Morpholine; R 3.4740; Q 2.796; }
    { name C4H4S; mainGroup Thiophene; R 2.8569; Q 2.140; }
    { name C4H3S; mainGroup Thiophene; R 2.6908; Q 1.860; }
    { name C4H2S; mainGroup Thiophene; R 2.5247; Q 1.580; }
    { name CH2SuCH2; mainGroup Sulfones; R 2.6869; Q 2.120; }
    { name CH2SuCH; mainGroup Sulfones; R 2.4595; Q 1.808; }
    { name OCOO; mainGroup OCOO; R 1.5821; Q 1.394; }
);
`,Me=`/*---------------------------------------------------------------------------*\\
  UNIFAC main-group interaction parameters a_mn [K] -- FULL original/VLE table (1166 directed pairs).

  Source: the ChemSep database (Artistic-2.0, (c) H. Kooijman & R. Taylor),
  compiling the original UNIFAC (VLE) parameters of Hansen, Rasmussen,
  Fredenslund, Schiller & Gmehling, Ind. Eng. Chem. Res. 30 (1991) 2352.
  Imported by bin/curate/unifac_gct_to_choupo.py.  Cite the PRIMARY (Hansen 1991).
  Subgroup names are tokenizer-sanitised (parens -> '_'); '=' kept verbatim.
\\*---------------------------------------------------------------------------*/

interactions
(
    // i              j                a_ij [K]   (absent pair -> 0, athermal)
    { i CH2; j C=C; a 86.02; }
    { i C=C; j CH2; a -35.36; }
    { i CH2; j ACH; a 61.13; }
    { i ACH; j CH2; a -11.12; }
    { i CH2; j ACCH2; a 76.5; }
    { i ACCH2; j CH2; a -69.7; }
    { i CH2; j OH; a 986.5; }
    { i OH; j CH2; a 156.4; }
    { i CH2; j CH3OH; a 697.2; }
    { i CH3OH; j CH2; a 16.51; }
    { i CH2; j H2O; a 1318.0; }
    { i H2O; j CH2; a 300.0; }
    { i CH2; j ACOH; a 1333.0; }
    { i ACOH; j CH2; a 275.8; }
    { i CH2; j CH2CO; a 476.4; }
    { i CH2CO; j CH2; a 26.76; }
    { i CH2; j CHO; a 677.0; }
    { i CHO; j CH2; a 505.7; }
    { i CH2; j CCOO; a 232.1; }
    { i CCOO; j CH2; a 114.8; }
    { i CH2; j HCOO; a 507.0; }
    { i HCOO; j CH2; a 329.3; }
    { i CH2; j CH2O; a 251.5; }
    { i CH2O; j CH2; a 83.36; }
    { i CH2; j CNH2; a 391.5; }
    { i CNH2; j CH2; a -30.48; }
    { i CH2; j CNH; a 255.7; }
    { i CNH; j CH2; a 65.33; }
    { i CH2; j _C_3N; a 206.6; }
    { i _C_3N; j CH2; a -83.98; }
    { i CH2; j ACNH2; a 920.7; }
    { i ACNH2; j CH2; a 1139.0; }
    { i CH2; j Pyridine; a 287.7; }
    { i Pyridine; j CH2; a -101.6; }
    { i CH2; j CCN; a 597.0; }
    { i CCN; j CH2; a 24.82; }
    { i CH2; j COOH; a 663.5; }
    { i COOH; j CH2; a 315.3; }
    { i CH2; j CCl; a 35.93; }
    { i CCl; j CH2; a 91.46; }
    { i CH2; j CCl2; a 53.76; }
    { i CCl2; j CH2; a 34.01; }
    { i CH2; j CCl3; a 24.9; }
    { i CCl3; j CH2; a 36.7; }
    { i CH2; j CCl4; a 104.3; }
    { i CCl4; j CH2; a -78.45; }
    { i CH2; j ACCl; a 11.44; }
    { i ACCl; j CH2; a 106.8; }
    { i CH2; j CNO2; a 661.5; }
    { i CNO2; j CH2; a -32.69; }
    { i CH2; j ACNO2; a 543.0; }
    { i ACNO2; j CH2; a 5541.0; }
    { i CH2; j CS2; a 153.6; }
    { i CS2; j CH2; a -52.65; }
    { i CH2; j CH3SH; a 184.4; }
    { i CH3SH; j CH2; a -7.481; }
    { i CH2; j Furfural; a 354.5; }
    { i Furfural; j CH2; a -25.31; }
    { i CH2; j DOH; a 3025.0; }
    { i DOH; j CH2; a 140.0; }
    { i CH2; j I; a 335.8; }
    { i I; j CH2; a 128.0; }
    { i CH2; j Br; a 479.5; }
    { i Br; j CH2; a -31.52; }
    { i CH2; j C_C; a 298.9; }
    { i C_C; j CH2; a -72.88; }
    { i CH2; j Me2SO; a 526.5; }
    { i Me2SO; j CH2; a 50.49; }
    { i CH2; j ACRY; a 689.0; }
    { i ACRY; j CH2; a -165.9; }
    { i CH2; j ClCC; a -4.189; }
    { i ClCC; j CH2; a 47.41; }
    { i CH2; j ACF; a 125.8; }
    { i ACF; j CH2; a -5.132; }
    { i CH2; j DMF; a 485.3; }
    { i DMF; j CH2; a -31.95; }
    { i CH2; j CF2; a -2.859; }
    { i CF2; j CH2; a 147.3; }
    { i CH2; j COO; a 387.1; }
    { i COO; j CH2; a 529.0; }
    { i CH2; j SiH2; a -450.4; }
    { i SiH2; j CH2; a -34.36; }
    { i CH2; j SiO; a 252.7; }
    { i SiO; j CH2; a 110.2; }
    { i CH2; j NMP; a 220.3; }
    { i NMP; j CH2; a 13.89; }
    { i CH2; j CClF; a -5.869; }
    { i CClF; j CH2; a 30.74; }
    { i CH2; j CON; a 390.9; }
    { i CON; j CH2; a 27.97; }
    { i CH2; j OCCOH; a 553.3; }
    { i OCCOH; j CH2; a -11.92; }
    { i CH2; j CH2S; a 187.0; }
    { i CH2S; j CH2; a 39.93; }
    { i CH2; j Morph; a 216.1; }
    { i Morph; j CH2; a -23.61; }
    { i CH2; j Thioph; a 92.99; }
    { i Thioph; j CH2; a -8.479; }
    { i CH2; j Sulfones; a 808.59; }
    { i Sulfones; j CH2; a 245.21; }
    { i C=C; j ACH; a 38.81; }
    { i ACH; j C=C; a 3.446; }
    { i C=C; j ACCH2; a 74.15; }
    { i ACCH2; j C=C; a -113.6; }
    { i C=C; j OH; a 524.1; }
    { i OH; j C=C; a 457.0; }
    { i C=C; j CH3OH; a 787.6; }
    { i CH3OH; j C=C; a -12.52; }
    { i C=C; j H2O; a 270.6; }
    { i H2O; j C=C; a 496.1; }
    { i C=C; j ACOH; a 526.1; }
    { i ACOH; j C=C; a 217.5; }
    { i C=C; j CH2CO; a 182.6; }
    { i CH2CO; j C=C; a 42.92; }
    { i C=C; j CHO; a 448.8; }
    { i CHO; j C=C; a 56.3; }
    { i C=C; j CCOO; a 37.85; }
    { i CCOO; j C=C; a 132.1; }
    { i C=C; j HCOO; a 333.5; }
    { i HCOO; j C=C; a 110.4; }
    { i C=C; j CH2O; a 214.5; }
    { i CH2O; j C=C; a 26.51; }
    { i C=C; j CNH2; a 240.9; }
    { i CNH2; j C=C; a 1.163; }
    { i C=C; j CNH; a 163.9; }
    { i CNH; j C=C; a -28.7; }
    { i C=C; j _C_3N; a 61.11; }
    { i _C_3N; j C=C; a -25.38; }
    { i C=C; j ACNH2; a 749.3; }
    { i ACNH2; j C=C; a 2000.0; }
    { i C=C; j Pyridine; a 280.5; }
    { i Pyridine; j C=C; a -47.63; }
    { i C=C; j CCN; a 336.9; }
    { i CCN; j C=C; a -40.62; }
    { i C=C; j COOH; a 318.9; }
    { i COOH; j C=C; a 1264.0; }
    { i C=C; j CCl; a -36.87; }
    { i CCl; j C=C; a 40.25; }
    { i C=C; j CCl2; a 58.55; }
    { i CCl2; j C=C; a -23.5; }
    { i C=C; j CCl3; a -13.99; }
    { i CCl3; j C=C; a 51.06; }
    { i C=C; j CCl4; a -109.7; }
    { i CCl4; j C=C; a 160.9; }
    { i C=C; j ACCl; a 100.1; }
    { i ACCl; j C=C; a 70.32; }
    { i C=C; j CNO2; a 357.5; }
    { i CNO2; j C=C; a -1.996; }
    { i C=C; j CS2; a 76.3; }
    { i CS2; j C=C; a 16.62; }
    { i C=C; j Furfural; a 262.9; }
    { i Furfural; j C=C; a 82.64; }
    { i C=C; j Br; a 183.8; }
    { i Br; j C=C; a 174.6; }
    { i C=C; j C_C; a 31.14; }
    { i C_C; j C=C; a 41.38; }
    { i C=C; j Me2SO; a 179.0; }
    { i Me2SO; j C=C; a 64.07; }
    { i C=C; j ACRY; a -52.87; }
    { i ACRY; j C=C; a 573.0; }
    { i C=C; j ClCC; a -66.46; }
    { i ClCC; j C=C; a 124.2; }
    { i C=C; j ACF; a 359.3; }
    { i ACF; j C=C; a -131.7; }
    { i C=C; j DMF; a -70.45; }
    { i DMF; j C=C; a 249.0; }
    { i C=C; j CF2; a 449.4; }
    { i CF2; j C=C; a 62.4; }
    { i C=C; j COO; a 48.33; }
    { i COO; j C=C; a 1397.0; }
    { i C=C; j NMP; a 86.46; }
    { i NMP; j C=C; a -16.11; }
    { i C=C; j CON; a 200.2; }
    { i CON; j C=C; a 9.755; }
    { i C=C; j OCCOH; a 268.1; }
    { i OCCOH; j C=C; a 132.4; }
    { i C=C; j CH2S; a -617.0; }
    { i CH2S; j C=C; a 543.6; }
    { i C=C; j Morph; a 62.56; }
    { i Morph; j C=C; a 161.1; }
    { i C=C; j Sulfones; a 200.94; }
    { i Sulfones; j C=C; a 384.45; }
    { i ACH; j ACCH2; a 167.0; }
    { i ACCH2; j ACH; a -146.8; }
    { i ACH; j OH; a 636.1; }
    { i OH; j ACH; a 89.6; }
    { i ACH; j CH3OH; a 637.3; }
    { i CH3OH; j ACH; a -50.0; }
    { i ACH; j H2O; a 903.8; }
    { i H2O; j ACH; a 362.3; }
    { i ACH; j ACOH; a 1329.0; }
    { i ACOH; j ACH; a 25.34; }
    { i ACH; j CH2CO; a 25.77; }
    { i CH2CO; j ACH; a 140.1; }
    { i ACH; j CHO; a 347.3; }
    { i CHO; j ACH; a 23.39; }
    { i ACH; j CCOO; a 5.994; }
    { i CCOO; j ACH; a 85.84; }
    { i ACH; j HCOO; a 287.1; }
    { i HCOO; j ACH; a 18.12; }
    { i ACH; j CH2O; a 32.14; }
    { i CH2O; j ACH; a 52.13; }
    { i ACH; j CNH2; a 161.7; }
    { i CNH2; j ACH; a -44.85; }
    { i ACH; j CNH; a 122.8; }
    { i CNH; j ACH; a -22.31; }
    { i ACH; j _C_3N; a 90.49; }
    { i _C_3N; j ACH; a -223.9; }
    { i ACH; j ACNH2; a 648.2; }
    { i ACNH2; j ACH; a 247.5; }
    { i ACH; j Pyridine; a -4.449; }
    { i Pyridine; j ACH; a 31.87; }
    { i ACH; j CCN; a 212.5; }
    { i CCN; j ACH; a -22.97; }
    { i ACH; j COOH; a 537.4; }
    { i COOH; j ACH; a 62.32; }
    { i ACH; j CCl; a -18.81; }
    { i CCl; j ACH; a 4.68; }
    { i ACH; j CCl2; a -144.4; }
    { i CCl2; j ACH; a 121.3; }
    { i ACH; j CCl3; a -231.9; }
    { i CCl3; j ACH; a 288.5; }
    { i ACH; j CCl4; a 3.0; }
    { i CCl4; j ACH; a -4.7; }
    { i ACH; j ACCl; a 187.0; }
    { i ACCl; j ACH; a -97.27; }
    { i ACH; j CNO2; a 168.0; }
    { i CNO2; j ACH; a 10.38; }
    { i ACH; j ACNO2; a 194.9; }
    { i ACNO2; j ACH; a 1824.0; }
    { i ACH; j CS2; a 52.07; }
    { i CS2; j ACH; a 21.5; }
    { i ACH; j CH3SH; a -10.43; }
    { i CH3SH; j ACH; a 28.41; }
    { i ACH; j Furfural; a -64.69; }
    { i Furfural; j ACH; a 157.3; }
    { i ACH; j DOH; a 210.4; }
    { i DOH; j ACH; a 221.4; }
    { i ACH; j I; a 113.3; }
    { i I; j ACH; a 58.68; }
    { i ACH; j Br; a 261.3; }
    { i Br; j ACH; a -154.2; }
    { i ACH; j Me2SO; a 169.9; }
    { i Me2SO; j ACH; a -2.504; }
    { i ACH; j ACRY; a 383.9; }
    { i ACRY; j ACH; a -123.6; }
    { i ACH; j ClCC; a -259.1; }
    { i ClCC; j ACH; a 395.8; }
    { i ACH; j ACF; a 389.3; }
    { i ACF; j ACH; a -237.2; }
    { i ACH; j DMF; a 245.6; }
    { i DMF; j ACH; a -133.9; }
    { i ACH; j CF2; a 22.67; }
    { i CF2; j ACH; a 140.6; }
    { i ACH; j COO; a 103.5; }
    { i COO; j ACH; a 317.6; }
    { i ACH; j SiH2; a -432.3; }
    { i SiH2; j ACH; a 787.9; }
    { i ACH; j SiO; a 238.9; }
    { i SiO; j ACH; a 234.4; }
    { i ACH; j NMP; a 30.04; }
    { i NMP; j ACH; a -23.88; }
    { i ACH; j CClF; a -88.11; }
    { i CClF; j ACH; a 167.9; }
    { i ACH; j OCCOH; a 333.3; }
    { i OCCOH; j ACH; a -86.88; }
    { i ACH; j Morph; a -59.58; }
    { i Morph; j ACH; a 142.9; }
    { i ACH; j Thioph; a -39.16; }
    { i Thioph; j ACH; a 23.93; }
    { i ACH; j Sulfones; a 360.82; }
    { i Sulfones; j ACH; a 47.05; }
    { i ACCH2; j OH; a 803.2; }
    { i OH; j ACCH2; a 25.82; }
    { i ACCH2; j CH3OH; a 603.2; }
    { i CH3OH; j ACCH2; a -44.5; }
    { i ACCH2; j H2O; a 5695.0; }
    { i H2O; j ACCH2; a 377.6; }
    { i ACCH2; j ACOH; a 884.9; }
    { i ACOH; j ACCH2; a 244.2; }
    { i ACCH2; j CH2CO; a -52.1; }
    { i CH2CO; j ACCH2; a 365.8; }
    { i ACCH2; j CHO; a 586.6; }
    { i CHO; j ACCH2; a 106.0; }
    { i ACCH2; j CCOO; a 5688.0; }
    { i CCOO; j ACCH2; a -170.0; }
    { i ACCH2; j HCOO; a 197.8; }
    { i HCOO; j ACCH2; a 428.0; }
    { i ACCH2; j CH2O; a 213.1; }
    { i CH2O; j ACCH2; a 65.69; }
    { i ACCH2; j CNH2; a 19.02; }
    { i CNH2; j ACCH2; a 296.4; }
    { i ACCH2; j CNH; a -49.29; }
    { i CNH; j ACCH2; a 223.0; }
    { i ACCH2; j _C_3N; a 23.5; }
    { i _C_3N; j ACCH2; a 109.9; }
    { i ACCH2; j ACNH2; a 664.2; }
    { i ACNH2; j ACCH2; a 762.8; }
    { i ACCH2; j Pyridine; a 52.8; }
    { i Pyridine; j ACCH2; a 49.8; }
    { i ACCH2; j CCN; a 6096.0; }
    { i CCN; j ACCH2; a -138.4; }
    { i ACCH2; j COOH; a 872.3; }
    { i COOH; j ACCH2; a 89.86; }
    { i ACCH2; j CCl; a -114.1; }
    { i CCl; j ACCH2; a 122.9; }
    { i ACCH2; j CCl2; a -111.0; }
    { i CCl2; j ACCH2; a 140.8; }
    { i ACCH2; j CCl3; a -80.25; }
    { i CCl3; j ACCH2; a 69.9; }
    { i ACCH2; j CCl4; a -141.3; }
    { i CCl4; j ACCH2; a 134.7; }
    { i ACCH2; j ACCl; a -211.0; }
    { i ACCl; j ACCH2; a 402.5; }
    { i ACCH2; j CNO2; a 3629.0; }
    { i CNO2; j ACCH2; a -97.05; }
    { i ACCH2; j ACNO2; a 4448.0; }
    { i ACNO2; j ACCH2; a -127.8; }
    { i ACCH2; j CS2; a -9.451; }
    { i CS2; j ACCH2; a 40.68; }
    { i ACCH2; j CH3SH; a 393.6; }
    { i CH3SH; j ACCH2; a 19.56; }
    { i ACCH2; j Furfural; a 48.49; }
    { i Furfural; j ACCH2; a 128.8; }
    { i ACCH2; j DOH; a 4975.0; }
    { i DOH; j ACCH2; a 150.6; }
    { i ACCH2; j I; a 259.0; }
    { i I; j ACCH2; a 26.41; }
    { i ACCH2; j Br; a 210.0; }
    { i Br; j ACCH2; a 1112.0; }
    { i ACCH2; j Me2SO; a 4284.0; }
    { i Me2SO; j ACCH2; a -143.2; }
    { i ACCH2; j ACRY; a -119.2; }
    { i ACRY; j ACCH2; a 397.4; }
    { i ACCH2; j ClCC; a -282.5; }
    { i ClCC; j ACCH2; a 419.1; }
    { i ACCH2; j ACF; a 101.4; }
    { i ACF; j ACCH2; a -157.3; }
    { i ACCH2; j DMF; a 5629.0; }
    { i DMF; j ACCH2; a -240.2; }
    { i ACCH2; j COO; a 69.26; }
    { i COO; j ACCH2; a 615.8; }
    { i ACCH2; j NMP; a 46.38; }
    { i NMP; j ACCH2; a 6.214; }
    { i ACCH2; j OCCOH; a 421.9; }
    { i OCCOH; j ACCH2; a -19.45; }
    { i ACCH2; j Morph; a -203.6; }
    { i Morph; j ACCH2; a 274.1; }
    { i ACCH2; j Thioph; a 184.9; }
    { i Thioph; j ACCH2; a 2.845; }
    { i ACCH2; j Sulfones; a 233.51; }
    { i Sulfones; j ACCH2; a 347.13; }
    { i OH; j CH3OH; a -137.1; }
    { i CH3OH; j OH; a 249.1; }
    { i OH; j H2O; a 353.5; }
    { i H2O; j OH; a -229.1; }
    { i OH; j ACOH; a -259.7; }
    { i ACOH; j OH; a -451.6; }
    { i OH; j CH2CO; a 84.0; }
    { i CH2CO; j OH; a 164.5; }
    { i OH; j CHO; a -203.6; }
    { i CHO; j OH; a 529.0; }
    { i OH; j CCOO; a 101.1; }
    { i CCOO; j OH; a 245.4; }
    { i OH; j HCOO; a 267.8; }
    { i HCOO; j OH; a 139.4; }
    { i OH; j CH2O; a 28.06; }
    { i CH2O; j OH; a 237.7; }
    { i OH; j CNH2; a 8.642; }
    { i CNH2; j OH; a -242.8; }
    { i OH; j CNH; a 42.7; }
    { i CNH; j OH; a -150.0; }
    { i OH; j _C_3N; a -323.0; }
    { i _C_3N; j OH; a 28.6; }
    { i OH; j ACNH2; a -52.39; }
    { i ACNH2; j OH; a -17.4; }
    { i OH; j Pyridine; a 170.0; }
    { i Pyridine; j OH; a -132.3; }
    { i OH; j CCN; a 6.712; }
    { i CCN; j OH; a 185.4; }
    { i OH; j COOH; a 199.0; }
    { i COOH; j OH; a -151.0; }
    { i OH; j CCl; a 75.62; }
    { i CCl; j OH; a 562.2; }
    { i OH; j CCl2; a 65.28; }
    { i CCl2; j OH; a 527.6; }
    { i OH; j CCl3; a -98.12; }
    { i CCl3; j OH; a 742.1; }
    { i OH; j CCl4; a 143.1; }
    { i CCl4; j OH; a 856.3; }
    { i OH; j ACCl; a 123.5; }
    { i ACCl; j OH; a 325.7; }
    { i OH; j CNO2; a 256.5; }
    { i CNO2; j OH; a 261.6; }
    { i OH; j ACNO2; a 157.1; }
    { i ACNO2; j OH; a 561.6; }
    { i OH; j CS2; a 488.9; }
    { i CS2; j OH; a 609.8; }
    { i OH; j CH3SH; a 147.5; }
    { i CH3SH; j OH; a 461.6; }
    { i OH; j Furfural; a -120.5; }
    { i Furfural; j OH; a 521.6; }
    { i OH; j DOH; a -318.9; }
    { i DOH; j OH; a 267.6; }
    { i OH; j I; a 313.5; }
    { i I; j OH; a 501.3; }
    { i OH; j Br; a 133.4; }
    { i Br; j OH; a 721.9; }
    { i OH; j C_C; a 727.0; }
    { i C_C; j OH; a 68.95; }
    { i OH; j Me2SO; a -202.1; }
    { i Me2SO; j OH; a -25.87; }
    { i OH; j ACRY; a 74.27; }
    { i ACRY; j OH; a 389.3; }
    { i OH; j ClCC; a 225.8; }
    { i ClCC; j OH; a 738.9; }
    { i OH; j ACF; a 44.78; }
    { i ACF; j OH; a 649.7; }
    { i OH; j DMF; a -143.9; }
    { i DMF; j OH; a 64.16; }
    { i OH; j COO; a 190.3; }
    { i COO; j OH; a 88.63; }
    { i OH; j SiH2; a -817.7; }
    { i SiH2; j OH; a 1913.0; }
    { i OH; j NMP; a -504.2; }
    { i NMP; j OH; a 796.9; }
    { i OH; j CClF; a 72.96; }
    { i CClF; j OH; a 794.4; }
    { i OH; j CON; a -382.7; }
    { i CON; j OH; a 394.8; }
    { i OH; j OCCOH; a -248.3; }
    { i OCCOH; j OH; a 517.5; }
    { i OH; j Morph; a 104.7; }
    { i Morph; j OH; a -61.2; }
    { i OH; j Thioph; a 57.65; }
    { i Thioph; j OH; a 682.5; }
    { i OH; j Sulfones; a 215.81; }
    { i Sulfones; j OH; a 72.19; }
    { i CH3OH; j H2O; a -181.0; }
    { i H2O; j CH3OH; a 289.6; }
    { i CH3OH; j ACOH; a -101.7; }
    { i ACOH; j CH3OH; a -265.2; }
    { i CH3OH; j CH2CO; a 23.39; }
    { i CH2CO; j CH3OH; a 108.7; }
    { i CH3OH; j CHO; a 306.4; }
    { i CHO; j CH3OH; a -340.2; }
    { i CH3OH; j CCOO; a -10.72; }
    { i CCOO; j CH3OH; a 249.6; }
    { i CH3OH; j HCOO; a 179.7; }
    { i HCOO; j CH3OH; a 227.8; }
    { i CH3OH; j CH2O; a -128.6; }
    { i CH2O; j CH3OH; a 238.4; }
    { i CH3OH; j CNH2; a 359.3; }
    { i CNH2; j CH3OH; a -481.7; }
    { i CH3OH; j CNH; a -20.98; }
    { i CNH; j CH3OH; a -370.3; }
    { i CH3OH; j _C_3N; a 53.9; }
    { i _C_3N; j CH3OH; a -406.8; }
    { i CH3OH; j ACNH2; a 489.7; }
    { i ACNH2; j CH3OH; a -118.1; }
    { i CH3OH; j Pyridine; a 580.5; }
    { i Pyridine; j CH3OH; a -378.2; }
    { i CH3OH; j CCN; a 53.28; }
    { i CCN; j CH3OH; a 162.6; }
    { i CH3OH; j COOH; a -202.0; }
    { i COOH; j CH3OH; a 339.8; }
    { i CH3OH; j CCl; a -38.32; }
    { i CCl; j CH3OH; a 529.0; }
    { i CH3OH; j CCl2; a -102.5; }
    { i CCl2; j CH3OH; a 669.9; }
    { i CH3OH; j CCl3; a -139.4; }
    { i CCl3; j CH3OH; a 649.1; }
    { i CH3OH; j CCl4; a -44.76; }
    { i CCl4; j CH3OH; a 709.6; }
    { i CH3OH; j ACCl; a -28.25; }
    { i ACCl; j CH3OH; a 612.8; }
    { i CH3OH; j CNO2; a 75.14; }
    { i CNO2; j CH3OH; a 252.6; }
    { i CH3OH; j CS2; a -31.09; }
    { i CS2; j CH3OH; a 914.2; }
    { i CH3OH; j CH3SH; a 17.5; }
    { i CH3SH; j CH3OH; a 448.6; }
    { i CH3OH; j DOH; a -119.2; }
    { i DOH; j CH3OH; a 240.8; }
    { i CH3OH; j I; a 212.1; }
    { i I; j CH3OH; a 431.3; }
    { i CH3OH; j Br; a 106.3; }
    { i Br; j CH3OH; a 494.7; }
    { i CH3OH; j Me2SO; a -399.3; }
    { i Me2SO; j CH3OH; a 695.0; }
    { i CH3OH; j ACRY; a -5.224; }
    { i ACRY; j CH3OH; a 218.8; }
    { i CH3OH; j ClCC; a 33.47; }
    { i ClCC; j CH3OH; a 528.0; }
    { i CH3OH; j ACF; a -48.25; }
    { i ACF; j CH3OH; a 645.9; }
    { i CH3OH; j DMF; a -172.4; }
    { i DMF; j CH3OH; a 172.2; }
    { i CH3OH; j COO; a 165.7; }
    { i COO; j CH3OH; a 171.0; }
    { i CH3OH; j CClF; a -52.1; }
    { i CClF; j CH3OH; a 762.7; }
    { i CH3OH; j CH2S; a 37.63; }
    { i CH2S; j CH3OH; a 420.0; }
    { i CH3OH; j Morph; a -59.4; }
    { i Morph; j CH3OH; a -89.24; }
    { i CH3OH; j Thioph; a -46.01; }
    { i Thioph; j CH3OH; a 597.8; }
    { i CH3OH; j Sulfones; a 150.02; }
    { i Sulfones; j CH3OH; a 265.75; }
    { i H2O; j ACOH; a 324.5; }
    { i ACOH; j H2O; a -601.8; }
    { i H2O; j CH2CO; a -195.4; }
    { i CH2CO; j H2O; a 472.5; }
    { i H2O; j CHO; a -116.0; }
    { i CHO; j H2O; a 480.8; }
    { i H2O; j CCOO; a 72.87; }
    { i CCOO; j H2O; a 200.8; }
    { i H2O; j CH2O; a 540.5; }
    { i CH2O; j H2O; a -314.7; }
    { i H2O; j CNH2; a 48.89; }
    { i CNH2; j H2O; a -330.4; }
    { i H2O; j CNH; a 168.0; }
    { i CNH; j H2O; a -448.2; }
    { i H2O; j _C_3N; a 304.0; }
    { i _C_3N; j H2O; a -598.8; }
    { i H2O; j ACNH2; a 243.2; }
    { i ACNH2; j H2O; a -341.6; }
    { i H2O; j Pyridine; a 459.0; }
    { i Pyridine; j H2O; a -332.9; }
    { i H2O; j CCN; a 112.6; }
    { i CCN; j H2O; a 242.8; }
    { i H2O; j COOH; a -14.09; }
    { i COOH; j H2O; a -66.17; }
    { i H2O; j CCl; a 325.4; }
    { i CCl; j H2O; a 698.2; }
    { i H2O; j CCl2; a 370.4; }
    { i CCl2; j H2O; a 708.7; }
    { i H2O; j CCl3; a 353.7; }
    { i CCl3; j H2O; a 826.7; }
    { i H2O; j CCl4; a 497.5; }
    { i CCl4; j H2O; a 1201.0; }
    { i H2O; j ACCl; a 133.9; }
    { i ACCl; j H2O; a -274.5; }
    { i H2O; j CNO2; a 220.6; }
    { i CNO2; j H2O; a 417.9; }
    { i H2O; j ACNO2; a 399.5; }
    { i ACNO2; j H2O; a 360.7; }
    { i H2O; j CS2; a 887.1; }
    { i CS2; j H2O; a 1081.0; }
    { i H2O; j Furfural; a 188.0; }
    { i Furfural; j H2O; a 23.48; }
    { i H2O; j DOH; a 12.72; }
    { i DOH; j H2O; a -137.4; }
    { i H2O; j Me2SO; a -139.0; }
    { i Me2SO; j H2O; a -240.0; }
    { i H2O; j ACRY; a 160.8; }
    { i ACRY; j H2O; a 386.6; }
    { i H2O; j DMF; a 319.0; }
    { i DMF; j H2O; a -287.1; }
    { i H2O; j COO; a -197.5; }
    { i COO; j H2O; a 284.4; }
    { i H2O; j SiH2; a -363.8; }
    { i SiH2; j H2O; a 180.2; }
    { i H2O; j NMP; a -452.2; }
    { i NMP; j H2O; a 832.2; }
    { i H2O; j CON; a 835.6; }
    { i CON; j H2O; a -509.3; }
    { i H2O; j OCCOH; a 139.6; }
    { i OCCOH; j H2O; a -205.7; }
    { i H2O; j Morph; a 407.9; }
    { i Morph; j H2O; a -384.3; }
    { i H2O; j Sulfones; a -255.63; }
    { i Sulfones; j H2O; a 627.39; }
    { i ACOH; j CH2CO; a -356.1; }
    { i CH2CO; j ACOH; a -133.1; }
    { i ACOH; j CHO; a -271.1; }
    { i CHO; j ACOH; a -155.6; }
    { i ACOH; j CCOO; a -449.4; }
    { i CCOO; j ACOH; a -36.72; }
    { i ACOH; j CH2O; a -162.9; }
    { i CH2O; j ACOH; a -178.5; }
    { i ACOH; j ACNH2; a 119.9; }
    { i ACNH2; j ACOH; a -253.1; }
    { i ACOH; j Pyridine; a -305.5; }
    { i Pyridine; j ACOH; a -341.6; }
    { i ACOH; j COOH; a 408.9; }
    { i COOH; j ACOH; a -11.0; }
    { i ACOH; j CCl4; a 1827.0; }
    { i CCl4; j ACOH; a 10000.0; }
    { i ACOH; j ACCl; a 6915.0; }
    { i ACCl; j ACOH; a 622.3; }
    { i ACOH; j CS2; a 8484.0; }
    { i CS2; j ACOH; a 1421.0; }
    { i ACOH; j DOH; a -687.1; }
    { i DOH; j ACOH; a 838.4; }
    { i ACOH; j COO; a -494.2; }
    { i COO; j ACOH; a -167.3; }
    { i ACOH; j NMP; a -659.0; }
    { i NMP; j ACOH; a -234.7; }
    { i ACOH; j Thioph; a 1005.0; }
    { i Thioph; j ACOH; a 810.5; }
    { i CH2CO; j CHO; a -37.36; }
    { i CHO; j CH2CO; a 128.0; }
    { i CH2CO; j CCOO; a -213.7; }
    { i CCOO; j CH2CO; a 372.2; }
    { i CH2CO; j HCOO; a -190.4; }
    { i HCOO; j CH2CO; a 385.4; }
    { i CH2CO; j CH2O; a -103.6; }
    { i CH2O; j CH2CO; a 191.1; }
    { i CH2CO; j CNH; a -174.2; }
    { i CNH; j CH2CO; a 394.6; }
    { i CH2CO; j _C_3N; a -169.0; }
    { i _C_3N; j CH2CO; a 225.3; }
    { i CH2CO; j ACNH2; a 6201.0; }
    { i ACNH2; j CH2CO; a -450.3; }
    { i CH2CO; j Pyridine; a 7.341; }
    { i Pyridine; j CH2CO; a 29.1; }
    { i CH2CO; j CCN; a 481.7; }
    { i CCN; j CH2CO; a -287.5; }
    { i CH2CO; j COOH; a 669.4; }
    { i COOH; j CH2CO; a -297.8; }
    { i CH2CO; j CCl; a -191.7; }
    { i CCl; j CH2CO; a 286.3; }
    { i CH2CO; j CCl2; a -130.3; }
    { i CCl2; j CH2CO; a 82.86; }
    { i CH2CO; j CCl3; a -354.6; }
    { i CCl3; j CH2CO; a 552.1; }
    { i CH2CO; j CCl4; a -39.2; }
    { i CCl4; j CH2CO; a 372.0; }
    { i CH2CO; j ACCl; a -119.8; }
    { i ACCl; j CH2CO; a 518.4; }
    { i CH2CO; j CNO2; a 137.5; }
    { i CNO2; j CH2CO; a -142.6; }
    { i CH2CO; j ACNO2; a 548.5; }
    { i ACNO2; j CH2CO; a -101.5; }
    { i CH2CO; j CS2; a 216.1; }
    { i CS2; j CH2CO; a 303.7; }
    { i CH2CO; j CH3SH; a -46.28; }
    { i CH3SH; j CH2CO; a 160.6; }
    { i CH2CO; j Furfural; a -163.7; }
    { i Furfural; j CH2CO; a 317.5; }
    { i CH2CO; j DOH; a 71.46; }
    { i DOH; j CH2CO; a 135.4; }
    { i CH2CO; j I; a 53.59; }
    { i I; j CH2CO; a 138.0; }
    { i CH2CO; j Br; a 245.2; }
    { i Br; j CH2CO; a -142.6; }
    { i CH2CO; j C_C; a -246.6; }
    { i C_C; j CH2CO; a 443.6; }
    { i CH2CO; j Me2SO; a -44.58; }
    { i Me2SO; j CH2CO; a 110.4; }
    { i CH2CO; j ClCC; a -34.57; }
    { i ClCC; j CH2CO; a -40.9; }
    { i CH2CO; j DMF; a -61.7; }
    { i DMF; j CH2CO; a 97.04; }
    { i CH2CO; j COO; a -18.8; }
    { i COO; j CH2CO; a 123.4; }
    { i CH2CO; j SiH2; a -588.9; }
    { i SiH2; j CH2CO; a 992.4; }
    { i CH2CO; j OCCOH; a 37.54; }
    { i OCCOH; j CH2CO; a 156.4; }
    { i CH2CO; j Thioph; a -162.6; }
    { i Thioph; j CH2CO; a 278.8; }
    { i CHO; j CCOO; a -110.3; }
    { i CCOO; j CHO; a 185.1; }
    { i CHO; j HCOO; a 766.0; }
    { i HCOO; j CHO; a -236.5; }
    { i CHO; j CH2O; a 304.1; }
    { i CH2O; j CHO; a -7.838; }
    { i CHO; j COOH; a 497.5; }
    { i COOH; j CHO; a -165.5; }
    { i CHO; j CCl; a 751.9; }
    { i CCl; j CHO; a -47.51; }
    { i CHO; j CCl2; a 67.52; }
    { i CCl2; j CHO; a 190.6; }
    { i CHO; j CCl3; a -483.7; }
    { i CCl3; j CHO; a 242.8; }
    { i CHO; j I; a 117.0; }
    { i I; j CHO; a 245.9; }
    { i CHO; j ACRY; a -339.2; }
    { i ACRY; j CHO; a 354.0; }
    { i CHO; j ClCC; a 172.4; }
    { i ClCC; j CHO; a 183.8; }
    { i CHO; j DMF; a -268.8; }
    { i DMF; j CHO; a 13.89; }
    { i CHO; j COO; a -275.5; }
    { i COO; j CHO; a 577.5; }
    { i CCOO; j HCOO; a -241.8; }
    { i HCOO; j CCOO; a 1167.0; }
    { i CCOO; j CH2O; a -235.7; }
    { i CH2O; j CCOO; a 461.3; }
    { i CCOO; j CNH; a -73.5; }
    { i CNH; j CCOO; a 136.0; }
    { i CCOO; j _C_3N; a -196.7; }
    { i _C_3N; j CCOO; a 2889.0; }
    { i CCOO; j ACNH2; a 475.5; }
    { i ACNH2; j CCOO; a -294.8; }
    { i CCOO; j CCN; a 494.6; }
    { i CCN; j CCOO; a -266.6; }
    { i CCOO; j COOH; a 660.2; }
    { i COOH; j CCOO; a -256.3; }
    { i CCOO; j CCl; a -34.74; }
    { i CCl; j CCOO; a 35.38; }
    { i CCOO; j CCl2; a 108.9; }
    { i CCl2; j CCOO; a -132.9; }
    { i CCOO; j CCl3; a -209.7; }
    { i CCl3; j CCOO; a 176.5; }
    { i CCOO; j CCl4; a 54.47; }
    { i CCl4; j CCOO; a 129.5; }
    { i CCOO; j ACCl; a 442.4; }
    { i ACCl; j CCOO; a -171.1; }
    { i CCOO; j CNO2; a -81.13; }
    { i CNO2; j CCOO; a 129.3; }
    { i CCOO; j CS2; a 183.0; }
    { i CS2; j CCOO; a 243.8; }
    { i CCOO; j Furfural; a 202.3; }
    { i Furfural; j CCOO; a -146.3; }
    { i CCOO; j DOH; a -101.7; }
    { i DOH; j CCOO; a 152.0; }
    { i CCOO; j I; a 148.3; }
    { i I; j CCOO; a 21.92; }
    { i CCOO; j Br; a 18.88; }
    { i Br; j CCOO; a 24.37; }
    { i CCOO; j Me2SO; a 52.08; }
    { i Me2SO; j CCOO; a 41.57; }
    { i CCOO; j ACRY; a -28.61; }
    { i ACRY; j CCOO; a 175.5; }
    { i CCOO; j ClCC; a -275.2; }
    { i ClCC; j CCOO; a 611.3; }
    { i CCOO; j DMF; a 85.33; }
    { i DMF; j CCOO; a -82.12; }
    { i CCOO; j COO; a 560.2; }
    { i COO; j CCOO; a -234.9; }
    { i CCOO; j OCCOH; a 151.8; }
    { i OCCOH; j CCOO; a -3.443; }
    { i HCOO; j CH2O; a -234.0; }
    { i CH2O; j HCOO; a 457.3; }
    { i HCOO; j Pyridine; a -233.4; }
    { i Pyridine; j HCOO; a 554.4; }
    { i HCOO; j CCN; a -47.25; }
    { i CCN; j HCOO; a 99.37; }
    { i HCOO; j COOH; a -268.1; }
    { i COOH; j HCOO; a 193.9; }
    { i HCOO; j CCl3; a -126.2; }
    { i CCl3; j HCOO; a 235.6; }
    { i HCOO; j CCl4; a 179.7; }
    { i CCl4; j HCOO; a 351.9; }
    { i HCOO; j ACCl; a 24.28; }
    { i ACCl; j HCOO; a 383.0; }
    { i HCOO; j CH3SH; a 103.9; }
    { i CH3SH; j HCOO; a 201.5; }
    { i HCOO; j ClCC; a -11.4; }
    { i ClCC; j HCOO; a 134.5; }
    { i HCOO; j DMF; a 308.9; }
    { i DMF; j HCOO; a -116.7; }
    { i HCOO; j COO; a -122.3; }
    { i COO; j HCOO; a 145.4; }
    { i CH2O; j CNH2; a -78.36; }
    { i CNH2; j CH2O; a 222.1; }
    { i CH2O; j CNH; a 251.5; }
    { i CNH; j CH2O; a -56.08; }
    { i CH2O; j _C_3N; a 5422.0; }
    { i _C_3N; j CH2O; a -194.1; }
    { i CH2O; j Pyridine; a 213.2; }
    { i Pyridine; j CH2O; a -156.1; }
    { i CH2O; j CCN; a -18.51; }
    { i CCN; j CH2O; a 38.81; }
    { i CH2O; j COOH; a 664.6; }
    { i COOH; j CH2O; a -338.5; }
    { i CH2O; j CCl; a 301.1; }
    { i CCl; j CH2O; a 225.4; }
    { i CH2O; j CCl2; a 137.8; }
    { i CCl2; j CH2O; a -197.7; }
    { i CH2O; j CCl3; a -154.3; }
    { i CCl3; j CH2O; a -20.93; }
    { i CH2O; j CCl4; a 47.67; }
    { i CCl4; j CH2O; a 113.9; }
    { i CH2O; j ACCl; a 134.8; }
    { i ACCl; j CH2O; a -25.15; }
    { i CH2O; j CNO2; a 95.18; }
    { i CNO2; j CH2O; a -94.49; }
    { i CH2O; j CS2; a 140.9; }
    { i CS2; j CH2O; a 112.4; }
    { i CH2O; j CH3SH; a -8.538; }
    { i CH3SH; j CH2O; a 63.71; }
    { i CH2O; j Furfural; a 170.1; }
    { i Furfural; j CH2O; a -87.31; }
    { i CH2O; j DOH; a -20.11; }
    { i DOH; j CH2O; a 9.207; }
    { i CH2O; j I; a -149.5; }
    { i I; j CH2O; a 476.6; }
    { i CH2O; j Br; a -202.3; }
    { i Br; j CH2O; a 736.4; }
    { i CH2O; j Me2SO; a 128.8; }
    { i Me2SO; j CH2O; a -93.51; }
    { i CH2O; j ClCC; a 240.2; }
    { i ClCC; j CH2O; a -217.9; }
    { i CH2O; j ACF; a -273.9; }
    { i ACF; j CH2O; a 167.1; }
    { i CH2O; j DMF; a 254.8; }
    { i DMF; j CH2O; a -158.2; }
    { i CH2O; j COO; a 417.0; }
    { i COO; j CH2O; a -247.8; }
    { i CH2O; j SiH2; a 1338.0; }
    { i SiH2; j CH2O; a 448.5; }
    { i CNH2; j CNH; a -107.2; }
    { i CNH; j CNH2; a 127.4; }
    { i CNH2; j _C_3N; a -41.11; }
    { i _C_3N; j CNH2; a 38.89; }
    { i CNH2; j ACNH2; a -200.7; }
    { i ACNH2; j CNH2; a -15.07; }
    { i CNH2; j CCN; a 358.9; }
    { i CCN; j CNH2; a -157.3; }
    { i CNH2; j CCl; a -82.92; }
    { i CCl; j CNH2; a 131.2; }
    { i CNH2; j CCl4; a -99.81; }
    { i CCl4; j CNH2; a 261.1; }
    { i CNH2; j ACCl; a 30.05; }
    { i ACCl; j CNH2; a 108.5; }
    { i CNH2; j CH3SH; a -70.14; }
    { i CH3SH; j CNH2; a 106.7; }
    { i CNH2; j DMF; a -164.0; }
    { i DMF; j CNH2; a 49.7; }
    { i CNH2; j SiH2; a -664.4; }
    { i SiH2; j CNH2; a 961.8; }
    { i CNH2; j SiO; a 275.9; }
    { i SiO; j CNH2; a -125.2; }
    { i CNH; j _C_3N; a -189.2; }
    { i _C_3N; j CNH; a 865.9; }
    { i CNH; j CCN; a 147.1; }
    { i CCN; j CNH; a -108.5; }
    { i CNH; j CCl4; a 71.23; }
    { i CCl4; j CNH; a 91.13; }
    { i CNH; j ACCl; a -18.93; }
    { i ACCl; j CNH; a 102.2; }
    { i CNH; j ACF; a 570.9; }
    { i ACF; j CNH; a -198.8; }
    { i CNH; j COO; a -38.77; }
    { i COO; j CNH; a 284.5; }
    { i CNH; j SiH2; a 448.1; }
    { i SiH2; j CNH; a 1464.0; }
    { i CNH; j SiO; a -1327.0; }
    { i SiO; j CNH; a 1604.0; }
    { i _C_3N; j CCl2; a -73.85; }
    { i CCl2; j _C_3N; a -141.4; }
    { i _C_3N; j CCl3; a -352.9; }
    { i CCl3; j _C_3N; a -293.7; }
    { i _C_3N; j CCl4; a -262.0; }
    { i CCl4; j _C_3N; a 316.9; }
    { i _C_3N; j ACCl; a -181.9; }
    { i ACCl; j _C_3N; a 2951.0; }
    { i _C_3N; j Me2SO; a 243.1; }
    { i Me2SO; j _C_3N; a -257.2; }
    { i _C_3N; j ACF; a -196.3; }
    { i ACF; j _C_3N; a 116.5; }
    { i _C_3N; j DMF; a 22.05; }
    { i DMF; j _C_3N; a -185.2; }
    { i ACNH2; j Pyridine; a 89.7; }
    { i Pyridine; j ACNH2; a 117.4; }
    { i ACNH2; j CCN; a -281.6; }
    { i CCN; j ACNH2; a 777.4; }
    { i ACNH2; j COOH; a -396.0; }
    { i COOH; j ACNH2; a 493.8; }
    { i ACNH2; j CCl; a 287.0; }
    { i CCl; j ACNH2; a 429.7; }
    { i ACNH2; j CCl2; a -111.0; }
    { i CCl2; j ACNH2; a 140.8; }
    { i ACNH2; j CCl4; a 822.0; }
    { i CCl4; j ACNH2; a 898.2; }
    { i ACNH2; j ACCl; a 617.5; }
    { i ACCl; j ACNH2; a 334.9; }
    { i ACNH2; j ACNO2; a -139.3; }
    { i ACNO2; j ACNH2; a 134.9; }
    { i ACNH2; j DOH; a 0.1; }
    { i DOH; j ACNH2; a 192.3; }
    { i ACNH2; j DMF; a -334.4; }
    { i DMF; j ACNH2; a 343.7; }
    { i ACNH2; j COO; a -89.42; }
    { i COO; j ACNH2; a -22.1; }
    { i Pyridine; j CCN; a -169.7; }
    { i CCN; j Pyridine; a 134.3; }
    { i Pyridine; j COOH; a -153.7; }
    { i COOH; j Pyridine; a -313.5; }
    { i Pyridine; j CCl2; a -351.6; }
    { i CCl2; j Pyridine; a 587.3; }
    { i Pyridine; j CCl3; a -114.7; }
    { i CCl3; j Pyridine; a 18.98; }
    { i Pyridine; j CCl4; a -205.3; }
    { i CCl4; j Pyridine; a 368.5; }
    { i Pyridine; j ACNO2; a 2845.0; }
    { i ACNO2; j Pyridine; a 2475.0; }
    { i Pyridine; j Br; a -60.78; }
    { i Br; j Pyridine; a -42.71; }
    { i Pyridine; j ClCC; a 160.7; }
    { i ClCC; j Pyridine; a 281.6; }
    { i Pyridine; j ACF; a -158.8; }
    { i ACF; j Pyridine; a 159.8; }
    { i Pyridine; j Thioph; a -136.6; }
    { i Thioph; j Pyridine; a 221.4; }
    { i CCN; j CCl; a 4.933; }
    { i CCl; j CCN; a 54.32; }
    { i CCN; j CCl2; a -152.7; }
    { i CCl2; j CCN; a 258.6; }
    { i CCN; j CCl3; a -15.62; }
    { i CCl3; j CCN; a 74.04; }
    { i CCN; j CCl4; a -54.86; }
    { i CCl4; j CCN; a 492.0; }
    { i CCN; j ACCl; a -4.624; }
    { i ACCl; j CCN; a 363.5; }
    { i CCN; j CNO2; a -0.515; }
    { i CNO2; j CCN; a 0.283; }
    { i CCN; j CS2; a 230.9; }
    { i CS2; j CCN; a 335.7; }
    { i CCN; j CH3SH; a 0.46; }
    { i CH3SH; j CCN; a 161.0; }
    { i CCN; j DOH; a 177.5; }
    { i DOH; j CCN; a 169.6; }
    { i CCN; j Br; a -62.17; }
    { i Br; j CCN; a 136.9; }
    { i CCN; j C_C; a -203.0; }
    { i C_C; j CCN; a 329.1; }
    { i CCN; j ACRY; a 81.57; }
    { i ACRY; j CCN; a -42.31; }
    { i CCN; j ClCC; a -55.77; }
    { i ClCC; j CCN; a 335.2; }
    { i CCN; j DMF; a -151.5; }
    { i DMF; j CCN; a 150.6; }
    { i CCN; j COO; a 120.3; }
    { i COO; j CCN; a -61.6; }
    { i CCN; j OCCOH; a 16.23; }
    { i OCCOH; j CCN; a 119.2; }
    { i COOH; j CCl; a 13.41; }
    { i CCl; j COOH; a 519.1; }
    { i COOH; j CCl2; a -44.7; }
    { i CCl2; j COOH; a 543.3; }
    { i COOH; j CCl3; a 39.63; }
    { i CCl3; j COOH; a 504.2; }
    { i COOH; j CCl4; a 183.4; }
    { i CCl4; j COOH; a 631.0; }
    { i COOH; j ACCl; a -79.08; }
    { i ACCl; j COOH; a 993.4; }
    { i COOH; j Furfural; a -208.9; }
    { i Furfural; j COOH; a 570.6; }
    { i COOH; j I; a 228.4; }
    { i I; j COOH; a 616.6; }
    { i COOH; j Br; a -95.0; }
    { i Br; j COOH; a 5256.0; }
    { i COOH; j Me2SO; a -463.6; }
    { i Me2SO; j COOH; a -180.2; }
    { i COOH; j ClCC; a -11.16; }
    { i ClCC; j COOH; a 898.2; }
    { i COOH; j DMF; a -228.0; }
    { i DMF; j COOH; a -97.77; }
    { i COOH; j COO; a -337.0; }
    { i COO; j COOH; a 1179.0; }
    { i COOH; j CON; a -322.3; }
    { i CON; j COOH; a -70.25; }
    { i CCl; j CCl2; a 108.3; }
    { i CCl2; j CCl; a -84.53; }
    { i CCl; j CCl3; a 249.2; }
    { i CCl3; j CCl; a -157.1; }
    { i CCl; j CCl4; a 62.42; }
    { i CCl4; j CCl; a 11.8; }
    { i CCl; j ACCl; a 153.0; }
    { i ACCl; j CCl; a -129.7; }
    { i CCl; j CNO2; a 32.73; }
    { i CNO2; j CCl; a 113.0; }
    { i CCl; j ACNO2; a 86.2; }
    { i ACNO2; j CCl; a 1971.0; }
    { i CCl; j CS2; a 450.1; }
    { i CS2; j CCl; a -73.09; }
    { i CCl; j CH3SH; a 59.02; }
    { i CH3SH; j CCl; a -27.94; }
    { i CCl; j Br; a 344.4; }
    { i Br; j CCl; a -262.3; }
    { i CCl; j ClCC; a -168.2; }
    { i ClCC; j CCl; a 383.2; }
    { i CCl; j COO; a 63.67; }
    { i COO; j CCl; a 182.2; }
    { i CCl2; j CCl4; a 56.33; }
    { i CCl4; j CCl2; a 17.97; }
    { i CCl2; j ACCl; a 223.1; }
    { i ACCl; j CCl2; a -8.309; }
    { i CCl2; j CNO2; a 108.9; }
    { i CNO2; j CCl2; a -9.639; }
    { i CCl2; j I; a 177.6; }
    { i I; j CCl2; a -40.82; }
    { i CCl2; j Br; a 315.9; }
    { i Br; j CCl2; a -174.5; }
    { i CCl2; j Me2SO; a 215.0; }
    { i Me2SO; j CCl2; a -215.0; }
    { i CCl2; j ClCC; a -91.8; }
    { i ClCC; j CCl2; a 301.9; }
    { i CCl2; j COO; a -96.87; }
    { i COO; j CCl2; a 305.4; }
    { i CCl2; j OCCOH; a 361.1; }
    { i OCCOH; j CCl2; a -194.7; }
    { i CCl3; j CCl4; a -30.1; }
    { i CCl4; j CCl3; a 51.9; }
    { i CCl3; j ACCl; a 192.1; }
    { i ACCl; j CCl3; a -0.227; }
    { i CCl3; j CS2; a 116.6; }
    { i CS2; j CCl3; a -26.06; }
    { i CCl3; j Furfural; a -64.38; }
    { i Furfural; j CCl3; a 48.48; }
    { i CCl3; j I; a 86.4; }
    { i I; j CCl3; a 21.76; }
    { i CCl3; j Me2SO; a 363.7; }
    { i Me2SO; j CCl3; a -343.6; }
    { i CCl3; j ClCC; a 111.2; }
    { i ClCC; j CCl3; a -149.8; }
    { i CCl3; j COO; a 255.8; }
    { i COO; j CCl3; a -193.0; }
    { i CCl3; j NMP; a -35.68; }
    { i NMP; j CCl3; a -196.2; }
    { i CCl3; j CH2S; a 565.9; }
    { i CH2S; j CCl3; a -363.1; }
    { i CCl4; j ACCl; a -75.97; }
    { i ACCl; j CCl4; a 248.4; }
    { i CCl4; j CNO2; a 490.9; }
    { i CNO2; j CCl4; a -34.68; }
    { i CCl4; j ACNO2; a 534.7; }
    { i ACNO2; j CCl4; a 514.6; }
    { i CCl4; j CS2; a 132.2; }
    { i CS2; j CCl4; a -60.71; }
    { i CCl4; j Furfural; a 546.7; }
    { i Furfural; j CCl4; a -133.1; }
    { i CCl4; j I; a 247.8; }
    { i I; j CCl4; a 48.49; }
    { i CCl4; j Br; a 146.6; }
    { i Br; j CCl4; a 77.55; }
    { i CCl4; j Me2SO; a 337.7; }
    { i Me2SO; j CCl4; a -58.43; }
    { i CCl4; j ACRY; a 369.5; }
    { i ACRY; j CCl4; a -85.15; }
    { i CCl4; j ClCC; a 187.1; }
    { i ClCC; j CCl4; a -134.2; }
    { i CCl4; j ACF; a 215.2; }
    { i ACF; j CCl4; a -124.6; }
    { i CCl4; j DMF; a 498.6; }
    { i DMF; j CCl4; a -186.7; }
    { i CCl4; j COO; a 256.5; }
    { i COO; j CCl4; a 335.7; }
    { i CCl4; j SiO; a 233.1; }
    { i SiO; j CCl4; a 70.81; }
    { i CCl4; j OCCOH; a 423.1; }
    { i OCCOH; j CCl4; a 3.163; }
    { i CCl4; j CH2S; a 63.95; }
    { i CH2S; j CCl4; a -11.3; }
    { i CCl4; j Thioph; a 108.5; }
    { i Thioph; j CCl4; a -79.34; }
    { i CCL4; j Sulfones; a 585.19; }
    { i Sulfones; j CCL4; a 75.04; }
    { i ACCl; j CNO2; a 132.7; }
    { i CNO2; j ACCl; a 132.9; }
    { i ACCl; j ACNO2; a 2213.0; }
    { i ACNO2; j ACCl; a -123.1; }
    { i ACCl; j Br; a 593.4; }
    { i Br; j ACCl; a -185.3; }
    { i ACCl; j COO; a -71.18; }
    { i COO; j ACCl; a 956.1; }
    { i ACCl; j NMP; a -209.7; }
    { i NMP; j ACCl; a 161.5; }
    { i ACCl; j OCCOH; a 434.1; }
    { i OCCOH; j ACCl; a 7.082; }
    { i CNO2; j ACNO2; a 533.2; }
    { i ACNO2; j CNO2; a -85.12; }
    { i CNO2; j CS2; a 320.2; }
    { i CS2; j CNO2; a 277.8; }
    { i CNO2; j DOH; a 139.8; }
    { i DOH; j CNO2; a 481.3; }
    { i CNO2; j I; a 304.3; }
    { i I; j CNO2; a 64.28; }
    { i CNO2; j Br; a 10.17; }
    { i Br; j CNO2; a 125.3; }
    { i CNO2; j C_C; a -27.7; }
    { i C_C; j CNO2; a 174.4; }
    { i CNO2; j ClCC; a 10.76; }
    { i ClCC; j CNO2; a 379.4; }
    { i CNO2; j DMF; a -223.1; }
    { i DMF; j CNO2; a 223.6; }
    { i CNO2; j COO; a 248.4; }
    { i COO; j CNO2; a -124.7; }
    { i CNO2; j CClF; a -218.9; }
    { i CClF; j CNO2; a 844.0; }
    { i CNO2; j Thioph; a -4.565; }
    { i Thioph; j CNO2; a 176.3; }
    { i ACNO2; j I; a 2990.0; }
    { i I; j ACNO2; a 2448.0; }
    { i ACNO2; j Br; a -124.0; }
    { i Br; j ACNO2; a 4228.0; }
    { i CS2; j I; a 292.7; }
    { i I; j CS2; a -27.545; }
    { i CS2; j ClCC; a -47.37; }
    { i ClCC; j CS2; a 167.9; }
    { i CS2; j COO; a 469.8; }
    { i COO; j CS2; a 885.5; }
    { i CH3SH; j Me2SO; a 31.66; }
    { i Me2SO; j CH3SH; a 85.7; }
    { i CH3SH; j DMF; a 78.92; }
    { i DMF; j CH3SH; a -71.0; }
    { i CH3SH; j NMP; a 1004.0; }
    { i NMP; j CH3SH; a -274.1; }
    { i CH3SH; j CH2S; a -18.27; }
    { i CH2S; j CH3SH; a 6.971; }
    { i Furfural; j COO; a 43.37; }
    { i COO; j Furfural; a -64.28; }
    { i DOH; j Me2SO; a -417.2; }
    { i Me2SO; j DOH; a 535.8; }
    { i DOH; j DMF; a 302.2; }
    { i DMF; j DOH; a -191.7; }
    { i DOH; j COO; a 347.8; }
    { i COO; j DOH; a -264.3; }
    { i DOH; j NMP; a -262.0; }
    { i NMP; j DOH; a 262.0; }
    { i DOH; j OCCOH; a -353.5; }
    { i OCCOH; j DOH; a 515.8; }
    { i I; j COO; a 68.55; }
    { i COO; j I; a 288.1; }
    { i Br; j Me2SO; a 32.9; }
    { i Me2SO; j Br; a -111.2; }
    { i Br; j COO; a -195.1; }
    { i COO; j Br; a 627.7; }
    { i C_C; j ClCC; a 2073.0; }
    { i ClCC; j C_C; a 631.5; }
    { i C_C; j DMF; a -119.8; }
    { i DMF; j C_C; a 6.699; }
    { i Me2SO; j DMF; a -97.71; }
    { i DMF; j Me2SO; a 136.6; }
    { i Me2SO; j COO; a 153.7; }
    { i COO; j Me2SO; a -29.34; }
    { i ACRY; j DMF; a -8.804; }
    { i DMF; j ACRY; a 5.15; }
    { i ACRY; j COO; a 423.4; }
    { i COO; j ACRY; a -53.91; }
    { i ClCC; j DMF; a 255.0; }
    { i DMF; j ClCC; a -137.7; }
    { i ClCC; j COO; a 730.8; }
    { i COO; j ClCC; a -198.0; }
    { i ClCC; j NMP; a 26.35; }
    { i NMP; j ClCC; a -66.31; }
    { i ClCC; j CH2S; a 2429.0; }
    { i CH2S; j ClCC; a 148.9; }
    { i ACF; j CF2; a -117.2; }
    { i CF2; j ACF; a 185.6; }
    { i DMF; j CF2; a -5.579; }
    { i CF2; j DMF; a 55.8; }
    { i DMF; j COO; a 72.31; }
    { i COO; j DMF; a -28.65; }
    { i CF2; j CClF; a 111.8; }
    { i CClF; j CF2; a -32.17; }
    { i COO; j OCCOH; a 122.4; }
    { i OCCOH; j COO; a 101.2; }
    { i SiH2; j SiO; a -2166.0; }
    { i SiO; j SiH2; a 745.3; }
    { i CH2; j OCOO; a 15165.7; }
    { i OCOO; j CH2; a -242.29; }
    { i OH; j OCOO; a 189.11; }
    { i OCOO; j OH; a 186.85; }
    { i CH3OH; j OCOO; a -3.59; }
    { i OCOO; j CH3OH; a 215.65; }
    { i ACOH; j OCOO; a 189.11; }
    { i OCOO; j ACOH; a 186.85; }
    { i CH2CO; j OCOO; a -187.74; }
    { i OCOO; j CH2CO; a 536.83; }
);
`,pe=`/*--------------------------------*- Choupo -*-----------------------*\\
  Component: Ethanol  (C2H6O, CAS 64-17-5)
  Sources: critical constants (Tc/Pc/omega/Tb/HvapTb/Vliq), Antoine
           coefficients, Cp polynomials and the ideal-gas formation datum
           (dHf_298/s_298, JANAF convention) are individual literature
           values -- primary re-citation pending (IST review).  The
           Andrade/Vogel viscosity fits are least-squares over literature
           mu(T), ~10-100 degC (see block comment); relativePermittivity
           24.3 (25 degC) carries the same pending re-citation.
\\*---------------------------------------------------------------------------*/

name        ethanol;
formula     C2H6O;
InChIKey    LFQSCWFLJHTTHZ-UHFFFAOYSA-N;
CAS         64-17-5;



MW          46.069;
Tc          513.92;
Pc          61.48;
omega       0.6490;
Tb          351.44;
HvapTb      38560;
Vliq        5.850e-5;
//  ANCHOR, never an input.  The engine DERIVES the Hildebrand
//  parameter from HvapTb and Vliq (the tree stores no derivative);
//  this is what ChemSep v8.3 computed independently, so the
//  derivation has something to be wrong against.
solubilityParameter 26140;   // Pa^0.5  [anchor, ChemSep v8.3, Artistic-2.0]


standardThermochemistry
{
    dHf_298   -234950.0;        // J/mol  -- ideal-gas reference
    s_298     281.620;         // J/(mol·K)  -- third-law absolute

    //  TRANSITION datum, not a second formation datum: liquid at 1 bar to the
    //  IDEAL gas at 1 bar, 298.15 K. 42.46 kJ/mol: Majer & Svoboda, "Enthalpies
    //  of Vaporization of Organic Compounds" (Blackwell, Oxford 1985), as
    //  tabulated by the NIST Chemistry WebBook (read 2026-12-19; the book
    //  itself was not opened):
    //  https://webbook.nist.gov/cgi/cbook.cgi?ID=C64175&Units=SI&Mask=4&Type=HVAP
    //  To the ideal gas and not to the real vapour: the CRC Handbook, 82nd ed.,
    //  "Enthalpy of Vaporization", prints 42.32 at 25 C for the real vapour,
    //  and the difference, 0.14, has the sign and size of the correction Psat
    //  (T dB/dT - B) at 298.15 K, 0.18 kJ/mol, with B from Tsonopoulos (Poling
    //  et al., 5th ed., Eq. 4-5.4) on this record's Tc, Pc and omega and a
    //  dipole of 1.7 D.
    //  Calorimetry on that page, real vapour: 42.26 +/- 0.02 (Polak & Benson
    //  1971), 42.30 +/- 0.08 (Wadso 1966), 42.2 +/- 0.1 (McCurdy & Laidler
    //  1963), i.e. 42.4 to 42.5 to the ideal gas. UNCERTAINTY 0.1 kJ/mol, that
    //  spread.
    vaporisation
    {
        dH_298   42460;        // J/mol
        checks                 // SI, absolute tolerances; read by the record gates
        {
            liquidHf298 { value -277600; tolerance 420; }       // J/mol, Green 1960 (NIST); Chao & Rossini 1965: -277.0 +/- 0.3
            liquidS298  { value 159.86;  tolerance 1.0; }       // J/(mol K), Haida et al. 1977 (NIST); 160.7 and 161.21 stand beside it
        }
    }
}
vaporPressure
{
    model         Antoine;
    coefficients  (5.37229   1670.409   -40.191);
    Trange        (273  369);
}

idealGasHeatCapacity
{
    model         polynomial;
    coefficients  (9.014   0.2141   -8.39e-5   1.373e-9);
    Trange        (200  1500);
}

liquidHeatCapacity
{
    model         polynomial;
    // Cp [J/(mol K)] = a0 + a1 T + a2 T^2 + a3 T^3, Zabransky RECOMMENDED (provenance.liquidHeatCapacity)
    // Supplement II (2010), "Parameters of cubic spline polynomials (42.5.3)", p. 013103-204,
    // type p, segment 290.0-378.2 K (uncertainty II): C/R = sum_j A(j+1) (T/100)^j with
    // A1 = 3.543 40+1, A2 = -2.399 25+1, A3 = 7.09467, A4 = -5.087 05-1, R = 8.31451 J/(mol K);
    // a_j = R A(j+1) / 100^j, exact:
    coefficients  (294.61634734  -1.99485881175  0.00589887046617  -4.22963280955e-6);
    Trange        (290  378.2);
}

// Liquid transport (v0.62+).  associationFactor = Wilke-Chang phi (solvent).
// liquidViscosity: ln(mu/Pa.s) = A + B/T (Andrade) or A + B/(T-C) (Vogel),
// fitted to literature mu(T) over ~10-100 degC.
associationFactor  1.5;
//  PREFERRED: vogel (DEV.md 4c C398 slice (b)).  Both laws were fitted to the
//  same data window (~10-100 degC); vogel is the three-parameter fit, so it
//  is the closer of the two inside it, and it is the law most cases name
//  (water: 23 case directories write Vogel, 3 Andrade; ethanol: 2 and 1).
//  It is the record's one value of the property when a case's block names
//  no model; a case word (\`model Andrade;\`) still pins its own law, so no
//  shipped number moves.
liquidViscosity
{
    preferred vogel;
    andrade { A -12.6467; B 1736.8; }
    vogel   { A -10.8798; B 796.9; C 101.5; }
}

relativePermittivity 24.3;   // dielectric constant, 25 C (for mixed-solvent eNRTL / drowning-out)

uniquac
{
    r   2.1055;
    q   1.9720;     // van der Waals structural constants (Abrams & Prausnitz,
                    // AIChE J. 21 (1975) 116; tabulated in Poling, Prausnitz &
                    // O'Connell, 5th ed., UNIQUAC r,q)
}

pcsaft
{
    // Associating (2B: one donor + one acceptor, the alcohol OH) -- the
    // ethanol set of Gross & Sadowski 2002, fitted WITH the association
    // term; the segment trio below is meaningless without assocScheme 2B.
    m           2.3827;
    sigma       3.1771;
    epsilonK    198.24;
    assocScheme 2B;
    epsAB_K     2653.4;
    kappaAB     0.032384;
    source      "Gross & Sadowski, Ind. Eng. Chem. Res. 41 (2002) 5510, Table 1 (2B ethanol)";
}

groups
{
    joback ( { group CH3; count 1; } { group CH2; count 1; } { group OH; count 1; } );
    unifac ( { group CH3; count 1; } { group CH2; count 1; } { group OH; count 1; } );
    unifacDortmund ( { group CH3; count 1; } { group CH2; count 1; } { group OH_p; count 1; } );   // C408 (c): S 1-propanol, Table III p. 182-183
}

cosmo
{
    VT2005
    {
        model       COSMOSAC;
        variant     "2002";
        source      "VT-2005 sigma-profile database (Mullins et al., Ind. Eng. Chem. Res. 45 (2006) 4389; DFT-COSMO), file VT2005-0478-PROF.txt bundled in usnistgov/COSMOSAC; CAS 64-17-5";
        licence     externalRestricted;   // VT-2005: redistribution NOT confirmed -- values NOT shipped
        installed   false;                 // install your own copy: bin/choupo-import-cosmo (-> data/local/cosmo/VT2005/)
    }
}

// ---- Aqueous-speciation FACTS (substance-level, classifier-read) ----
// Curated fact: ethanol does NOT participate in the aqueous speciation
// network at this thermodynamic level (pKa ~ 15.9 -- negligible).  This
// says nothing about aqueous reactions in general (esterification etc.
// belong to reaction sets, not to equilibrium speciation).
aqueousSpeciation  none;

liquidThermalConductivity
{
    chemsepEq16
    {
        A     0;
        B     91.79242856;
        C     -1.927404767;
        D     -0.0006273520589;
        E     0;
        Tmin  276.51;
        Tmax  342.82;
    }
}

surfaceTension
{
    A     0.04575792011;
    B     0;
    Tc    513.92;
    n     0.8696437677;
    Tmin  274.77;
    Tmax  333.2;
}

//  HANSEN solubility-parameter triple (DEV.md 4c C428 (b); a model's fact about
//  the pure liquid, read by \`hansenMixture\` and the Explorer's solvent lens).
//  Hansen 1967 thesis, Table 2.1 row 3 "Ethanol 99.9%", revised placements:
//  delta_d = 7.73, delta_p = 4.3, delta_h = 9.5 (cal/cm3)^0.5, x sqrt(4.184e6) = 2045.4828.
hansen
{
    dD    15811.6;        // Pa^0.5   = 7.73 (cal/cm3)^0.5, thesis Table 2.1 row 3
    dP    8795.6;        // Pa^0.5   = 4.3
    dH    19432.1;        // Pa^0.5   = 9.5
    Tref  298.15 K;       // adopted: the thesis prints no temperature beside Table 2.1
}

provenance
{
    liquidHeatCapacity
    {
        origin        literature;
        method        "Zabransky et al. recommended isobaric heat capacity, cubic spline segment 290.0-378.2 K (their Eq. 19, C/R = sum_j A(j+1) (T/100)^j with R = 8.31451 J/(mol K)): A1 = 3.54340e1, A2 = -2.39925e1, A3 = 7.09467, A4 = -5.08705e-1, converted to the record's polynomial in T (a_j = R A(j+1) / 100^j); the segment covers 298.15 K to Tb (DEV.md 4c C536)";
        source        "Zabransky, M.; Ruzicka, V.; Domalski, E.S.; et al. Heat Capacity of Liquids: Critical Review and Recommended Values. Supplement II. J. Phys. Chem. Ref. Data 39 (2010) 013103, Table 42.5.3 (parameters of cubic spline polynomials, type p), p. 013103-204";
        doi           "10.1063/1.3182831";
        uncertainty   "level II (below 0.3 %), the evaluators' assignment over 290.0-378.2 K";
        transcribedBy "hand-transcribed from the PDF and read back against the page image (C536, 2026-12-21)";
        reviewStatus  interim;
        review        { by none; }
        reviewReason  "transcribed by a model from the review's parameter table and read back once against the page image; not yet read back by a human";
    }
    hansen
    {
        origin        literature;
        method        "Hansen 1967 thesis, Table 2.1 row 3 (Ethanol 99.9%), revised placements; (cal/cm3)^0.5 x 2045.4828 -> Pa^0.5";
        citation      "Hansen, C. M., The Three Dimensional Solubility Parameter and Solvent Diffusion Coefficient, doctoral dissertation, Danish Technical Press, Copenhagen (1967), Table 2.1 (pages 18-19), row 3; no DOI";
        reviewStatus  interim;
        notes         "transcribed from the page image 2026-10-21; Tref 298.15 K adopted, the thesis states no temperature beside the table";
    }
    liquidThermalConductivity
    {
        origin        fitted;
        method        "least squares on ln y of ln(k/(W/m/K)) = C + B/T + D T (chemsepEq16 with A = 0, E = 0), 3 parameter(s), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 1.023833;
        Trange        (276.51 342.82);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C327)";
        evidence
        (
                { doi "10.1016/j.fluid.2018.06.004"; articleSha256 "cbc64b4801a6e20fa6335290890fee5d35b950ca84ea2aea5d95ca116e881eb7"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2019.112263"; articleSha256 "9234373bea2a15b13de175384f1761c9853d80c9a810223d83f3e12f053df203"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2018.05.019"; articleSha256 "0c8173bfabc5b4ce7a6159d4b1bd18179bfb44cd57919167fb34fbe35085773f"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2019.06.014"; articleSha256 "016fb1ac36496930f48756857f64c0ae6708f7f82d82bff5f15ae2264c9829e1"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.8b01147"; articleSha256 "855d5d8c5e2eda3b21f3fd12b33716775d57845a2567c6e093e66ae47408f5fe"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/je301171y"; articleSha256 "ac484c3e30dd5f585ec6ebcd5331c0bfa5e360fcafd7308bfae6b6a05402f84f"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/je400268t"; articleSha256 "9fd33b974cf55325019b5d63352a091fc791dd2d8ed99ecb2143701ff1a24f69"; pointsKept 7; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     7;
            pointsKept  39;
            pointsDropped 0;
            dropped     "none";
            aad_pct     0.491076;
            max_pct     1.023833;
        }
    }
    surfaceTension
    {
        origin        fitted;
        method        "least squares on ln sigma of sigma/(N/m) = A tau^n, tau = 1 - T/Tc (A, n; B = 0; Tc the record's own), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 4.040404;
        Trange        (274.77 333.2);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C328)";
        evidence
        (
                { doi "10.1016/j.fluid.2009.07.010"; articleSha256 "053d0eaafe411a6ab6e34dead9eaccdb98658f4e11fa1fd93f1a55dcdb4c093e"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2013.10.060"; articleSha256 "de76782a2fd1df2d17334b1d62d1b75117c0b94e3412624b76038c8693beb7f4"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2010.03.022"; articleSha256 "5f71e1a6182c8057796ef29db10ceac56965f2993a00cf75e985b23699b40679"; pointsKept 19; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2011.04.005"; articleSha256 "a7b05586197ad0a0a6f228b7b556b4f1e0880db94e2f12c836a6c578e90148ad"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2011.10.013"; articleSha256 "105c8e0ba0946e2af6a699a87b91253f87a7d0fb172d53767bceced30bfb8be9"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2012.01.023"; articleSha256 "f3949f0524aa5e8ebeb25c82c847b16f5267e3a31088f658ca7d1f3969fe66a7"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2012.02.017"; articleSha256 "cd6140d30b0fbde52814138655662a0888555a67d1f194c5a9299aa84cee5410"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2012.02.027"; articleSha256 "33c55eba407c283000cbecf92fdda5e64843758a6359e89566f3d72a977fff9a"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2013.04.015"; articleSha256 "1acb7464119df183aafb3b3f3eb236862e6844b6b3cd7fbe65f30ee75fda68be"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2014.07.001"; articleSha256 "ce030785b416ae5a4d6e6cbbe1cacc44db11bf857774e3e51d4bf23906198d0b"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2016.06.004"; articleSha256 "e137c1a70aa75fcb0ee488a576a2de8c0d7768b2ca2f5e79815e8f728cf3eced"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2018.08.004"; articleSha256 "f52337d7ad90bfa6df494302240d592fc00765e0c9f9d848dcfacc234b8e37bd"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2019.03.014"; articleSha256 "96844ae157bc6fe12808189c27bb2bf298d7409fdd2a692bfd14ac99d07d0e75"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.tca.2019.178383"; articleSha256 "378e853b7ee2f706089038df3dfcab5e0eed4d4ceb108a880feb11de5d1c844f"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.5b00903"; articleSha256 "b569274b029d1a82fc7713dc7372886f4feec02795d8bf3e24b4734058e0f50b"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.8b00086"; articleSha256 "24383c3980526116721910b9b4b4c5813435c98c1c6b7ce09eb7613b8a91f6b1"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.8b01000"; articleSha256 "7e5953673c63d681b0eef647e7792aefccb4ecc42b4fbfcfba078160b9c5aefe"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je025639s"; articleSha256 "18ce38f8c2f6cd384a6e431383cb5c9f0a5fd10d44abab90d9689f83a7453544"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/je034053i"; articleSha256 "58002216e63149d757731207284eae199c294d28508ea8c856b89d1a207c9ebe"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je050519g"; articleSha256 "34f63043a57a854ef49d720f1fe02e2067b14e70edc25747ae33150b979ddf22"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je0601208"; articleSha256 "098cc280826fddd727e44819a96aa865374b05abf52aaef526b2a1183d61bb77"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/je060139a"; articleSha256 "99d9c8568380490ee56c770c95c2b21e7c365ca4d9e27d132f1fa68a5a53444c"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/je200215d"; articleSha256 "1d2d704c7a136ace82c5fa2a077aa7bd062e8d3dcf2d4f3e83ad4d89b924b71f"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je200793z"; articleSha256 "7ee6d905ede1ad4775b923c35bac96f0df26c379d07c45789258123409956a62"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/je201009c"; articleSha256 "1957c83e7343b66e0dc3f67edee2e6064a0041962160a6594f1d60f25457432b"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/je201140q"; articleSha256 "4a2eca2490b726a3d87fa960c94c7abf2ca4693cbc809e9effee16e2a0283d2c"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je400004j"; articleSha256 "9d402b71f417e3bd90ce1de45d97df235e1f855f1d2819ee82eb32ebaeb38406"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je400683g"; articleSha256 "67df0c8761f70214aa98f9903892db921c6d66c454087fc0de3734b51db4eefb"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je500205z"; articleSha256 "de6213bfca9b4754a45493cf576de2d8280b507501a96f8997111b9e6268070c"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je700215z"; articleSha256 "04b0dd82e89d20c525af6feb85ca13bfb2c9afd397cbd4661bf189968327f7e4"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/je700647x"; articleSha256 "11e2e28b67cb3f4a2418931aadbfa73540b44be0d0e25b78e67699ee09cd3e6f"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je9004068"; articleSha256 "2679f488324c47984b70dc24ecaaef3ea40bb747be653830068e57e378669144"; pointsKept 1; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     32;
            pointsKept  114;
            pointsDropped 0;
            dropped     "none";
            aad_pct     2.151604;
            max_pct     4.040404;
        }
    }
}
`,le=`/*--------------------------------*- Choupo -*-----------------------*\\
  Component: Water  (H2O, CAS 7732-18-5)
  Vapour pressure: the IAPWS saturation equation (IAPWS SR1-86(1992),
           Eq. 1; printed with the same six coefficients as Eq. (2.5) of
           Wagner & Pruss, J. Phys. Chem. Ref. Data 31 (2002) 387, p. 399),
           vapour-pressure model \`Wagner\`, reduced by Tc = 647.096 K and
           pc = 22.064 MPa -- NOT by this record's own Tc 647.14 K below,
           which the equation must not use.  Valid 273.16-647.096 K.  It
           reproduces SR1-86's Table 1 (611.657 Pa at 273.16 K, 101325.015 Pa
           at 373.1243 K, 22.064 MPa at 647.096 K) to 1.5e-7 and the IF97
           region-4 equation to 1.8e-4.  Until 2026-11-16 this block was an
           Antoine fit that was +2.47 % high at 373.15 K (so it put water's
           normal boiling point at 372.45 K), +6.4 % at 423 K and +18 % at
           573 K; the architect replaced it (CLAUDE.md rule 00: the
           reservation to Vitor was lifted) because every case that prices
           water's vapour pressure inherited the error.  Water has ONE home
           for its saturation curve: this block.  (The PHREEQC-convention
           gas-liquid record chemistry/water-vapour-equilibrium.dat states
           the same curve as a dissolution constant and is derived from it;
           see that record.)  A case that wants the IAPWS-IF97 pure-fluid
           route instead still declares \`pureFluids { water { method IF97; } }\`.
  Sources: critical constants (Tc/Pc/omega/Tb/HvapTb/Vliq), the Cp
           polynomials and the ideal-gas formation datum
           (dHf_298/s_298, JANAF convention) are individual literature
           values -- primary re-citation pending (IST review).  K_b/K_f
           and the Andrade/Vogel viscosity fits repeat the same pending
           re-citation at their blocks; UNIQUAC r,q are the van der Waals
           values (Abrams-Prausnitz) as used by Popken 2000, Table 2.
  Cross-checks against primaries (2026-09-27; values NOT changed, because
  a changed value here moves goldens once the sealed mirrors are re-imported,
  and that is Vitor's to see first):
    Pc      220.64 bar  = IAPWS SR1-86(1992) Sec. 2, pc = 22.064 MPa (agrees).
    Tc      647.14 K    ; SR1-86 Sec. 2 gives 647.096 K on ITS-90 and notes
                          it is the IAPS 1983 value converted to ITS-90
                          (0.044 K apart).
    Tb      373.15 K    ; SR1-86 Table 1: p = 101325 Pa at 373.1243 K.
    HvapTb  40660 J/mol ; SR1-86 Table 1 at 373.1243 K: h'' - h' =
                          2675.7 - 419.05 kJ/kg = 40653.5 J/mol at MW 18.015.
    omega   0.3449      ; from SR1-86 Eq. 1 at T = 0.7 x 647.096 K: 0.3443.
    dHf_298 (gas)       = CODATA Key Values (Cox, Wagman & Medvedev 1989),
                          H2O(g): -241.826 +/- 0.040 kJ/mol (agrees).
    s_298   (gas)       ; CODATA Key Values: 188.835 +/- 0.010 J/(mol K);
                          this record's 188.834 is inside that uncertainty.
    The LIQUID's formation datum is NOT stored here (one formation datum per
    component; check_record_form).  The engine DERIVES it from the gas datum
    through \`vaporisation { dH_298 }\` below, a CODATA difference, and lands on
    the CODATA Key Value for H2O(l), -285.830 +/- 0.040 kJ/mol.  Until
    2026-12-19 the bridge was the Watson latent heat at 298.15 K, which put
    the liquid at -286.40 kJ/mol.
\\*---------------------------------------------------------------------------*/

name        water;
formula     H2O;
InChIKey    XLYOFNOQVPJJNP-UHFFFAOYSA-N;
CAS         7732-18-5;

//  The substance-level fact the SystemClassifier contract requires of every
//  component inside an electrolyte system (settled 2026-07-26; ABSENT is
//  UNKNOWN and is refused there, with the curation remedy named).  The
//  solvent takes no part in the speciation NETWORK as a solute: it IS the
//  medium.  Its autoprotolysis is a network reaction with its own record,
//  and its VLE is the Raoult leg (p_w = a_w * psat) declared by the phase's
//  property method -- not an equilibrium constant.
//  PROMOTED from the flashComplex case 2026-08-02: it was the ONE genuinely
//  case-carried fact among ten records, and its absence here is why that
//  case had to mirror water at all.
aqueousSpeciation  none;

MW          18.015;
Tc          647.14;
Pc          220.64;
omega       0.3449;
Tb          373.15;
HvapTb      40660;
Vliq        1.807e-5;
//  ANCHOR, never an input.  The engine DERIVES the Hildebrand
//  parameter from HvapTb and Vliq (the tree stores no derivative);
//  this is what ChemSep v8.3 computed independently, so the
//  derivation has something to be wrong against.
solubilityParameter 47860;   // Pa^0.5  [anchor, ChemSep v8.3, Artistic-2.0]
diffusionVolume  13.1;          // Fuller diffusion volume [-]


standardThermochemistry
{
    dHf_298   -241826.0;        // J/mol  -- ideal-gas reference
    s_298     188.834;         // J/(mol·K)  -- third-law absolute
    referenceState idealGas;   // explicit: these two are the GAS-phase datum

    //  TRANSITION datum, not a second formation datum: liquid at 1 bar to the
    //  IDEAL gas at 1 bar, 298.15 K.  CODATA Key Values (Cox, Wagman & Medvedev
    //  1989): H2O(g) -241.826 +/- 0.040 less H2O(l) -285.830 +/- 0.040 kJ/mol.
    //  (The engine's liquid lives at Psat(298.15 K) = 3.17 kPa, not at 1 bar:
    //  1.6 J/mol, neglected.)  Its S and G follow from Psat and are not stored.
    vaporisation
    {
        dH_298   44004;        // J/mol
        checks                 // SI, absolute tolerances; read by the record gates
        {
            liquidHf298 { value -285830; tolerance 40; }       // J/mol, CODATA
            liquidS298  { value 69.95;   tolerance 0.03; }     // J/(mol K), CODATA
            //  G_l against the real vapour, phi_sat and v_l from the equation
            realVapour  { equation IAPWS95; temperatures (273.16 298.15 373.15 423.15); tolerance 5; }
        }
    }
}
vaporPressure
{
    //  IAPWS SR1-86(1992) Eq. 1:  ln(p/pc) = (Tc/T) sum a_i u^e_i ,  u = 1 - T/Tc ,
    //  with the reducing constants of the release, Tc = 647.096 K and
    //  pc = 22.064 MPa (its Sec. 2), NOT this record's Tc.  Coefficients as
    //  printed in Wagner & Pruss 2002, Eq. (2.5), p. 399.
    model         Wagner;
    reducing      { T 647.096 K;  P 22.064 MPa; }
    exponents     (1 1.5 3 3.5 4 7.5);
    coefficients  (-7.85951783  1.84408259  -11.7866497  22.6807411  -15.9618719  1.80122502);
    Trange        (273.16  647.096);
}

idealGasHeatCapacity
{
    model         polynomial;
    coefficients  (32.243   1.924e-3   1.0555e-5   -3.596e-9);
    Trange        (200  1500);
}

liquidHeatCapacity
{
    //  DERIVED, not transcribed: bin/curate/fit_water_liquid_cp.py fits the isobaric
    //  cp of liquid water from the tree's IAPWS-95 kernel on the isobar the liquid
    //  surface lives on (P_ref = psat(298.15 K), about 3.17 kPa), degree 7, over
    //  the window below; the script prints the residual and rewrites this block.
    //  It replaces the constant 75.5 J/(mol K) (Trange 273 373).
    //  Largest cp residual 0.033 %, integrated H from 298.15 K within 0.1 J/mol.
    model         polynomial;
    coefficients  (3163.68803744459  -52.18912802423  0.374262199485233  -0.00147469461451508  3.44293637308295e-06  -4.75412193473235e-09  3.58647148703227e-12  -1.13526101402812e-15);
    Trange        (273.16  523.15);
    extrapolation linear;   // outside Trange: the tangent at the edge, announced (degree 7 diverges there)
    check { formulation IAPWS-95; }   // evaluated over Trange within R6-95's own cp uncertainty
}

// Ebulioscopic / cryoscopic constants for water (v0.28+):
//   K_b = 0.512 K * kg / mol  (boiling-point elevation, ΔT = K_b · m)
//   K_f = 1.853 K * kg / mol  (freezing-point depression, ΔT = K_f · m)
// Reference: individual literature values -- primary re-citation pending (IST review).
//
// K_b IS AN ANCHOR, NOT THE ANSWER (2026-08-05).  The engine DERIVES it from
// this record's own Tb / MW / HvapTb -- K_b = R*Tb^2*M/dHvap -- and uses the
// value below only to validate that derivation, announcing the comparison.
// The two had drifted 0.18 % apart, which fed straight into every BPE.
//
// K_f IS AN ANCHOR TOO, since 2026-08-07 -- and it reached that status by the
// route its own note demanded.  For one day this paragraph said K_f was
// REFERENCE-ONLY: parsed, consumed by nothing, and underivable because no
// record in the tree declared a heat of fusion.  Both halves stopped being
// true the moment the \`sublimation { Hfus }\` (now the ice law, below) and \`triplePoint { T }\` blocks
// below were curated.  The engine now derives
//
//     K_f = R * Tf^2 * M / dHfus  =  1.862 K.kg/mol
//
// from this record's own triple-point temperature, MW and the heat of fusion
// its \`solidPhases.iceIh.fusion\` law implies there (6002 J/mol; 6008 before
// that law carried the crystal, named-phases S2), and the 1.853
// below validates that derivation exactly as 0.512 validates K_b.  They are
// 0.39 % apart: two independent primaries disagreeing is a FINDING, not an
// error, and the calorimetric datum is the one that wins.
//  ---- FUSION: the datum the freezing model needs -------------------------
//  Added 2026-08-07 for SolidPhase's pure-crystal reference fugacity.  Before
//  this, ZERO of the 247 component records carried a fusion enthalpy -- the
//  two apparent matches in the tree were both COMMENTS explaining its absence,
//  including the one twelve lines above.
//
//  CROSS-CHECKED AGAINST THIS RECORD'S OWN K_f, which is the point of putting
//  them in the same file:
//
//      K_f = R Tf^2 M / dHfus = 8.3145 x 273.15^2 x 0.0180153 / 6008
//          = 1.8602        against the declared K_f 1.853
//
//  0.4 % apart.  Two independent primaries disagreeing is a FINDING, not an
//  error, and the direction is settled by the K_b precedent (2026-08-05):
//  dHfus is the MEASURED calorimetric datum and K_f is the DERIVED dilute
//  limit, so K_f became the validating anchor and stopped being a status
//  note -- which is what the paragraph above now records.
triplePoint
{
    T    273.16;        // K
    P    611.657;       // Pa
    //  source: IAPWS, the triple point of ordinary water; T is the pre-2019
    //  defining fixed point of the kelvin and is still the accepted value.
}

//  ---- ICE Ih: the crystal of water is anchored to its LIQUID ---------------
//  The \`fusion\` anchor of the pure-phase door (named-phases design sec. 3.1):
//
//      G_ice(T) = G_liq(T) - dG_fus(T),   dG_fus = -R T ln(p_ice/p_liq)
//
//  with ln p_ice the Murphy & Koop (2005) eq. (7), p. 1542, and ln p_liq their
//  eq. (10), p. 1543 (supercooled liquid included), each ln(p/Pa):
//
//      ice     a0 + a1/T + a2 ln T + a3 T
//      liquid  b0 + b1/T + b2 ln T + b3 T + tanh(b4 (T - b5)) (b6 + b7/T + b8 ln T + b9 T)
//
//  dS_fus, dH_fus (= R T^2 d ln r/dT) and dCp_fus follow by Gibbs-Helmholtz, so
//  the equilibrium (freezing point, ice liquidus), the enthalpy and the entropy
//  of the crystal are ONE law.  Murphy & Koop's own check value is the fusion
//  enthalpy this law implies at 273.15 K, 6001.9 J/mol, against the IAPWS
//  calorimetric 6008 J/mol (333.4 J/g x 18.0153 g/mol, IAPWS R14-08 / Feistel &
//  Wagner 2006): 0.10 % apart.  The \`Hfus 6008\` that stood in a retired
//  \`sublimation {}\` block is no longer a second source: it is this block's
//  \`check\`.  Outside Trange the law is refused by name.
solidPhases
{
    iceIh
    {
        fusion
        {
            model    murphyKoop2005;
            ice      (9.550426 -5723.265 3.53068 -0.00728332);
            liquid   (54.842763 -6763.22 -4.210 0.000367 0.0415 218.8 53.878 -1331.22 -9.44523 0.014025);
            Trange   (123 332);
            check    { T 273.15 K; quantity Hfus; value 6008 J/mol; tolerance 0.005; }
        }
        //  Feistel & Wagner (2006) / IAPWS R10-06: rho(ice Ih, 273.16 K, 611.657 Pa) = 916.709 kg/m3.
        molarVolume { model constant; value 1.96528e-5; }   // m3/mol
    }
}

ebulioscopic
{
    K_b   0.512;
    K_f   1.853;    // ANCHOR: the engine derives 1.862 from the ice law's dH_fus at triplePoint.T
}

// Liquid transport (v0.62+).  associationFactor = Wilke-Chang phi (solvent).
// liquidViscosity: ln(mu/Pa.s) = A + B/T (Andrade) or A + B/(T-C) (Vogel),
// fitted to literature mu(T) over ~10-100 degC.
associationFactor  2.6;
//  PREFERRED: vogel (DEV.md 4c C398 slice (b)).  Both laws were fitted to the
//  same data window (~10-100 degC); vogel is the three-parameter fit, so it
//  is the closer of the two inside it, and it is the law most cases name
//  (water: 23 case directories write Vogel, 3 Andrade; ethanol: 2 and 1).
//  It is the record's one value of the property when a case's block names
//  no model; a case word (\`model Andrade;\`) still pins its own law, so no
//  shipped number moves.
liquidViscosity
{
    preferred vogel;
    andrade { A -13.03; B 1796.1; }
    vogel   { A -10.5366; B 541.4; C 144.0; }
}

//  ---- LIQUID THERMAL CONDUCTIVITY (added 2026-09-27) -----------------------
//  Form 16 of the ChemSep equation set (the model key \`chemsepEq16\`),
//      k [W/(m K)] = A + exp(B/T + C + D T + E T^2),
//  with coefficients DERIVED here -- not transcribed from any databank -- by
//  a least-squares fit to the IAPWS 2011 thermal-conductivity formulation of
//  ordinary water (IAPWS R15-11, Plzen 2011, eqs. 15-17, Tables 1-2) along the
//  SATURATED-LIQUID line, 273.16-573.15 K in 1 K steps (300 points).  The
//  formulation is the one already in the tree (src/thermo/iapws/
//  IAPWSTransport.cpp, verified against the release's own Table 4 on every
//  run), evaluated at the IAPWS-IF97 region-1 density on psat(T)
//  (src/thermo/iapws/IF97.cpp, verified against the IF97 release tables).
//
//  THE FIT, AND ITS RESIDUAL, since a fitted record without its residual is a
//  number nobody can check.  Form 16 is over-parameterised for water: a free
//  A runs off to minus infinity (the form degenerates into a polynomial in
//  the exponent), so A is FIXED by the curator at -1 W/(m K) and B, C, D, E
//  are the weighted linear least-squares solution for ln(k - A) (weight
//  ((k-A)/k)^2, i.e. relative error in k).  Against the IAPWS values the
//  fit's RMS relative deviation is 0.14 % and its MAXIMUM is 0.64 %, at the
//  triple point (+0.64 %); at 298.16 K it is -0.18 %, at 373.16 K +0.07 %,
//  at 473.16 K -0.02 % and at 572.16 K +0.45 %.  The formulation's OWN
//  estimated uncertainty on the saturated-liquid line is 0.7 % (R15-11
//  Sec. 2.5), so the fit adds less than the formulation already carries.
//
//  WHAT IT IS NOT.  (1) It is the BACKGROUND conductivity only: the kernel
//  omits the release's critical-enhancement term, which grows toward Tc and
//  is not quantified here -- that, not the fit, is why the window stops at
//  573.15 K.  (2) It is the SATURATED liquid; the pressure dependence of a
//  compressed liquid is small but not modelled by a T-only form.  (3) No
//  corpus case reads it today: no case selects \`chemsepEq16\` with water in
//  its component list (one props case selects the predictive SatoRiedel,
//  which reads no record block), and \`chemsepEq16\` REFUSED water by name
//  before this block existed.  So this block moves no golden.
liquidThermalConductivity
{
    chemsepEq16
    {
        A     -1.0;
        B     -128.61843;
        C     0.89906926;
        D     0.00048843274;
        E     -1.5744065e-06;
        Tmin  273.16;
        Tmax  573.15;
        //  CHECK (DEV.md 4c C398 U3, and the ruling on \`check {}\` of
        //  2026-11-14): this law was fitted to a reference formulation the
        //  tree itself evaluates -- IAPWS R15-11 on the IF97 saturated-liquid
        //  density (src/thermo/iapws/IAPWSTransport.cpp) -- so no value is
        //  stored here: bin/curate/check_record_law_values EVALUATES the
        //  formulation over this law's window (273.16-573.15 K) and requires
        //  the law within the formulation's own uncertainty there (0.7 %,
        //  R15-11 Sec. 2.5).  A coefficient in another unit or a logarithm in
        //  another base misses by orders of magnitude.
        check { formulation IAPWS-R15-11; }
    }
}

surfaceTension
{
    A     0.1171452505;
    B     0;
    Tc    647.14;
    n     0.7997567931;
    Tmin  249.9;
    Tmax  353.15;
}

//  The cubic's alpha function, fitted BY CURATION to this record's own vapour-pressure
//  law (C408 slice 0): bin/curate/fit_alpha_function.py writes it, never a table.  Read only when a case
//  selects \`alphaFunction MathiasCopeman;\` on that cubic.
cubicAlpha
{
    SRK
    {
        form    MathiasCopeman;
        c1      1.093148;
        c2      -0.67094674;
        c3      0.69182682;
        Trange  (273.16 634.1972);   // K, the fitted window: the law's own, cut at 0.98 Tc where the law reaches higher
    }
    PengRobinson
    {
        form    MathiasCopeman;
        c1      0.91825576;
        c2      -0.32975741;
        c3      0.31981107;
        Trange  (273.16 634.1972);   // K, the fitted window: the law's own, cut at 0.98 Tc where the law reaches higher
    }
}

//  HANSEN solubility-parameter triple (DEV.md 4c C428; read by \`hansenMixture\`
//  and the Explorer's solvent lens).  Hansen 1969, Table I row B05 "Water":
//  delta_d = 6.0, delta_p = 15.3, delta_h = 16.7 (cal/cm3)^0.5, x sqrt(4.184e6) = 2045.4828.
hansen
{
    dD    12272.9;        // Pa^0.5   = 6.0 (cal/cm3)^0.5, Table I row B05
    dP    31295.9;        // Pa^0.5   = 15.3
    dH    34159.6;        // Pa^0.5   = 16.7
    Tref  298.15 K;       // adopted: the paper prints no temperature beside Table I
}

provenance
{
    hansen
    {
        origin        literature;
        method        "Hansen 1969, Table I row B05 (Water); (cal/cm3)^0.5 x 2045.4828 -> Pa^0.5";
        citation      "Hansen, C. M., The universality of the solubility parameter, Ind. Eng. Chem. Prod. Res. Dev. 8 (1969) 2-11, Table I (p. 4), row B05; doi 10.1021/i360029a002";
        reviewStatus  interim;
        notes         "table I marks this row as 'values uncertain'; transcribed from the page image 2026-11-25 (one reading of the image, diffed against two OCR layers); Tref 298.15 K adopted, the paper states no temperature beside Table I";
    }
    standardThermochemistry
    {
        vaporisation
        {
            origin       literature;
            method       "difference of the CODATA Key Values dHf(298.15 K) of H2O(g) and H2O(l), both at 1 bar";
            citation     "Cox, J. D., Wagman, D. D. and Medvedev, V. A., CODATA Key Values for Thermodynamics, Hemisphere, New York (1989); https://www.codata.info/resources/databases/key1.html";
            uncertainty  "each enthalpy +/- 40 J/mol; the source prints none for the difference; the tree's IAPWS-IF97 gives 44013.5 J/mol";
            replaces     "the Watson estimate from HvapTb, 44575.6 J/mol";
        }
    }
    solidPhases
    {
        iceIh
        {
            origin       literature;
            method       "fusion Gibbs energy -R T ln(p_ice/p_liq), the coefficients transcribed from Murphy & Koop 2005 eq. (7) (ice, p. 1542) and eq. (10) (liquid and supercooled liquid, p. 1543); molar volume 18.01528 g/mol over IAPWS R10-06 rho_ice";
            citation     "Murphy, D. M. and Koop, T., Review of the vapour pressures of ice and supercooled water for atmospheric applications, Q. J. R. Meteorol. Soc. 131 (2005) 1539-1565, doi 10.1256/qj.04.94, eqs. (7) and (10); Feistel, R. and Wagner, W., J. Phys. Chem. Ref. Data 35 (2006) 1021, doi 10.1063/1.2183324 (Ih density, heat of fusion)";
            validity     (123 332);
            uncertainty  "dH_fus(273.15 K) = 6001.9 J/mol against IAPWS 6008 (-0.10 %); against Feistel & Wagner 2006 between -0.04 % and -0.13 % at the three temperatures compared (-0.08 % at 273.15 K)";
        }
    }
    vaporPressure
    {
        origin       literature;
        method       "Wagner equation transcribed from IAPWS SR1-86(1992) Eq. 1, coefficients and reducing constants as printed in Wagner & Pruss 2002 Eq. (2.5), p. 399";
        citation     "IAPWS SR1-86(1992), Revised Supplementary Release on Saturation Properties of Ordinary Water Substance, Eq. 1 and Sec. 2; Wagner & Pruss, J. Phys. Chem. Ref. Data 31, 387 (2002), Eq. (2.5)";
        validity     (273.16 647.096);
        uncertainty  "reproduces the release's Table 1 to 1.5e-7 relative and agrees with the tree's IF97 region-4 equation to 1.8e-4 over 273.16-623.15 K";
        replaces     "Antoine (5.40221 1838.675 -31.737), Trange (273 373): +2.47 % at 373.15 K, +6.4 % at 423 K against this equation";
    }
    liquidHeatCapacity
    {
        origin        regressed;
        method        "weighted least squares (relative error in cp) of a degree-7 polynomial in T to the isobaric cp of liquid water from the tree's IAPWS-95 kernel on the isobar P_ref = psat(298.15 K) of the engine's liquid surface, 500 points 273.16-523.15 K";
        fittedBy      "bin/curate/fit_water_liquid_cp.py";
        validity      (273.16 523.15);
        uncertainty   "fit residual vs IAPWS-95: RMS 0.006 %, max 0.033 % in cp; integrated H from 298.15 K within 0.1 J/mol; R6-95 states 0.1 % for liquid cp at these states (Fig. 3)";
        notes         "IAPWS R6-95(2018) Sec. 6, Fig. 3: attribution to IAPWS; nothing is claimed outside Trange, where cp continues along the tangent at the edge (extrapolation linear; the script prints it against the kernel)";
    }
    liquidThermalConductivity
    {
        origin        regressed;
        method        "least-squares fit of ChemSep form 16 (A fixed at -1) to IAPWS R15-11 background conductivity of saturated liquid water, rho from IAPWS-IF97 region 1 at psat(T), 300 points 273.16-573.15 K";
        validity      (273.16 573.15);
        uncertainty   "fit residual vs IAPWS R15-11: RMS 0.14 %, max 0.64 % (at 273.16 K); critical enhancement omitted";
        notes         "IAPWS R15-11 cover page: publication in whole or in part is allowed in all countries provided that attribution is given to IAPWS";
    }
    surfaceTension
    {
        origin        fitted;
        method        "least squares on ln sigma of sigma/(N/m) = A tau^n, tau = 1 - T/Tc (A, n; B = 0; Tc the record's own), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 2.710171;
        Trange        (249.9 353.15);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C328)";
        evidence
        (
                { doi "10.1007/s10765-010-0725-9"; articleSha256 "570a1285ebe8035e1242edafe3150d605a910ad3ba9ea982e2bb8a59fc5da485"; pointsKept 15; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2007.05.029"; articleSha256 "f06f6dbbb8dd2782658f7418f2aceebfb92b5eac7ec5429dc8354696fa234d5b"; pointsKept 6; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2009.07.010"; articleSha256 "053d0eaafe411a6ab6e34dead9eaccdb98658f4e11fa1fd93f1a55dcdb4c093e"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2012.01.014"; articleSha256 "bc60a290a278322f5a65a65e7a24e129b84e4e6b8ec1ae4b3ffa047d1d3156a9"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2012.05.007"; articleSha256 "f32e921270d73de51be837083782f85e3e158b161284fcf9142b071e3a7ea9a3"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2014.12.040"; articleSha256 "f9cfdcab0386a53af6fc50263296cbdc01a02097e145f7128f3c9fa04bd827b1"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2015.03.040"; articleSha256 "aafcac987d98a7c0e274e7a80af0ecf7df9acf02c029667b9c2bf741004271ea"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2015.07.022"; articleSha256 "e678dc6e57b787e2da7b4a56a45d9854ed41325ff4d242d765804edca9df6c2a"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2018.08.011"; articleSha256 "dfb669ab50867ca5488075aad5f1ff96f242cf4aa745e3f23aad4476a34b4d34"; pointsKept 6; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2009.07.018"; articleSha256 "e3f285767094f57d02c6162bc22289f4fb84257f68c722596abf043f6b2fd57f"; pointsKept 6; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2010.09.003"; articleSha256 "af418740f9a2d90df5f9d6a0d4a77d4cc8515bbe7418ea29d132ffd168209ad3"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2012.01.023"; articleSha256 "f3949f0524aa5e8ebeb25c82c847b16f5267e3a31088f658ca7d1f3969fe66a7"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2012.02.027"; articleSha256 "33c55eba407c283000cbecf92fdda5e64843758a6359e89566f3d72a977fff9a"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2013.04.015"; articleSha256 "1acb7464119df183aafb3b3f3eb236862e6844b6b3cd7fbe65f30ee75fda68be"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2013.05.037"; articleSha256 "8bbe873ad5384f6c62324a20ed6bdebd474c983a39fb8f849e52859c2dc9bf8b"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2013.10.010"; articleSha256 "36c54a513c4389dcea57580afa19e5163f76d36f8280db01e35ca294e7c407f5"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2014.02.012"; articleSha256 "6d56adbb984c97e19c53c3a03ad10b7049944eb0fa44c6844048b00b730fc948"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2014.05.001"; articleSha256 "9e481c3101372a0007ef0fff5e002e782d6c9cd2850d856f52e763c1d050468d"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2015.08.006"; articleSha256 "ad9750d7582efab9e50c3f82bb3d96cd45da683ecd34f46c4baae7307a0638b9"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2016.04.003"; articleSha256 "ed2ab8279a98bedd2d1d084a9abf5fe122ed132963dff953d15712d7ecb9911a"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2016.06.004"; articleSha256 "e137c1a70aa75fcb0ee488a576a2de8c0d7768b2ca2f5e79815e8f728cf3eced"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2016.10.007"; articleSha256 "37c7ef15f113594320223d186fda0a72178d9d98a065e2d18c78cf816cdd99ea"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2016.12.022"; articleSha256 "021b4483153bd65964c2a2064d64f1efabe82fc3fb07214c0c5e04a44bba634f"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2017.01.007"; articleSha256 "8c16c69ab37571e1914b274f6f41b8a46c595a8a165570f12434ac6dccd2a7c4"; pointsKept 8; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2017.08.024"; articleSha256 "6dc72a738c8f278cc0f0c3305ecb6ffd13a0701a85a6d4e2710ffc1f06ca00d3"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2017.12.011"; articleSha256 "7a14640be386a5a68775bfe476b685b6c737c1d977157dc160d3985907568ca6"; pointsKept 10; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2018.05.013"; articleSha256 "88e9f9d1b9ed1a8d31b3bd592c8611aba3f4ffcdfa694ed510d75021159836e8"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2018.12.021"; articleSha256 "799dcc754d85f36ef4500833e53ce7582271f06b87d4b6acd382b919fcb64272"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2018.12.042"; articleSha256 "8b199618d74134df2752192dabc9cf23ebc4e0a713d059c78acf0dac1443e583"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.tca.2012.05.025"; articleSha256 "58fdf59b1fb72f9965e58e6fe4016a2f02e55d659f92a6164bb669e64d562580"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.tca.2019.01.018"; articleSha256 "b0a45ddf2381fce6a088ecdfc3919d994ce67c8bf17a5114aaee33d8c043cb1f"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.5b00447"; articleSha256 "bf672a988ed99f6ca8c6ace5fcaa46f0e36af19622b668ae688ae772ec4dd518"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.5b00485"; articleSha256 "053508d543eeea66eabbb08fbab2508d545de87e8864095528b53f4c4723f178"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.5b00776"; articleSha256 "0150113e40c48bacc65294ba9ff30cd36604215e0454ec5dca375869b872f9af"; pointsKept 33; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.5b00944"; articleSha256 "9693e4fe53b84a20c96d34fba6711bbc3bbd42fafd03246d6a0287ee9de8d060"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.7b00042"; articleSha256 "9dfb44062c8bfc1bfa96319601c16392dd4775ccf29e1d0c01a343a9136f453b"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.7b00503"; articleSha256 "64bd92798e4657da9d48fe301f7cbd35a7773534c947d62017830bbb15e9de01"; pointsKept 8; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.7b00519"; articleSha256 "772cddb3df1531f776d3d6e4b74bebee8411fae93ce0b3b96a3312f019fc2388"; pointsKept 127; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.8b00086"; articleSha256 "24383c3980526116721910b9b4b4c5813435c98c1c6b7ce09eb7613b8a91f6b1"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.8b00372"; articleSha256 "74e88e20639b7e7705b1041588eeaf3508d679cf3c1f12262c0d20f0a8e67307"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.8b00492"; articleSha256 "8937f439e11c9d92098e87d90c88088a55b4b2955f8688d67167add742a8da4c"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.9b00026"; articleSha256 "e2b6a00b526f1289e60e5465ad9d31a623035657177263fc328e166e810f66b7"; pointsKept 29; pointsDropped 0; provenance measured; }
                { doi "10.1021/je020048n"; articleSha256 "95fcf726dae4c03f2044f30a2996824e930cab2a291a4768f9cb40b5ec85e4b5"; pointsKept 6; pointsDropped 0; provenance measured; }
                { doi "10.1021/je030173e"; articleSha256 "c744d991ba21c75e975e551cbaee4b8c977870e28af9e1dc3182f64f715a4209"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je034225b"; articleSha256 "6b31fd45e84891d59087132e8fa1504e5edec768dabd598ff11f1413be760ed5"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je049932z"; articleSha256 "470cef4b29cbf9a7fad3ff3526800ccff77b1685e65c9e3e876d74a833b32975"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je049955d"; articleSha256 "aff3676a3f5f5e9c7868500d7c25df386abdcece1c9b8fe3502814b49629ab12"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je050202g"; articleSha256 "8bbcb8bd222f09779b02feaedfbc23525c44a11325e1be8f04ce7519119cf3ad"; pointsKept 2; pointsDropped 0; provenance measured; }
                { doi "10.1021/je1001329"; articleSha256 "2f3c50c0936e840296bf1eb65b4e3beaf43b0bd482044fb1706c65f532fbb546"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je200659c"; articleSha256 "a0c9fec49933eb318973f66e78fd809b73a065ae610e2cffd8d51e6b3b2a23b2"; pointsKept 8; pointsDropped 0; provenance measured; }
                { doi "10.1021/je301279x"; articleSha256 "e51f5fe53ec04189f2bf727046c420392fd221748d1aee92b023723f99245539"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/je400004j"; articleSha256 "9d402b71f417e3bd90ce1de45d97df235e1f855f1d2819ee82eb32ebaeb38406"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je700536m"; articleSha256 "0e67e799bafd6786e5cf7f11b97f19d6ff4468c9b64cf3f6d4cab4298ea8ccaa"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/je900337a"; articleSha256 "948a26666cf554a19bf572ef3342f0d19298fb9140728fe617735e25d05bd647"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je900962v"; articleSha256 "2d394078d96ae121af0e32c3b79cb97f0c63c4707abfa4d05868f149aa713d7e"; pointsKept 1; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     55;
            pointsKept  368;
            pointsDropped 0;
            dropped     "none";
            aad_pct     0.542756;
            max_pct     2.710171;
        }
    }
    cubicAlpha
    {
        SRK
        {
            origin        derived;
            method        "least squares in ln Psat of the SRK cubic's pure-component saturation pressure against this record's own vapour-pressure law (Wagner (reducing 647.096 K, 22.064 MPa; the record's own equation), 273.16-647.096 K; the cubic's fit window is cut at 0.98 Tc = 634.20 K), 41 points over the law's window; Mathias-Copeman form as printed in Poling et al., 5th ed., Table 4-7; sqrt(alpha) kept positive to Tc";
            methodVersion "bin/curate/fit_alpha_function.py";
            fittedTo      "vaporPressure";
            window        (273.16 634.1972);
            maxDeviation_pct  0.6546;   // |Psat_cubic/Psat_law - 1| over the window, 201 points
            defaultDeviation_pct  34.127;   // the same, with the default alpha function
            valueSha256   "40631c76fdda650378ada6a60e8f7768ebde7fd76999a2d257396d265e555b8e";   // sha256 of "SRK MathiasCopeman 1.093148 -0.67094674 0.69182682 273.16 634.1972"
            uncertainty   "in-sample: the constants reproduce THIS record's law over its window; outside it they extrapolate and above Tc only c1 acts";
            reviewStatus  autoPromoted;
            review        { by none; }
            reviewReason  "computed by a machine from the record's own law; not yet read back by a human";
        }
        PengRobinson
        {
            origin        derived;
            method        "least squares in ln Psat of the PengRobinson cubic's pure-component saturation pressure against this record's own vapour-pressure law (Wagner (reducing 647.096 K, 22.064 MPa; the record's own equation), 273.16-647.096 K; the cubic's fit window is cut at 0.98 Tc = 634.20 K), 41 points over the law's window; Mathias-Copeman form as printed in Poling et al., 5th ed., Table 4-7; sqrt(alpha) kept positive to Tc";
            methodVersion "bin/curate/fit_alpha_function.py";
            fittedTo      "vaporPressure";
            window        (273.16 634.1972);
            maxDeviation_pct  0.5064;   // |Psat_cubic/Psat_law - 1| over the window, 201 points
            defaultDeviation_pct  21.296;   // the same, with the default alpha function
            valueSha256   "a45fd4d84a293221a820b2a4d88b364069d4112a041505dfa5ef248aded59d47";   // sha256 of "PengRobinson MathiasCopeman 0.91825576 -0.32975741 0.31981107 273.16 634.1972"
            uncertainty   "in-sample: the constants reproduce THIS record's law over its window; outside it they extrapolate and above Tc only c1 acts";
            reviewStatus  autoPromoted;
            review        { by none; }
            reviewReason  "computed by a machine from the record's own law; not yet read back by a human";
        }
    }
}

groups
{
    unifac ( { group H2O; count 1; } );
    unifacDortmund ( { group H2O; count 1; } );   // C408 (c): P water, Table III p. 182-183
}

uniquac
{
    r   0.9200;
    q   1.4000;     // van der Waals (Abrams-Prausnitz), as used by Popken 2000 Table 2
}

pcsaft
{
    // Associating (2B: one donor + one acceptor) -- the water set of
    // Gross & Sadowski 2002, whose Table 1 lists water with TWO
    // association sites: this parameter set was FITTED AS 2B and is
    // meaningless under any other scheme (curated first as 4C, which
    // over-associated so strongly the ethanol/water flash collapsed --
    // the scheme is part of the fit, not a free choice).  A 4C water
    // from later literature is a DIFFERENT parameter set; curate it as
    // its own trio if ever needed.  Known published trade-off of this
    // set: Psat accurate (about -0.2% at 358 K, +4% at 298 K) while the
    // ambient liquid density reads about -7.5% (922 kg/m3 vs 997).
    m           1.0656;
    sigma       3.0007;
    epsilonK    366.51;
    assocScheme 2B;
    epsAB_K     2500.7;
    kappaAB     0.034868;
    source      "Gross & Sadowski, Ind. Eng. Chem. Res. 41 (2002) 5510, Table 1 (water, 2 sites)";
}

cosmo
{
    VT2005
    {
        model       COSMOSAC;
        variant     "2002";
        source      "VT-2005 sigma-profile database (Mullins et al., Ind. Eng. Chem. Res. 45 (2006) 4389; DFT-COSMO), file VT2005-1076-PROF.txt bundled in usnistgov/COSMOSAC; CAS 7732-18-5";
        licence     externalRestricted;   // VT-2005: redistribution NOT confirmed -- values NOT shipped
        installed   false;                 // install your own copy: bin/choupo-import-cosmo (-> data/local/cosmo/VT2005/)
    }
}
`,ke=`/*--------------------------------*- Choupo -*-----------------------*\\
  Component: Acetone  (C3H6O, CAS 67-64-1)
  Sources:   constants + vapour pressure cross-checked against CoolProp
             7.2.0 (MIT) within ~1%.  Ideal-gas formation properties and
             liquid Cp are individual literature values -- primary
             re-citation pending (IST review).
\\*---------------------------------------------------------------------------*/

name        acetone;
formula     C3H6O;
CAS         67-64-1;



MW          58.080;        // kg/kmol
Tc          508.10;        // K
Pc          47.01;         // bar
omega       0.3070;        // [-]   acentric factor
Tb          329.22;        // K     normal boiling point
HvapTb      29100;         // J/mol latent heat at Tb
Vliq        7.35e-5;       // m³/mol liquid molar volume at 25 °C (73.5 cm³/mol)
//  ANCHOR, never an input.  The engine DERIVES the Hildebrand
//  parameter from HvapTb and Vliq (the tree stores no derivative);
//  this is what ChemSep v8.3 computed independently, so the
//  derivation has something to be wrong against.
solubilityParameter 19730;   // Pa^0.5  [anchor, ChemSep v8.3, Artistic-2.0]

standardThermochemistry
{
    dHf_298   -217100.0;      // J/mol  -- ideal-gas reference
    s_298     295.30;         // J/(mol·K) -- third-law absolute

    //  Liquid at 1 bar to the IDEAL gas at 1 bar, 298.15 K (a transition datum).
    //  31.52 kJ/mol = 31.35 to the real vapour (ChemSep v8.3,
    //  equation 106 at 298.15 K, 178.45-508.15 K)
    //  + 0.17 from it to the ideal gas, Psat (T dB/dT - B), Psat 3.06e+04 Pa, B from
    //  Tsonopoulos (Poling et al., 5th ed., Eq. 4-5.4) on Tc, Pc and omega.
    //  Held to 3 % by the slope of measured vapour pressures near 298 K, located through the
    //  ThermoML archive, articles not opened:
    //  doi:10.1016/j.fluid.2008.06.006,
    //  doi:10.1021/je060174h,
    //  doi:10.1021/je7005924
    //  Computed by bin/curate/vaporisation_data.py.
    vaporisation
    {
        dH_298   31520;        // J/mol
        checks                 // SI, absolute tolerances; read by the record gates
        {
            //  gas datum less the slope of the measured vapour pressures, regressed by the script
            liquidHf298 { value -248687; tolerance 946; }       // J/mol
        }
    }
}
vaporPressure
{
    model         Antoine;
    // log10(Psat [bar]) = A - B / (T[K] + C)   -- Psat(Tb) = 1.009 bar (check)
    coefficients  (4.42448   1312.253   -32.445);
    Trange        (259.16  507.60);
}

idealGasHeatCapacity
{
    model         polynomial;
    // Cp [J/(mol·K)] = a0 + a1*T + a2*T^2 + a3*T^3   -- Cp(298) = 73.4
    coefficients  (6.301   0.2606   -1.253e-4   2.038e-8);
    Trange        (200  1500);
}

liquidHeatCapacity
{
    model         polynomial;
    // approximate constant ~125 J/(mol·K) over 250-330 K
    coefficients  (125.0);
    Trange        (250  330);
}

liquidViscosity
{
    chemsepEq101
    {
        A     -50.27157576;
        B     2612.345613;
        C     5.867617121;
        D     0;
        E     0;
        Tmin  278.15;
        Tmax  318.15;
    }
}

surfaceTension
{
    A     0.06433202026;
    B     0;
    Tc    508.1;
    n     1.148525802;
    Tmin  287.81;
    Tmax  328.15;
}

//  HANSEN solubility-parameter triple (DEV.md 4c C428; a model's fact about
//  the pure liquid, read by \`hansenMixture\` and the Explorer's solvent lens).
//  Hansen 1967 thesis, Table 2.1 row 29 "Acetone", revised placements:
//  delta_d = 7.58, delta_p = 5.1, delta_h = 3.4 (cal/cm3)^0.5, x sqrt(4.184e6) = 2045.4828.
hansen
{
    dD    15504.8;        // Pa^0.5   = 7.58 (cal/cm3)^0.5, thesis Table 2.1 row 29
    dP    10432.0;        // Pa^0.5   = 5.1
    dH    6954.6;        // Pa^0.5   = 3.4
    Tref  298.15 K;       // adopted: the thesis prints no temperature beside Table 2.1
}

InChIKey    CSCPPACGZOOCGX-UHFFFAOYSA-N;
liquidThermalConductivity
{
    chemsepEq16
    {
        A     0;
        B     0;
        C     -1.1602068;
        D     -0.00237106;
        E     0;
        Tmin  200.0;
        Tmax  329.3;
    }
}

provenance
{
    liquidThermalConductivity { origin predictive; method "Choupo property networks"; confidence screening; }
    hansen
    {
        origin        literature;
        method        "Hansen 1967 thesis, Table 2.1 row 29 (Acetone), revised placements; (cal/cm3)^0.5 x 2045.4828 -> Pa^0.5";
        citation      "Hansen, C. M., The Three Dimensional Solubility Parameter and Solvent Diffusion Coefficient, doctoral dissertation, Danish Technical Press, Copenhagen (1967), Table 2.1 (pages 18-19); no DOI. Cross-check read on the page image: Hansen, Ind. Eng. Chem. Prod. Res. Dev. 8 (1969) 2, doi 10.1021/i360029a002, Table I row K01: 7.58 / 5.1 / 3.4, identical";
        reviewStatus  interim;
        notes         "transcribed from the thesis page image 2026-10-21; cross-read on the 1969 paper's page image 2026-11-17 (same three digits); Tref 298.15 K adopted, the thesis states no temperature beside the table";
    }
    uniquac
    {
        origin        definition;
        method        "sum of UNIFAC group R_k/Q_k: r = sum nu_k R_k = 2.5735, q = sum nu_k Q_k = 2.3360 over the record's unifac groups (1 CH3 + 1 CH3CO)";
        citation      "R_k and Q_k of Hansen, Rasmussen, Fredenslund, Schiller & Gmehling, Ind. Eng. Chem. Res. 30 (1991) 2352, as tabulated in data/standards/parameters/UNIFAC/groups.dat; the group sum of Fredenslund, Jones & Prausnitz, AIChE J. 21 (1975) 1086";
    }
    vaporPressure  "cross-checked against CoolProp 7.2.0 (MIT) within ~1%";
    constants      "cross-checked against CoolProp 7.2.0 (MIT) within ~1%";
    standardThermochemistry "individual literature value -- primary re-citation pending (IST review)";
    liquidViscosity
    {
        origin        fitted;
        method        "least squares on ln y of ln(mu/Pa.s) = A + B/T + C ln T (chemsepEq101 with D = 0), 3 parameter(s), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 4.228159;
        Trange        (278.15 318.15);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C327)";
        evidence
        (
                { doi "10.1016/j.fluid.2018.10.024"; articleSha256 "21a90db0bde4de1de3fbb09443aba9d1102250e059ed455409e4f6467ba8f17f"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2005.08.002"; articleSha256 "2cad6523ec40199c85aa51d32401f7d50e545cc18c5c6da73050f8a726c959d0"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2009.12.008"; articleSha256 "7f73a3afce223818daba76bd71bc71a7ccc7a21f66f931327db773f1b50e0916"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je034203p"; articleSha256 "3e8a5266c028e5bb57d9440437688b08195e9267cc0c0cd6953afe4096cd10f0"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je034204h"; articleSha256 "1e369c75b4dcc82bd0775e2aaa0b2eac5d2b519cd07d28481e1a6eae690e85ce"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je050010l"; articleSha256 "2866b0f3b43126f3d6d0e194a7e2826b3437940395bf276d03e0c2a82723bef1"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je050110r"; articleSha256 "78a8089761d5b638fca254dacd5e8c065f11fa8745af380b0dee01f88f407e93"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je8001128"; articleSha256 "bb7deb6b0c30968df30249d7e945491442e247769b1575fc0f1270c2b6226266"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je900523k"; articleSha256 "189a494a252a525c1fba6b65903a8ceed830da39ce5834cec238b901b6361b4e"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je900535d"; articleSha256 "47a647617cd30496cef3b292b75a2823b7668c433035a3b15cc52f087207d54a"; pointsKept 8; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     10;
            pointsKept  31;
            pointsDropped 0;
            dropped     "none";
            aad_pct     1.963710;
            max_pct     4.228159;
        }
    }
    surfaceTension
    {
        origin        fitted;
        method        "least squares on ln sigma of sigma/(N/m) = A tau^n, tau = 1 - T/Tc (A, n; B = 0; Tc the record's own), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 2.905962;
        Trange        (287.81 328.15);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C328)";
        evidence
        (
                { doi "10.1016/j.fluid.2008.06.006"; articleSha256 "52dbf010232bc160ad7a38c6261f759b10374ce373a3e69a9d27ddf6a8856f6f"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2008.08.012"; articleSha256 "deea2a0e67fa87fbb9e27e9cc529289a0398dee31453b1ad9671acfcd9c71f83"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je0201323"; articleSha256 "c7899aaf15ed19de424bcb6afad7cea63591d5a6ed367ba3ddc3594b5cd6c1ff"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/je0341763"; articleSha256 "b135448fe54dad323af363adc5b1a5dbdb35d7950ac4f6e40fc7eda945bb01c3"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je500205z"; articleSha256 "de6213bfca9b4754a45493cf576de2d8280b507501a96f8997111b9e6268070c"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je7000182"; articleSha256 "a357c52d16273d9ff1cb88313d92333d4bea38227942a55660db17e8c1bced54"; pointsKept 5; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     6;
            pointsKept  14;
            pointsDropped 0;
            dropped     "none";
            aad_pct     1.906626;
            max_pct     2.905962;
        }
    }
    vaporisation
    {
        origin        literature;
        method        "ChemSep v8.3 heat of vaporisation, equation 106 at 298.15 K (31.35 kJ/mol, real vapour), plus the second-virial correction to the ideal gas (0.17 kJ/mol); bin/curate/vaporisation_data.py";
        citation      "ChemSep pure-component databank v8.3, Artistic-2.0, by CAS";
        uncertainty   "3 % of the heat: the band within which a second route agrees";
    }
}

// Molecular group decomposition, per method (the curation RECIPE: a group-
// contribution estimator / UNIFAC reads it from HERE instead of re-typed per
// case).  Method-keyed because Joback groups != UNIFAC groups.  Acetone = CH3-CO-CH3.
// UNIQUAC van der Waals volume r and surface area q: the sum of the
// record's own UNIFAC groups (1 CH3 + 1 CH3CO), R_k/Q_k of Hansen et al. 1991
// (DEV.md 4c C294; bin/curate/uniquac_rq_from_groups.py).
uniquac
{
    r   2.5735;
    q   2.3360;
}

groups
{
    joback ( { group CH3; count 2; } { group ketone; count 1; } );
    unifac ( { group CH3; count 1; } { group CH3CO; count 1; } );
    unifacDortmund ( { group CH3; count 1; } { group CH3CO; count 1; } );   // C408 (c): S 2-butanone, Table III p. 182-183
}

diffusionVolume  67.7;   // Fuller (FSG revised: 3C+6H+O) -- enables Lewis-number wet-bulb

cosmo
{
    VT2005
    {
        model       COSMOSAC;
        variant     "2002";
        source      "VT-2005 sigma-profile database (Mullins et al., Ind. Eng. Chem. Res. 45 (2006) 4389; DFT-COSMO), file VT2005-0438-PROF.txt bundled in usnistgov/COSMOSAC; CAS 67-64-1";
        licence     externalRestricted;   // VT-2005: redistribution NOT confirmed -- values NOT shipped
        installed   false;                 // install your own copy: bin/choupo-import-cosmo (-> data/local/cosmo/VT2005/)
    }
    LVPP-HFTZVP-2018
    {
        model       COSMOSAC;
        variant     "LVPP-HFTZVP-2018";
        protocol    "LVPP-18.07 GAMESS HF/TZVP; r_av 1.4 A; f_decay 3.57; d in A; sigma = q/a";
        source      "LVPP sigma-profile database release 18.07 (github.com/lvpp/sigma, asset HF_TZVP.zip, sha256 bd17aaeebb430641...), file ACETONE.gout; MIT License, Copyright (c) 2017 LVPP; cite Ferrarini, Flores, Muniz & Soares, AIChE J. 64 (2018) 3443, doi:10.1002/aic.16194, and doi:10.5281/zenodo.3613786; identity: InChIKey CSCPPACGZOOCGX-UHFFFAOYSA-N (full match); formula C3H6O; resolved by thirdParty/thermoml/identity.json (PubChem and CACTUS agree)";
        derivation  "segment areas, charges and the cavity volume are LVPP's (GAMESS HF/TZVP COSMO output); \`area\` is the sum of LVPP's segment areas as binned (GAMESS's printed cavity area agrees within its 2-decimal rounding); the 51-point profile is COMPUTED BY CHOUPO from LVPP's surface segments by bin/curate/lvpp_sigma_profile.py under the protocol above (Bell et al. 2020 Eq. 4 averaging, sigma = q/a, area split linearly between grid nodes)";
        licence     MIT;
        installed   true;
        area        102.039675;   // sum of the profile below; GAMESS prints 102.04
        volume      85.95;
        sigmaProfile  (
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     0.000000     0.105203     1.971327
               9.923352     9.632329    12.992419     8.880851     7.036506     6.722447
              15.529595     4.789188     1.434192     1.466586     1.024596     0.107694
               0.091042     0.185602     1.113486     0.517621     0.822966     1.510640
               1.301399     1.853276     2.329952     2.917110     3.804079     2.663409
               1.312808     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000
        );
    }
}
`,qe=`/*--------------------------------*- Choupo -*-----------------------*\\
  Component: n-Hexane  (C6H14, CAS 110-54-3)
  Sources: critical constants (Tc/Pc/omega/Tb/HvapTb/Vliq), Antoine
           coefficients, Cp polynomials and the ideal-gas formation datum
           (dHf_298/s_298, JANAF convention) are individual literature
           values -- primary re-citation pending (IST review).
\\*---------------------------------------------------------------------------*/

name        nHexane;
formula     C6H14;
CAS         110-54-3;

MW          86.178;
Tc          507.60;
Pc          30.25;
omega       0.3013;
Tb          341.88;
HvapTb      28850;
Vliq        1.316e-4;
//  ANCHOR, never an input.  The engine DERIVES the Hildebrand
//  parameter from HvapTb and Vliq (the tree stores no derivative);
//  this is what ChemSep v8.3 computed independently, so the
//  derivation has something to be wrong against.
solubilityParameter 14870;   // Pa^0.5  [anchor, ChemSep v8.3, Artistic-2.0]


standardThermochemistry
{
    dHf_298   -167200.0;        // J/mol  -- ideal-gas reference
    s_298     388.510;         // J/(mol·K)  -- third-law absolute

    //  Liquid at 1 bar to the IDEAL gas at 1 bar, 298.15 K (a transition datum).
    //  31.74 kJ/mol = 31.57 to the real vapour (ChemSep v8.3,
    //  equation 106 at 298.15 K, 177.83-493.15 K)
    //  + 0.17 from it to the ideal gas, Psat (T dB/dT - B), Psat 2.017e+04 Pa, B from
    //  Tsonopoulos (Poling et al., 5th ed., Eq. 4-5.4) on Tc, Pc and omega.
    //  Held to 3 % by the slope of measured vapour pressures near 298 K, located through the
    //  ThermoML archive, articles not opened:
    //  doi:10.1021/je100832h
    //  Computed by bin/curate/vaporisation_data.py.
    vaporisation
    {
        dH_298   31740;        // J/mol
        checks                 // SI, absolute tolerances; read by the record gates
        {
            //  gas datum less the slope of the measured vapour pressures, regressed by the script
            liquidHf298 { value -199777; tolerance 952; }       // J/mol
        }
    }
}
vaporPressure
{
    model         Antoine;
    coefficients  (4.00266   1171.530   -48.784);
    Trange        (286  343);
}

idealGasHeatCapacity
{
    model         polynomial;
    coefficients  (-4.413   0.582   -3.119e-4   6.494e-8);
    Trange        (200  1500);
}

liquidHeatCapacity
{
    model         NASA7;
    // Cp/R = a1 + a2 T + a3 T^2 + a4 T^3, Zabransky RECOMMENDED (provenance.liquidHeatCapacity)
    // Supplement II (2010), "Parameters of cubic spline polynomials (11.13.3)", p. 013103-83, type p:
    //   250.0-330.0 K (III): A1 = 1.838 86+1, A2 = 3.722 08-1, A3 = 8.274 02-2, A4 = 1.238 01-1
    //   330.0-463.1 K (IV):  A1 = 3.665 59+1, A2 = -1.623 45+1, A3 = 5.115 07, A4 = -3.845 15-1
    // NASA7 holds two cubic segments of the spline in Cp/R; a_k = A_k / 100^(k-1), exact, a5 = 0.
    // The engine multiplies by its R (8.314462618), the review's is 8.31451: 6 ppm, far
    // inside the uncertainty level, so the printed A's are kept unscaled.
    low      ( 18.3886   0.00372208   8.27402e-6    1.23801e-7   0 );
    high     ( 36.6559  -0.162345     5.11507e-4   -3.84515e-7   0 );
    Tlow     250.0;
    Tcommon  330.0;
    Thigh    463.1;
}

// UNIQUAC van der Waals volume r and surface area q: the sum of the
// record's own UNIFAC groups (2 CH3 + 4 CH2), R_k/Q_k of Hansen et al. 1991
// (DEV.md 4c C294; bin/curate/uniquac_rq_from_groups.py).
uniquac
{
    r   4.4998;
    q   3.8560;
}

groups
{
    joback ( { group CH3; count 2; } { group CH2; count 4; } );
    unifac ( { group CH3; count 2; } { group CH2; count 4; } );
    unifacDortmund ( { group CH3; count 2; } { group CH2; count 4; } );   // C408 (c): P hexane, Table III p. 182-183
}

cosmo
{
    VT2005
    {
        model       COSMOSAC;
        variant     "2002";
        source      "VT-2005 sigma-profile database (Mullins et al., Ind. Eng. Chem. Res. 45 (2006) 4389; DFT-COSMO), file VT2005-0009-PROF.txt bundled in usnistgov/COSMOSAC; CAS 110-54-3";
        licence     externalRestricted;   // VT-2005: redistribution NOT confirmed -- values NOT shipped
        installed   false;                 // install your own copy: bin/choupo-import-cosmo (-> data/local/cosmo/VT2005/)
    }
    LVPP-HFTZVP-2018
    {
        model       COSMOSAC;
        variant     "LVPP-HFTZVP-2018";
        protocol    "LVPP-18.07 GAMESS HF/TZVP; r_av 1.4 A; f_decay 3.57; d in A; sigma = q/a";
        source      "LVPP sigma-profile database release 18.07 (github.com/lvpp/sigma, asset HF_TZVP.zip, sha256 bd17aaeebb430641...), file N-HEXANE.gout; MIT License, Copyright (c) 2017 LVPP; cite Ferrarini, Flores, Muniz & Soares, AIChE J. 64 (2018) 3443, doi:10.1002/aic.16194, and doi:10.5281/zenodo.3613786; identity: InChIKey VLKZOEOYAKHREP-UHFFFAOYSA-N (full match); formula C6H14; resolved by thirdParty/thermoml/identity.json (PubChem and CACTUS agree)";
        derivation  "segment areas, charges and the cavity volume are LVPP's (GAMESS HF/TZVP COSMO output); \`area\` is the sum of LVPP's segment areas as binned (GAMESS's printed cavity area agrees within its 2-decimal rounding); the 51-point profile is COMPUTED BY CHOUPO from LVPP's surface segments by bin/curate/lvpp_sigma_profile.py under the protocol above (Bell et al. 2020 Eq. 4 averaging, sigma = q/a, area split linearly between grid nodes)";
        licence     MIT;
        installed   true;
        area        155.482439;   // sum of the profile below; GAMESS prints 155.48
        volume      144.99;
        sigmaProfile  (
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     1.646202    13.280136    30.229424
              31.915229    23.990210    20.153017    19.719846    14.548375     0.000000
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000
        );
    }
}

// PC-SAFT non-associating segment parameters (Gross & Sadowski, IECR 40
// (2001) 1244, Table 1 -- the pure n-alkane fit to vapour pressure + liquid
// density).  m segments, sigma [Angstrom], epsilon/k [K].
pcsaft
{
    m        3.0576;
    sigma    3.7983;
    epsilonK 236.77;
    source   "Gross & Sadowski, Ind. Eng. Chem. Res. 40 (2001) 1244, Table 1";
}

liquidViscosity
{
    chemsepEq101
    {
        A     24.6649902;
        B     -784.0759262;
        C     -5.289533399;
        D     0;
        E     0;
        Tmin  273.15;
        Tmax  473.15;
    }
}

liquidThermalConductivity
{
    chemsepEq16
    {
        A     0;
        B     327.5554668;
        C     -3.213285459;
        D     0;
        E     0;
        Tmin  301.73;
        Tmax  330.81;
    }
}

surfaceTension
{
    A     0.05362871096;
    B     0;
    Tc    507.6;
    n     1.237618952;
    Tmin  283.15;
    Tmax  473.15;
}

//  HANSEN solubility-parameter triple (DEV.md 4c C428; a model's fact about
//  the pure liquid, read by \`hansenMixture\` and the Explorer's solvent lens).
//  Hansen 1967 thesis, Table 2.1 row 62 "Hexane", revised placements:
//  delta_d = 7.24, delta_p = 0.0, delta_h = 0.0 (cal/cm3)^0.5, x sqrt(4.184e6) = 2045.4828.
hansen
{
    dD    14809.3;        // Pa^0.5   = 7.24 (cal/cm3)^0.5, thesis Table 2.1 row 62
    dP    0.0;        // Pa^0.5   = 0.0
    dH    0.0;        // Pa^0.5   = 0.0
    Tref  298.15 K;       // adopted: the thesis prints no temperature beside Table 2.1
}

InChIKey    VLKZOEOYAKHREP-UHFFFAOYSA-N;
Tm          178.09;      // K

provenance
{
    Tm { origin measured; source "doi:10.1016/j.jct.2006.10.009 doi:10.1016/j.jct.2016.12.030"; }
    liquidHeatCapacity
    {
        origin        literature;
        method        "Zabransky et al. recommended isobaric heat capacity, two segments of their cubic spline (Eq. 19, C/R = sum_j A(j+1) (T/100)^j): 250.0-330.0 K A1 = 1.83886e1, A2 = 3.72208e-1, A3 = 8.27402e-2, A4 = 1.23801e-1; 330.0-463.1 K A1 = 3.66559e1, A2 = -1.62345e1, A3 = 5.11507, A4 = -3.84515e-1; held as the engine's NASA7 form in Cp/R with a_k = A_k / 100^(k-1); the two segments cover 298.15 K to Tb (DEV.md 4c C536)";
        source        "Zabransky, M.; Ruzicka, V.; Domalski, E.S.; et al. Heat Capacity of Liquids: Critical Review and Recommended Values. Supplement II. J. Phys. Chem. Ref. Data 39 (2010) 013103, Table 11.13.3 (parameters of cubic spline polynomials, type p), p. 013103-83";
        doi           "10.1063/1.3182831";
        uncertainty   "level III (below 0.5 %) over 250.0-330.0 K and IV (below 1 %) over 330.0-463.1 K, the evaluators' assignment";
        transcribedBy "hand-transcribed from the PDF and read back against the page image (C536, 2026-12-21)";
        reviewStatus  interim;
        review        { by none; }
        reviewReason  "transcribed by a model from the review's parameter table and read back once against the page image; not yet read back by a human";
    }
    hansen
    {
        origin        literature;
        method        "Hansen 1967 thesis, Table 2.1 row 62 (Hexane), revised placements; (cal/cm3)^0.5 x 2045.4828 -> Pa^0.5";
        citation      "Hansen, C. M., The Three Dimensional Solubility Parameter and Solvent Diffusion Coefficient, doctoral dissertation, Danish Technical Press, Copenhagen (1967), Table 2.1 (pages 18-19); no DOI. Cross-check read on the page image: Hansen, Ind. Eng. Chem. Prod. Res. Dev. 8 (1969) 2, doi 10.1021/i360029a002, Table I row Z07: 7.24 / 0.0 / 0.0, identical";
        reviewStatus  interim;
        notes         "transcribed from the thesis page image 2026-10-21; cross-read on the 1969 paper's page image 2026-11-17 (same three digits); Tref 298.15 K adopted, the thesis states no temperature beside the table";
    }
    uniquac
    {
        origin        definition;
        method        "sum of UNIFAC group R_k/Q_k: r = sum nu_k R_k = 4.4998, q = sum nu_k Q_k = 3.8560 over the record's unifac groups (2 CH3 + 4 CH2)";
        citation      "R_k and Q_k of Hansen, Rasmussen, Fredenslund, Schiller & Gmehling, Ind. Eng. Chem. Res. 30 (1991) 2352, as tabulated in data/standards/parameters/UNIFAC/groups.dat; the group sum of Fredenslund, Jones & Prausnitz, AIChE J. 21 (1975) 1086";
    }
    liquidViscosity
    {
        origin        fitted;
        method        "least squares on ln y of ln(mu/Pa.s) = A + B/T + C ln T (chemsepEq101 with D = 0), 3 parameter(s), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 6.280872;
        Trange        (273.15 473.15);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C327)";
        evidence
        (
                { doi "10.1007/s10765-005-5572-8"; articleSha256 "94c9f24523cb43cc165799cc8d8b633d94e18aba27e1e578169c856b88529c65"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1007/s10765-006-0053-2"; articleSha256 "85b7aa8c6f888c810c4e761039fac4e60d2c37caaeb9a6cdb4391899c5b9e151"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1007/s10765-009-0622-2"; articleSha256 "247ee2df2cda629294296725a3c23cf59417fe07ab8a536b2b446c07e6d89be7"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2013.07.060"; articleSha256 "4a09c8f49229ff6cfd1674e5ef91726866b1ff34bdb6c9c77c3393ba38cbf672"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2018.08.001"; articleSha256 "20d4ebab88edf0e468e09eaa1aed19c5a00086b4dfdd9ea1a1672d86ad15249c"; pointsKept 0; pointsDropped 1; provenance measured; }
                { doi "10.1016/j.jct.2004.09.021"; articleSha256 "4758774d571e2f8efa147421f8a401527486a154a12738f6dddd4dcc0fb859d6"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2005.03.024"; articleSha256 "64548af87e343d13b93c7cd52d3be562ff683caf8642d6927b2713ecf0cc33c4"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2005.07.008"; articleSha256 "144a695fb242eff3c0d32c6ce463f17a64fe871c52698b296d1e5050b3e4c004"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2005.10.011"; articleSha256 "8be07389526abb7c508aa45897e6b2e3b494c2b78bd5f54104254dbcba2c11c3"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2007.05.016"; articleSha256 "6daaa32c1b48bc7a52683d5b468fe92bd9e93ff39c6fb0fb5ff7764cd5eedf16"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2008.02.005"; articleSha256 "48a7c2c5515aaf8a10ee2627a2ada0f48777901f76c6b5f35a56b839d0b29a17"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.tca.2005.10.008"; articleSha256 "c0f7d82eebd5cd9e540fd8032d23a408cb3446866e5f254be53713ecffb2535b"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.8b00589"; articleSha256 "93d073dbca0b6b92cd8ef398c4c118ca80abcca127e78360857d3fb2c93798c7"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.9b00525"; articleSha256 "3fe20c42c930cc3ad37c53030ef397b597c9465af5704e80b1e24ce54838ba49"; pointsKept 11; pointsDropped 0; provenance measured; }
                { doi "10.1021/je020114l"; articleSha256 "8049ed027c354cd06e797894e411c34ac5e63ec21b95631c375fc2e87101e752"; pointsKept 2; pointsDropped 0; provenance measured; }
                { doi "10.1021/je020131a"; articleSha256 "eb4397733a8ef346f15475656843c9ff8c85f45efad7b94fda0a5a793eff7bec"; pointsKept 4; pointsDropped 0; provenance measured; }
                { doi "10.1021/je030107c"; articleSha256 "aa64a8aae861513ccc373107b8e26ecac928b901cff271a55caad0d315ef3255"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je034002l"; articleSha256 "077a99596240d4acc03d4b5467adde0ea281ff8668337fea372c30c44b37f93b"; pointsKept 9; pointsDropped 0; provenance measured; }
                { doi "10.1021/je049576k"; articleSha256 "7a6b95ed237dbb1bcc189c244105020267525840df959b61468fbb22965d13c3"; pointsKept 2; pointsDropped 0; provenance measured; }
                { doi "10.1021/je049777o"; articleSha256 "d9e5141297480a2997dbb3f14474282a3f1c25ca7af5e784b5f8f1654340476e"; pointsKept 6; pointsDropped 0; provenance measured; }
                { doi "10.1021/je060389r"; articleSha256 "1a13bd33f208bc469353f69502d041238bb70ca9bdebb5eae8ae597a200c483b"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je060491o"; articleSha256 "7ce69937a096f275fef5cc172808576cbad7b4c6a83ee6bf8d9237ebb4a5bf91"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/je800048f"; articleSha256 "c829ab157436f555221b89478a09b3ab54197047532335a09d4e5b36c965b65c"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je8006138"; articleSha256 "f62e71227f8aae0d2616453933672da90158f6739cbaba640ab9e66191422bea"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je800925v"; articleSha256 "190e6eb6b10692ccc6ff36282b2e60681e00d46daa180f37f19e4f1ad3d58564"; pointsKept 2; pointsDropped 0; provenance measured; }
                { doi "10.1021/je9006597"; articleSha256 "e8c8c083a8edd493354054e21fad6e309b4ef871a176a0f7ae1da8b7641de51a"; pointsKept 3; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     25;
            pointsKept  82;
            pointsDropped 1;
            dropped     "10.1016/j.fluid.2018.08.001 T=303.15 K Pa.s=0.00036 err -20.4 %";
            aad_pct     2.664474;
            max_pct     6.280872;
        }
    }
    liquidThermalConductivity
    {
        origin        fitted;
        method        "least squares on ln y of ln(k/(W/m/K)) = C + B/T + D T (chemsepEq16 with A = 0, E = 0), 2 parameter(s), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      warning;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeCap   ( singleLaboratory );   // DEV.md 4c C300 rule 2
        fitGradeMaxRelativeError_pct 1.414756;
        Trange        (301.73 330.81);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C327)";
        evidence
        (
                { doi "10.1016/j.fluid.2018.07.011"; articleSha256 "d8c75f84a114b5ac236e15d02c0202031030f80e55d58016d09bdc0c9d19c9cc"; pointsKept 22; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     1;
            pointsKept  22;
            pointsDropped 0;
            dropped     "none";
            aad_pct     0.882364;
            max_pct     1.414756;
        }
    }
    surfaceTension
    {
        origin        fitted;
        method        "least squares on ln sigma of sigma/(N/m) = A tau^n, tau = 1 - T/Tc (A, n; B = 0; Tc the record's own), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 2.766532;
        Trange        (283.15 473.15);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C328)";
        evidence
        (
                { doi "10.1016/j.fluid.2013.10.060"; articleSha256 "de76782a2fd1df2d17334b1d62d1b75117c0b94e3412624b76038c8693beb7f4"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2008.10.016"; articleSha256 "4a0141dc9919577d3a4c2c0441889405a837707adc3fb5b8b933e2c796501751"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2016.11.018"; articleSha256 "f23384deb5efea376c65921536e64b1eb35b962ea5c730620f95ba83cd113637"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.8b00589"; articleSha256 "93d073dbca0b6b92cd8ef398c4c118ca80abcca127e78360857d3fb2c93798c7"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/acs.jced.9b00525"; articleSha256 "3fe20c42c930cc3ad37c53030ef397b597c9465af5704e80b1e24ce54838ba49"; pointsKept 11; pointsDropped 0; provenance measured; }
                { doi "10.1021/je050159x"; articleSha256 "5b08a944ad4d79bf14da78ab0b9f65ddeda927de3328da7f4f6c010650225db2"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/je0504111"; articleSha256 "6b0266498a7d9ef8accf671494fffa165d3a416646077c40849bef146cba14aa"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je100177u"; articleSha256 "16b87f3726867144e5387e849debfe17d00faee5894cba52d2a114adee15b10c"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je200349t"; articleSha256 "8d2c8107c4fb012662535552191072edbaf79bdc400f7de27adb69f0f481fcb9"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/je300631s"; articleSha256 "811eadceb4ce155d24f33f62faf3e2c6cf2e34d2140e2e8f1ee97a28a2705635"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je700215z"; articleSha256 "04b0dd82e89d20c525af6feb85ca13bfb2c9afd397cbd4661bf189968327f7e4"; pointsKept 7; pointsDropped 0; provenance measured; }
                { doi "10.1021/je8004112"; articleSha256 "c1b89179bbc3eb571691e7935d3a32955d94a134945f58ec5e245606da1f7da1"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/je900643r"; articleSha256 "7ebd960860a060baed068bfbd180bee6152f9bf59ee83776f1b1bf00fca0a980"; pointsKept 1; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     13;
            pointsKept  51;
            pointsDropped 0;
            dropped     "none";
            aad_pct     0.849772;
            max_pct     2.766532;
        }
    }
    vaporisation
    {
        origin        literature;
        method        "ChemSep v8.3 heat of vaporisation, equation 106 at 298.15 K (31.57 kJ/mol, real vapour), plus the second-virial correction to the ideal gas (0.17 kJ/mol); bin/curate/vaporisation_data.py";
        citation      "ChemSep pure-component databank v8.3, Artistic-2.0, by CAS";
        uncertainty   "3 % of the heat: the band within which a second route agrees";
    }
}
`,Ve=`/*--------------------------------*- Choupo -*-----------------------*\\
  Component: Ethyl Acetate  (C4H8O2, CAS 141-78-6)
  Sources: critical constants (Tc/Pc/omega/Tb/HvapTb/Vliq), Antoine
           coefficients, Cp polynomials and the ideal-gas formation datum
           (dHf_298/s_298, JANAF convention) are individual literature
           values -- primary re-citation pending (IST review).
\\*---------------------------------------------------------------------------*/

name        ethylAcetate;
formula     C4H8O2;
CAS         141-78-6;

MW          88.106;
Tc          523.20;
Pc          38.30;
omega       0.3664;
Tb          350.21;
HvapTb      31940;
Vliq        9.819e-5;       // 98.19 cm³/mol at 25 °C
//  ANCHOR, never an input.  The engine DERIVES the Hildebrand
//  parameter from HvapTb and Vliq (the tree stores no derivative);
//  this is what ChemSep v8.3 computed independently, so the
//  derivation has something to be wrong against.
solubilityParameter 18350;   // Pa^0.5  [anchor, ChemSep v8.3, Artistic-2.0]


standardThermochemistry
{
    dHf_298   -442920.0;        // J/mol  -- ideal-gas reference
    s_298     359.710;         // J/(mol·K)  -- third-law absolute

    //  TRANSITION datum, not a second formation datum: liquid at 1 bar to the
    //  IDEAL gas at 1 bar, 298.15 K. 35.69 kJ/mol: Majer & Svoboda, "Enthalpies
    //  of Vaporization of Organic Compounds" (Blackwell, Oxford 1985), as
    //  tabulated by the NIST Chemistry WebBook (read 2026-12-19; the book
    //  itself was not opened):
    //  https://webbook.nist.gov/cgi/cbook.cgi?ID=C141786&Units=SI&Mask=4&Type=HVAP
    //  To the ideal gas and not to the real vapour: the CRC Handbook, 82nd ed.,
    //  "Enthalpy of Vaporization", prints 35.60 at 25 C for the real vapour,
    //  and the difference, 0.09, has the sign and size of the correction Psat
    //  (T dB/dT - B) at 298.15 K, 0.14 kJ/mol, with B from Tsonopoulos (Poling
    //  et al., 5th ed., Eq. 4-5.4) on this record's Tc, Pc and omega and a
    //  dipole of 1.9 D.
    //  Calorimetry on that page, real vapour: 35.6 +/- 0.1 (Svoboda et al.
    //  1980), 35.1 +/- 0.2 (Wadso 1966), i.e. 35.7 and 35.2 to the ideal gas;
    //  the first is taken by the compilation. UNCERTAINTY 0.45 kJ/mol, that
    //  spread.
    //  The hydrolysis values -479.86 +/- 0.46 and -480.57 +/- 0.79 (Wiberg
    //  1991, NIST) are 1.3 and 2.0 kJ/mol below the derived -478.61: the gas
    //  datum above, not this heat, sets that.
    vaporisation
    {
        dH_298   35690;        // J/mol
        checks                 // SI, absolute tolerances; read by the record gates
        {
            liquidHf298 { value -478820; tolerance 730; }       // J/mol, Fenwick et al. 1978 (NIST)
            liquidS298  { value 259.4;   tolerance 3.0; }       // J/(mol K), Parks et al. 1933 (NIST): 62.80 of it extrapolated below 90 K, 5 % of that
        }
    }
}
vaporPressure
{
    model         Antoine;
    // log10(Psat [bar]) = A - B / (T[K] + C)
    // Poling 5e App. A (via the MIT-licensed \`chemicals\` 1.5.2 data
    // distribution; INTERIM pending primary review (Vitor)). The old set's A
    // and B matched this one with A converted to bar, but C was
    // mistranscribed (-53.118 for -60.680) -- the 7.6 K self-contradiction
    // the 2026-08-22 audit pinned
    coefficients  (4.13361   1195.130   -60.68);
    Trange        (266  372.51);      // upper clamped to the source fit range (review 2026-08-24)
}

idealGasHeatCapacity
{
    model         polynomial;
    coefficients  (7.235   0.4072   -2.092e-4   2.855e-8);
    Trange        (200  1500);
}

liquidHeatCapacity
{
    model         polynomial;
    coefficients  (170.7);
    Trange        (280  350);
}

// UNIQUAC van der Waals volume r and surface area q: the sum of the
// record's own UNIFAC groups (1 CH3 + 1 CH2 + 1 CH3COO), R_k/Q_k of Hansen et al. 1991
// (DEV.md 4c C294; bin/curate/uniquac_rq_from_groups.py).
uniquac
{
    r   3.4786;
    q   3.1160;
}

groups
{
    unifac ( { group CH3; count 1; } { group CH2; count 1; } { group CH3COO; count 1; } );
    unifacDortmund ( { group CH3; count 1; } { group CH2; count 1; } { group CH3COO; count 1; } );   // C408 (c): S butyl acetate, Table III p. 182-183
    joback ( { group CH3; count 2; } { group CH2; count 1; } { group ester; count 1; } );
}

cosmo
{
    VT2005
    {
        model       COSMOSAC;
        variant     "2002";
        source      "VT-2005 sigma-profile database (Mullins et al., Ind. Eng. Chem. Res. 45 (2006) 4389; DFT-COSMO), file VT2005-0639-PROF.txt bundled in usnistgov/COSMOSAC; CAS 141-78-6";
        licence     externalRestricted;   // VT-2005: redistribution NOT confirmed -- values NOT shipped
        installed   false;                 // install your own copy: bin/choupo-import-cosmo (-> data/local/cosmo/VT2005/)
    }
    LVPP-HFTZVP-2018
    {
        model       COSMOSAC;
        variant     "LVPP-HFTZVP-2018";
        protocol    "LVPP-18.07 GAMESS HF/TZVP; r_av 1.4 A; f_decay 3.57; d in A; sigma = q/a";
        source      "LVPP sigma-profile database release 18.07 (github.com/lvpp/sigma, asset HF_TZVP.zip, sha256 bd17aaeebb430641...), file ETHYL_ACETATE.gout; MIT License, Copyright (c) 2017 LVPP; cite Ferrarini, Flores, Muniz & Soares, AIChE J. 64 (2018) 3443, doi:10.1002/aic.16194, and doi:10.5281/zenodo.3613786; identity: InChIKey XEKOWRVHYACXOJ-UHFFFAOYSA-N (full match); formula C4H8O2; resolved by thirdParty/thermoml/identity.json (PubChem and CACTUS agree)";
        derivation  "segment areas, charges and the cavity volume are LVPP's (GAMESS HF/TZVP COSMO output); \`area\` is the sum of LVPP's segment areas as binned (GAMESS's printed cavity area agrees within its 2-decimal rounding); the 51-point profile is COMPUTED BY CHOUPO from LVPP's surface segments by bin/curate/lvpp_sigma_profile.py under the protocol above (Bell et al. 2020 Eq. 4 averaging, sigma = q/a, area split linearly between grid nodes)";
        licence     MIT;
        installed   true;
        area        132.638043;   // sum of the profile below; GAMESS prints 132.64
        volume      116.40;
        sigmaProfile  (
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000     0.000000     0.278093     2.724246
               5.383242    12.872123    14.175620    15.889014    12.136103    12.745999
              11.225066     7.138732     6.440745     2.584700     1.741095     0.886921
               1.460580     1.365266     1.189872     1.532486     3.240525     1.426840
               2.681553     2.429775     1.000092     2.211354     4.832020     2.503726
               0.542255     0.000000     0.000000     0.000000     0.000000     0.000000
               0.000000     0.000000     0.000000
        );
    }
}

liquidViscosity
{
    chemsepEq101
    {
        A     -59.50653813;
        B     3261.733409;
        C     7.16170607;
        D     0;
        E     0;
        Tmin  293.15;
        Tmax  343.15;
    }
}

liquidThermalConductivity
{
    chemsepEq16
    {
        A     0;
        B     -9.89617386;
        C     -1.065747652;
        D     -0.0028616073;
        E     0;
        Tmin  249.13;
        Tmax  348.46;
    }
}

surfaceTension
{
    A     0.0633688902;
    B     0;
    Tc    523.2;
    n     1.165125039;
    Tmin  293.15;
    Tmax  313.15;
}

//  HANSEN solubility-parameter triple (DEV.md 4c C428 (b); a model's fact about
//  the pure liquid, read by \`hansenMixture\` and the Explorer's solvent lens).
//  Hansen 1967 thesis, Table 2.1 row 35 "Ethyl acetate", revised placements:
//  delta_d = 7.44, delta_p = 2.6, delta_h = 4.5 (cal/cm3)^0.5, x sqrt(4.184e6) = 2045.4828.
hansen
{
    dD    15218.4;        // Pa^0.5   = 7.44 (cal/cm3)^0.5, thesis Table 2.1 row 35
    dP    5318.3;        // Pa^0.5   = 2.6
    dH    9204.7;        // Pa^0.5   = 4.5
    Tref  298.15 K;       // adopted: the thesis prints no temperature beside Table 2.1
}

InChIKey    XEKOWRVHYACXOJ-UHFFFAOYSA-N;

provenance
{
    hansen
    {
        origin        literature;
        method        "Hansen 1967 thesis, Table 2.1 row 35 (Ethyl acetate), revised placements; (cal/cm3)^0.5 x 2045.4828 -> Pa^0.5";
        citation      "Hansen, C. M., The Three Dimensional Solubility Parameter and Solvent Diffusion Coefficient, doctoral dissertation, Danish Technical Press, Copenhagen (1967), Table 2.1 (pages 18-19), row 35; no DOI";
        reviewStatus  interim;
        notes         "transcribed from the page image 2026-10-21; Tref 298.15 K adopted, the thesis states no temperature beside the table";
    }
    uniquac
    {
        origin        definition;
        method        "sum of UNIFAC group R_k/Q_k: r = sum nu_k R_k = 3.4786, q = sum nu_k Q_k = 3.1160 over the record's unifac groups (1 CH3 + 1 CH2 + 1 CH3COO)";
        citation      "R_k and Q_k of Hansen, Rasmussen, Fredenslund, Schiller & Gmehling, Ind. Eng. Chem. Res. 30 (1991) 2352, as tabulated in data/standards/parameters/UNIFAC/groups.dat; the group sum of Fredenslund, Jones & Prausnitz, AIChE J. 21 (1975) 1086";
    }
    liquidViscosity
    {
        origin        fitted;
        method        "least squares on ln y of ln(mu/Pa.s) = A + B/T + C ln T (chemsepEq101 with D = 0), 3 parameter(s), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 5.603985;
        Trange        (293.15 343.15);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C327)";
        evidence
        (
                { doi "10.1007/s10765-015-1927-y"; articleSha256 "41e3c32e757b64170339325e04dacb15481e374dbcc71647db08283ee5861f48"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.fluid.2005.07.010"; articleSha256 "23c8a585abd18c1cbce60330a71038a78a7f2e1c4a2345b84a6292781b9474ef"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2006.03.014"; articleSha256 "60e92364209cc36a7121f65f83fa66b15c859c2ec97aa7d938fa16bfe061b183"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2007.05.004"; articleSha256 "77861ea7b0ceeb9d49b5500053210b4f0cae44a8f099b1e21c5e422f82bb3a0f"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.jct.2010.12.027"; articleSha256 "30c90a2119c4a0437f1ab60661869aa2b1b4b7c23dbe29299d44fb90bb8ab1ce"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.tca.2004.08.001"; articleSha256 "9315952f641598122a77114d25f5e543ebfe7cf765b57a1355ff131a9dd55be4"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.tca.2004.08.013"; articleSha256 "9d8c4628a7cea746b8986ba77328b6a4ab0ea6a853bc057ca84cd89bc2e95ca6"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.tca.2008.11.007"; articleSha256 "d54d9f03bee8c588e2e0e591ec6bc9e589c0fd38eba978f8bf19b55c2c1e217d"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1016/j.tca.2009.02.022"; articleSha256 "c4f1e133854463c9732ad843d2a5a2d1b2169d175656869e7763ec30c575de88"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je0340248"; articleSha256 "dc0f2ae4bd7caae08fb912fe96f89335e7d9b61611f5e08a3dfd6e2ef33512da"; pointsKept 2; pointsDropped 0; provenance measured; }
                { doi "10.1021/je034203p"; articleSha256 "3e8a5266c028e5bb57d9440437688b08195e9267cc0c0cd6953afe4096cd10f0"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je0342825"; articleSha256 "00c0a6b6dd37ce6090d9b03e390eec021f9ce83c949ba6be1a2cc64ea5a7b94b"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je049609w"; articleSha256 "70accb06e1c8b6267c3861d0ef4aeedef9d49514b73e5438c6d3213986206362"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je050001c"; articleSha256 "d62bb9517b1406f7ac2e3797b7c6b9b5718c88c3d8a33a3a8d354909c1032ee4"; pointsKept 11; pointsDropped 0; provenance measured; }
                { doi "10.1021/je050538q"; articleSha256 "86e1577811a02c018cca401bc8f35462cc53c43377b8bccee4905ba6fe074138"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je800653d"; articleSha256 "961b8e6f30c863b62b68bcd1e61a455d38c81a16fabfb0e6df46dabe5ec7289d"; pointsKept 3; pointsDropped 0; provenance measured; }
                { doi "10.1021/je8007217"; articleSha256 "638b9970917539b7e071bd14560a9900f12b4b821711f4dc600fcfc4cc738492"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je800899w"; articleSha256 "a76b99308edabf5d23383f6c2d23605e4569cc78c9d63b75cd23b0c9978aa600"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je900525f"; articleSha256 "12ab1c7642dbc3b9cca10f6cd749188f4344f15942efdd8ca8ea66c427a79ee6"; pointsKept 3; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     19;
            pointsKept  42;
            pointsDropped 0;
            dropped     "none";
            aad_pct     1.668219;
            max_pct     5.603985;
        }
    }
    liquidThermalConductivity
    {
        origin        fitted;
        method        "least squares on ln y of ln(k/(W/m/K)) = C + B/T + D T (chemsepEq16 with A = 0, E = 0), 3 parameter(s), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      warning;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeCap   ( singleLaboratory );   // DEV.md 4c C300 rule 2
        fitGradeMaxRelativeError_pct 0.302163;
        Trange        (249.13 348.46);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C327)";
        evidence
        (
                { doi "10.1016/j.jct.2019.06.014"; articleSha256 "016fb1ac36496930f48756857f64c0ae6708f7f82d82bff5f15ae2264c9829e1"; pointsKept 21; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     1;
            pointsKept  21;
            pointsDropped 0;
            dropped     "none";
            aad_pct     0.157390;
            max_pct     0.302163;
        }
    }
    surfaceTension
    {
        origin        fitted;
        method        "least squares on ln sigma of sigma/(N/m) = A tau^n, tau = 1 - T/Tc (A, n; B = 0; Tc the record's own), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeMaxRelativeError_pct 0.906599;
        Trange        (293.15 313.15);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C328)";
        evidence
        (
                { doi "10.1021/acs.jced.5b00009"; articleSha256 "31f2078c9a4b979c9c64d3b710bf903e856ded41ab16773a6cfa88510d02ead2"; pointsKept 5; pointsDropped 0; provenance measured; }
                { doi "10.1021/je049955d"; articleSha256 "aff3676a3f5f5e9c7868500d7c25df386abdcece1c9b8fe3502814b49629ab12"; pointsKept 1; pointsDropped 0; provenance measured; }
                { doi "10.1021/je900962v"; articleSha256 "2d394078d96ae121af0e32c3b79cb97f0c63c4707abfa4d05868f149aa713d7e"; pointsKept 1; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     3;
            pointsKept  7;
            pointsDropped 0;
            dropped     "none";
            aad_pct     0.710347;
            max_pct     0.906599;
        }
    }
}
`,Ge=`/*--------------------------------*- Choupo -*-----------------------*\\
  Component: perfluorooctane  (octadecafluorooctane (perfluoro-n-octane); CAS 307-34-6)
  NEW in the catalogue (DEV.md 4c C309, slice 3 of C287, 2026-11-11), built by
  bin/curate/c287_new_components.py from the IUPAC critical-property series, the
  Zabransky liquid heat-capacity review and the measurements the NIST/TRC
  ThermoML Archive locates (the articles are the sources; every value's
  citation or DOIs are in provenance).
  IUPAC RECOMMENDED (critically evaluated measurements): Tc, Pc.
  FITTED: vapour pressure (bin/choupo-curate vp), Vliq.
  DERIVED: omega (from the fitted vapour pressure).
  ESTIMATED (Joback): ideal-gas Cp, dHf_298; s_298 derived from Joback's dHf and dGf.
  ESTIMATED (Rowlinson-Bondi, Poling 5e Eq. 6-6.4): liquid Cp -- no measurement or recommended correlation in hand.
  No measured series is reproduced here.
  reviewStatus autoPromoted, review by none: NO human has read it back.
  Psat: fitted by \`bin/choupo-curate vp\`; its promotion replaced the
  AmbroseWalton block this tool writes (provenance.vaporPressure).
\\*---------------------------------------------------------------------------*/

name        perfluorooctane;
CAS         307-34-6;
formula     C8F18;
reviewStatus autoPromoted;
review      { by none; }   // DEV.md 4c C300 rule 4 (C297): nobody has reviewed it
MW          438.0520;      // kg/kmol, from the formula (IUPAC standard atomic weights)
Tc          497;      // K, IUPAC recommended (provenance.Tc)
Pc          15;      // bar, IUPAC recommended (provenance.Pc)
omega       0.643209;      // [-] (provenance.omega)
//  Tb: NOT DECLARED -- the archive reports no boiling temperature at
//  101.3 kPa for it, and a Tb read back off the fitted Antoine would be
//  the curve tested against itself (the fitted normal boiling point is
//  in provenance.vaporPressure.acceptance.Tnb_fit).

standardThermochemistry
{
    dHf_298   -3808430;        // J/mol, ideal gas, Joback ESTIMATE (provenance.dHf_298)
    s_298     727.15;        // J/(mol K), ideal gas, DERIVED from Joback (provenance.s_298)

    //  Liquid at 1 bar to the IDEAL gas at 1 bar, 298.15 K (a transition datum).
    //  39.66 kJ/mol = 39.57 to the real vapour (Clausius-
    //  Clapeyron on this record's vapour-pressure law, 298.15 K in its window)
    //  + 0.09 from it to the ideal gas, Psat (T dB/dT - B), Psat 3709 Pa, B from
    //  Tsonopoulos (Poling et al., 5th ed., Eq. 4-5.4) on Tc, Pc and omega.
    //  Held to 3 % by the slope of measured vapour pressures near 298 K, located through the
    //  ThermoML archive, articles not opened:
    //  doi:10.1016/j.fluid.2018.12.005
    //  One body of evidence, not two: this record's law was itself fitted to
    //  measured vapour pressures located there.
    //  Computed by bin/curate/vaporisation_data.py.
    vaporisation
    {
        dH_298   39660;        // J/mol
        checks                 // SI, absolute tolerances; read by the record gates
        {
            //  gas datum less the slope of the measured vapour pressures, regressed by the script
            liquidHf298 { value -3848894; tolerance 1190; }       // J/mol
        }
    }
}

vaporPressure
{
    model         Antoine;
    // log10(Psat [bar]) = A - B / (T[K] + C), FITTED by bin/choupo-curate vp to
    // measured vapour pressures -- see provenance.vaporPressure
    coefficients  (4.104525203  1306.503735  -62.11567228);
    Trange        (277.72  352.86);   // the fit's own span; outside it the engine announces the extrapolation
}

Vliq        2.488470e-04;      // m3/mol at 25 C, FITTED (provenance.Vliq)

idealGasHeatCapacity
{
    model         polynomial;
    // Cp [J/(mol K)] = a0 + a1 T + a2 T^2 + a3 T^3, Joback ESTIMATE
    coefficients  (-90.53  1.9826  -2.081000e-03  7.600000e-07);
    Trange        (273  1000);
}

liquidHeatCapacity
{
    model         polynomial;
    // Cp [J/(mol K)] = a0 + a1 T + a2 T^2, Rowlinson-Bondi ESTIMATE (provenance.liquidHeatCapacity)
    coefficients  (156.5542629  1.012485098  -0.0003291099245);
    Trange        (277.72  352.86);
}

// UNIQUAC van der Waals volume r and surface area q: the sum of the
// record's own UNIFAC groups (2 CF3 + 6 CF2), R_k/Q_k of Hansen et al. 1991
// (DEV.md 4c C294; bin/curate/uniquac_rq_from_groups.py).
uniquac
{
    r   8.8750;
    q   8.2800;
}

groups
{
    unifac ( { group CF3; count 2; } { group CF2; count 6; } );
    joback ( { group C; count 8; } { group F; count 18; } );
    unifacDortmund ( { group CF3; count 2; } { group CF2; count 6; } );   // from column modfac of data/groupEstimative/compounds.csv; the atoms add up to the formula
}

surfaceTension
{
    A     0.04460937947;
    B     0;
    Tc    497;
    n     1.225029934;
    Tmin  288.05;
    Tmax  323.85;
}

InChIKey    YVBBRRALBYAZBM-UHFFFAOYSA-N;

provenance
{
    uniquac
    {
        origin        definition;
        method        "sum of UNIFAC group R_k/Q_k: r = sum nu_k R_k = 8.8750, q = sum nu_k Q_k = 8.2800 over the record's unifac groups (2 CF3 + 6 CF2)";
        citation      "R_k and Q_k of Hansen, Rasmussen, Fredenslund, Schiller & Gmehling, Ind. Eng. Chem. Res. 30 (1991) 2352, as tabulated in data/standards/parameters/UNIFAC/groups.dat; the group sum of Fredenslund, Jones & Prausnitz, AIChE J. 21 (1975) 1086";
    }
    MW
    {
        origin        literature;
        method        "sum of IUPAC standard atomic weights over the formula";
    }
    Tc
    {
        origin        measured;
        method        "IUPAC recommended value: the critical evaluation of every published measurement by the IUPAC critical-properties group (497 K)";
        uncertainty   "+-0.2 K, the evaluators' estimate";
        source        "Ambrose, D.; Tsonopoulos, C.; Nikitin, E.D.; Morton, D.W.; Marsh, K.N. Vapor-Liquid Critical Properties of Elements and Compounds. 12. Review of Recent Data for Hydrocarbons and Non-hydrocarbons. J. Chem. Eng. Data (2015, the ASAP article; volume and pages not in the file), Table 1 (recommended values, revising Parts 1-11)";
        doi           "10.1021/acs.jced.5b00571";
        transcribedBy "bin/curate/c287_new_components.py (IUPAC table, hand-transcribed from the PDF, one row per compound)";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4 (C297): nobody has reviewed it
        reviewReason  "transcribed by a model from the article's Table 1 and re-read once; not yet read back by a human";
    }
    Pc
    {
        origin        measured;
        method        "IUPAC recommended value: the critical evaluation of every published measurement by the IUPAC critical-properties group (1.5 MPa, stored as 15 bar)";
        uncertainty   "+-0.05 MPa, the evaluators' estimate";
        source        "Ambrose, D.; Tsonopoulos, C.; Nikitin, E.D.; Morton, D.W.; Marsh, K.N. Vapor-Liquid Critical Properties of Elements and Compounds. 12. Review of Recent Data for Hydrocarbons and Non-hydrocarbons. J. Chem. Eng. Data (2015, the ASAP article; volume and pages not in the file), Table 1 (recommended values, revising Parts 1-11)";
        doi           "10.1021/acs.jced.5b00571";
        transcribedBy "bin/curate/c287_new_components.py (IUPAC table, hand-transcribed from the PDF, one row per compound)";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4 (C297): nobody has reviewed it
        reviewReason  "transcribed by a model from the article's Table 1 and re-read once; not yet read back by a human";
    }
    omega
    {
        origin        regressed;
        method        "DERIVED from a fit: omega = -log10(Psat(0.7 Tc)/Pc) - 1 from the Antoine the vapour-pressure pipeline fitted (data/curation/components/perfluorooctane) and the IUPAC-recommended Tc, Pc; 0.7 Tc = 347.90 K, inside the fitted range; cross-check (C309): omega 0.6432 from the Antoine at 0.7 Tc against Lee-Kesler 0.6755 from the fitted Antoine's own normal boiling point 380.87 K, Tc and Pc (difference -0.0323)";
        derivedBy     "bin/curate/c287_new_components.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4 (C297): nobody has reviewed it
        reviewReason  "derived by a machine; read it with the fitGrade of the vapour pressure it comes from";
    }
    Vliq
    {
        origin        fitted;
        method        "one-parameter fit of the engine's own liquid density, V(T) = Vliq Rackett(T)/Rackett(298.15 K) with this record's Tc, Pc, omega (ThermoPackage::density, liquid branch), to every measured liquid mass density at or below 200 kPa; least squares in the relative density error, then its largest value minimised";
        fittedBy      "bin/curate/c287_new_components.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4 (C297): nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C285 limits 5 / 10 / 20 %
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
        fitGradeMaxRelativeError_pct 0.857170;
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree";
        evidence
        (
            { doi "10.1016/j.fluid.2010.01.027"; articleSha256 "66f640833e917ff43271e151a5fccc2bd2600a0f3ab154fd8eec6d0fed0353e9"; pointsKept 7; pointsDropped 0; provenance measured; }
            { doi "10.1016/j.fluid.2010.05.018"; articleSha256 "ce4f702ad183eb5ed4518180b268d8f9b1f3ad9f5cb089d1dd7a8ec2d4025f2f"; pointsKept 1; pointsDropped 0; provenance measured; }
            { doi "10.1016/j.fluid.2018.12.005"; articleSha256 "b536ef0c3e1b5db9c2b4435228869122145b244285d479fd8d63d551722a8d74"; pointsKept 1; pointsDropped 0; provenance measured; }
            { doi "10.1016/j.jct.2006.11.012"; articleSha256 "892692fa29bc79535a821cfb73d3b1d9087fa0400b0718656b6cea85193ed94d"; pointsKept 6; pointsDropped 0; provenance measured; }
            { doi "10.1021/acs.jced.6b00409"; articleSha256 "8c0b855929ff94f1a7267f051c3dddae923d80616e21bbbe7b18496c79e095a3"; pointsKept 1; pointsDropped 0; provenance measured; }
            { doi "10.1021/acs.jced.7b00657"; articleSha256 "706d361b7749e3eb9fc5625bb4b212bf9cf38862c00bbb19d2a0eec6297d0978"; pointsKept 1; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            rule        "the default graded acceptance of DEV.md 4c C285 on the max relative error over the kept points (clean / warning / severe up to 5 / 10 / 20 %); every laboratory fitted, points beyond 15 % after the least-squares stage discarded by name (C283 amended)";
            verdict     accepted;
            studies     6;
            pointsKept  17;
            pointsDropped 0;
            dropped     "none";
            aad_pct     0.460082;
            max_pct     0.857170;
            Trange      (278.15 338.15);   // K, the kept points
        }
    }
    liquidHeatCapacity
    {
        origin           estimated;
        method           "Rowlinson-Bondi corresponding states, Poling, Prausnitz & O'Connell, The Properties of Gases and Liquids, 5th ed. (2001), Eq. (6-6.4): (Cp_L - Cp_ig)/R = 1.586 + 0.49/(1 - Tr) + omega [4.2775 + 6.3 (1 - Tr)^(1/3)/Tr + 0.4355/(1 - Tr)], with this record's Joback Cp_ig, Tc (iupac) and omega; represented by a quadratic in T least-squares fitted to the equation over 277.72-352.86 K (the fitted vapour pressure's span within 0.40-0.80 Tc), max deviation 0.010 % from it";
        computedBy       "bin/curate/c287_new_components.py (rowlinson_bondi)";
        inputFingerprint "C:8,F:18";
        reproducedInCase "data/curation/batches/new_components_c309";
        uncertainty      { status unquantified; reason "Poling 5e p. 6.22: 2.5 % AAD on 194 substances at 298 K, more than 10 % on 18 others, most hydrogen-bonded (C1-C4 alcohols and acids, water, amines); the archive locates no liquid Cp for this compound and no Zabransky supplement in hand recommends one"; }
        reviewStatus     autoPromoted;
        review           { by none; }   // DEV.md 4c C300 rule 4 (C297): nobody has reviewed it
    }
    idealGasHeatCapacity
    {
        origin           estimated;
        method           "Joback";
        methodVersion    "joback-poling5e-table2-2";
        input            joback;
        inputFingerprint "C:8,F:18";
        reproducedInCase "data/curation/batches/new_components_c309";
        uncertainty      { status unquantified; reason "Joback group contribution (Joback & Reid 1987); a few percent for Cp_ig of ordinary organics"; }
    }
    dHf_298
    {
        origin           estimated;
        method           "Joback";
        methodVersion    "joback-poling5e-table2-2";
        input            joback;
        inputFingerprint "C:8,F:18";
        reproducedInCase "data/curation/batches/new_components_c309";
        uncertainty      { status unquantified; reason "Joback group contribution (Joback & Reid 1987); several kJ/mol, more for polyfunctional molecules"; }
        notes            "the ThermoML archive carries no enthalpy of formation or combustion block for this compound (searched)";
    }
    s_298
    {
        origin           estimated;
        method           "derived from Joback: s_298 = (dHf_298 - dGf_298)/298.15 + the sum of the elements' standard entropies, with Joback's dGf_298 = -3467380 J/mol (not stored: dGf derives from dHf and s_298)";
        methodVersion    "joback-poling5e-table2-2";
        input            joback;
        inputFingerprint "C:8,F:18";
        elementEntropies "CODATA Key Values for Thermodynamics (Cox, Wagman & Medvedev, 1989): S(C, graphite) 5.74, S(H2, g) 130.680, S(O2, g) 205.152, S(N2, g) 191.609, S(F2, g) 202.791, S(Cl2, g) 223.081, S(Br2, l) 152.206, S(I2, cr) 116.139 J/(mol K)";
        reproducedInCase "data/curation/batches/new_components_c309";
        uncertainty      { status unquantified; reason "inherits the errors of Joback's dHf_298 and dGf_298"; }
    }
    vaporPressure
    {
        origin        fitted;
        method        "vaporPressureFit (three-parameter Antoine; objective twoStage: least squares in log10 P, then the largest relative error in P minimised from it; every usable study fitted, outliers above 15 % discarded by name)";
        methodVersion "choupoProps Choupo-dev";
        fittedInCase  "data/curation/components/perfluorooctane";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4 (C297): nobody has reviewed it
        fitGrade      clean;   // DEV.md 4c C285: the worse of the grades below
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1: the residual of the points it was fitted to
        fitGradeMaxRelativeError_pct 3.612634;   // grade clean
        promotedBy    "bin/choupo-curate vp --promote";
        promotedDate  "2026-11-11";
        reviewReason  "regressed by bin/choupo-curate from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree";
        uncertainty   "the fit's maximum relative error over every kept measurement, below";
        replaces      "model AmbroseWalton (a corresponding-states estimate from Tc, Pc, omega); \`bin/choupo-curate revert <component>\` restores it";
        evidence
        (
            {
                role      fit;
                dataset   "constant/archiveExtracts/perfluorooctane-vapourPressure-acs.jced.6b00409.dat";
                doi       "10.1021/acs.jced.6b00409";
                sha256    "a1eb13ae19d0767952ed321a69d458e000b7f96dbedbe591f8cbe66aaa6eee8a";
                articleSha256 "8c0b855929ff94f1a7267f051c3dddae923d80616e21bbbe7b18496c79e095a3";
                pointsKept    10;
                pointsDropped 0;
                provenance measured;
            }
            {
                role      fit;
                dataset   "constant/archiveExtracts/perfluorooctane-vapourPressure-j.fluid.2013.01.017.dat";
                doi       "10.1016/j.fluid.2013.01.017";
                sha256    "12db4f116da115f0801b7ead3bb439cc4b1ec14b3c32a5a03e0f38b66f88becf";
                articleSha256 "1733e88bbed2d0e2adc02b923cde686244a8cc4fc5d092d40e59a211f9f74011";
                pointsKept    5;
                pointsDropped 0;
                provenance measured;
            }
            {
                role      fit;
                dataset   "constant/archiveExtracts/perfluorooctane-vapourPressure-j.fluid.2015.07.054.dat";
                doi       "10.1016/j.fluid.2015.07.054";
                sha256    "7a6aa34a5fd585db0916f16f7ad9b94d8e350ed0239a618820c05cc04e3685e0";
                articleSha256 "a38eb226cb4251ab44919d60f6810728a662874e0520a0a9f7eb3fbf798866f1";
                pointsKept    5;
                pointsDropped 0;
                provenance measured;
            }
            {
                role      fit;
                dataset   "constant/archiveExtracts/perfluorooctane-vapourPressure-j.fluid.2018.12.005.dat";
                doi       "10.1016/j.fluid.2018.12.005";
                sha256    "756dae7c8aa93506bfb75ec40cad65591c2334d8305eeba8d395c3d21ac6076f";
                articleSha256 "b536ef0c3e1b5db9c2b4435228869122145b244285d479fd8d63d551722a8d74";
                pointsKept    5;
                pointsDropped 0;
                provenance measured;
            }
        );
        acceptance
        {
            rule        "the default of DEV.md 4c C285 (graded): max relative error in P over the kept points 5 / 10 / 20 %, and |Tnb - Tb| 1 / 2 / 4 K where Tb lies outside their range, are the upper limits of clean / warning / severe; above, refused; the grade is the worse of the two";
            verdict     accepted;
            studies     4;
            pointsKept  25;
            pointsDropped 0;
            dropped     "none";
            aad_pct     1.963835;   // the fitted Antoine, every kept point
            max_pct     3.612634;
            awAad_pct   6.990760;   // the AmbroseWalton curve it replaces, the same points
            awMax_pct   18.361624;
            Tnb_fit     380.8677;   // K, the fitted curve at 101.325 kPa
        }
    }
    surfaceTension
    {
        origin        fitted;
        method        "least squares on ln sigma of sigma/(N/m) = A tau^n, tau = 1 - T/Tc (A, n; B = 0; Tc the record's own), then the largest relative error minimised; every laboratory the archive holds for the pure liquid at <= 200 kPa; points beyond 15 % after the first stage discarded by name";
        fittedBy      "bin/curate/transport_fit.py";
        reviewStatus  autoPromoted;
        review        { by none; }   // DEV.md 4c C300 rule 4: nobody has reviewed it
        fitGrade      warning;   // DEV.md 4c C336 class B limits 10 / 20 / 30 % on the max relative error
        fitGradeBasis inSample;   // DEV.md 4c C300 rule 1
        fitGradeCap   ( singleLaboratory );   // DEV.md 4c C300 rule 2
        fitGradeMaxRelativeError_pct 0.349410;
        Trange        (288.05 323.85);   // K, the kept points -- outside it the engine announces an extrapolation
        reviewReason  "regressed by a machine from archive-transcribed measurements; not yet read back against the articles";
        reuse         "Choupo's own regression; the measured points belong to the cited articles and are not reproduced in this record or this tree (DEV.md 4c C328)";
        evidence
        (
                { doi "10.1021/je060199g"; articleSha256 "7d4b3a15abc6fd1ddd84601ee1d7bc8ff73354994e1dfb15c46a9bd6f0987647"; pointsKept 7; pointsDropped 0; provenance measured; }
        );
        acceptance
        {
            verdict     accepted;
            studies     1;
            pointsKept  7;
            pointsDropped 0;
            dropped     "none";
            aad_pct     0.294663;
            max_pct     0.349410;
        }
    }
    vaporisation
    {
        origin        derived;
        method        "Clausius-Clapeyron at 298.15 K on this record's own vapour-pressure law (39.57 kJ/mol, real vapour), plus the second-virial correction to the ideal gas (0.09 kJ/mol); bin/curate/vaporisation_data.py";
        citation      "this record's vaporPressure, and its provenance";
        uncertainty   "3 % of the heat: the band within which a second route agrees";
        inputs        // J/mol to the ideal gas, the slope of each article's vapour pressures
        (
            { value 40464; unit J/mol; doi "10.1016/j.fluid.2018.12.005"; }
        );
    }
}
`;function Be(n,t){const a={},c={},C={},b={},s=/\{\s*name\s+(\S+);\s*mainGroup\s+(\S+);\s*R\s+([-+0-9.eE]+);\s*Q\s+([-+0-9.eE]+);\s*\}/g;for(let l=s.exec(n);l;l=s.exec(n))C[l[1]]=l[2],a[l[1]]=Number(l[3]),c[l[1]]=Number(l[4]);const g=/\{\s*i\s+(\S+);\s*j\s+(\S+);\s*a\s+([-+0-9.eE]+);\s*\}/g;for(let l=g.exec(t);l;l=g.exec(t))b[`${l[1]}/${l[2]}`]=Number(l[3]);return{R:a,Q:c,main:C,a:b}}function Qe(n){const t=/\bunifac\s*\(([\s\S]*?)\)\s*;/.exec(n);if(!t)return null;const a=[],c=/\{\s*group\s+(\S+);\s*count\s+(\d+);\s*\}/g;for(let C=c.exec(t[1]);C;C=c.exec(t[1]))a.push({group:C[1],count:Number(C[2])});return a.length>0?a:null}const re=10;function Oe(n,t){const a=n.reduce((c,C,b)=>c+C*t[b],0);return n.map((c,C)=>a>0?c*t[C]/a:0)}function ue(n,t,a){const c=n.length,C=Oe(n,t),b=Array.from({length:c},(s,g)=>C.reduce((l,v,H)=>l+v*a[H][g],0));return n.map((s,g)=>{let l=0,v=0;for(let H=0;H<c;H++)l+=C[H]*a[H][g],b[H]>0&&(v+=C[H]*a[g][H]/b[H]);return l>0?s*(1-Math.log(l)-v):0})}function me(n,t,a,c){const C=new Set;for(const i of t)for(const o of i)C.add(o.group);const b=[...C].sort();for(const i of b)if(n.R[i]===void 0)throw new Error(`UNIFAC subgroup '${i}' is not in groups.dat`);const s=t.length,g=b.map(i=>n.R[i]),l=b.map(i=>n.Q[i]),v=b.map(i=>n.main[i]),H=t.map(i=>b.map(o=>i.filter(h=>h.group===o).reduce((h,j)=>h+j.count,0))),p=H.map(i=>i.reduce((o,h,j)=>o+h*g[j],0)),T=H.map(i=>i.reduce((o,h,j)=>o+h*l[j],0)),A=p.map((i,o)=>re/2*(i-T[o])-(i-1)),w=v.map(i=>v.map(o=>i===o?0:n.a[`${i}/${o}`]??0)),N=w.map((i,o)=>i.map((h,j)=>v[o]===v[j]?1:Math.exp(-h/a))),r=[...new Set(v)].sort(),y=[];for(const i of r)for(const o of r)i!==o&&n.a[`${i}/${o}`]===void 0&&y.push(`${i}/${o}`);const M=p.reduce((i,o,h)=>i+o*c[h],0),ne=T.reduce((i,o,h)=>i+o*c[h],0),k=A.reduce((i,o,h)=>i+o*c[h],0),U=b.map((i,o)=>H.reduce((h,j,x)=>h+j[o]*c[x],0)),W=U.reduce((i,o)=>i+o,0),q=U.map(i=>W>0?i/W:0),_=H.map(i=>{const o=i.reduce((h,j)=>h+j,0);return i.map(h=>o>0?h/o:0)}),L=ue(l,q,N),z=_.map(i=>ue(l,i,N)),V=p.map(i=>i/M),G=T.map((i,o)=>i/ne/(p[o]/M)),B=p.map((i,o)=>Math.log(V[o])+re/2*T[o]*Math.log(G[o])+A[o]-V[o]*k),Y=H.map((i,o)=>i.reduce((h,j,x)=>j>0?h+j*(L[x]-z[o][x]):h,0)),K=Array.from({length:s},(i,o)=>Math.exp(B[o]+Y[o]));return{groups:b,mainOf:v,R:g,Q:l,nu:H,r:p,q:T,l:A,psi:N,a:w,absent:y,Xmix:q,thetaMix:Oe(l,q),Xpure:_,lnGmix:L,lnGpure:z,phiOverX:V,thetaOverPhi:G,lnC:B,lnR:Y,gamma:K}}const F="props/compare/compare_vle_etoh_water",se="gamma_unifac.csv",Je=41;function Ue(n,t,a){return["operations","(","    {","        name        gamma_unifac;","        type        propertyScan1D;",`        vary        { variable x[${n}];  from 0.0;  to 1.0;  n ${Je}; }`,`        state       { T ${a.toFixed(2)} K;  P 1.01325 bar;  composition { ${n} 0.5;  ${t} 0.5; } }`,"        thermo","        {","            equilibrium { liquid { activityModel { model UNIFAC; } } }","        }",`        properties  ( gamma_${n}  gamma_${t} );`,`        output      { file ${se}; }`,"    }",");",""].join(`
`)}function We(n,t,a,c){const C=n["constant/thermoPhysPropDict"];if(C===void 0)throw new Error(`'${F}' carries no constant/thermoPhysPropDict`);const b=/^components\s*\([^)]*\);/m;if(!b.test(C))throw new Error(`'${F}': the components line was not found`);const s={...n};return s["constant/thermoPhysPropDict"]=C.replace(b,`components       ( ${t}  ${a} );`),s["system/propsDict"]=Ue(t,a,c),s}function he(n){if(!n)return null;const a=n.trim().split(`
`).slice(1).map(c=>c.split(",").map(Number)).filter(c=>c.length>=3&&c.every(C=>Number.isFinite(C)));return a.length<2?null:{x:a.map(c=>c[0]),g1:a.map(c=>c[1]),g2:a.map(c=>c[2])}}function fe(n,t){let a=0;return n.x.forEach((c,C)=>{Math.abs(c-t)<Math.abs(n.x[a]-t)&&(a=C)}),a}const te="var(--mantine-color-dimmed)",Le="var(--mantine-color-blue-6)",ze="var(--mantine-color-orange-7)",Ye={border:"1px solid var(--mantine-color-default-border)",borderRadius:6},be=Be(xe,Me),P=(n,t)=>{const a=Qe(n);if(!a)throw new Error(`component record '${t}' declares no UNIFAC groups`);return a},J=[{id:"ethanol-water",c1:"ethanol",c2:"water",n1:"ethanol",n2:"water",g1:P(pe,"ethanol"),g2:P(le,"water")},{id:"acetone-water",c1:"acetone",c2:"water",n1:"acetone",n2:"water",g1:P(ke,"acetone"),g2:P(le,"water")},{id:"hexane-ethanol",c1:"nHexane",c2:"ethanol",n1:"n-hexane",n2:"ethanol",g1:P(qe,"nHexane"),g2:P(pe,"ethanol")},{id:"ethylacetate-perfluorooctane",c1:"ethylAcetate",c2:"perfluorooctane",n1:"ethyl acetate",n2:"perfluorooctane",g1:P(Ve,"ethylAcetate"),g2:P(Ge,"perfluorooctane")}],$=J[3],$e={"ethanol-water":"ethanol + water","acetone-water":"acetone + water","hexane-ethanol":"n-hexane + ethanol","ethylacetate-perfluorooctane":"ethyl acetate + perfluorooctane"},d=(n,t)=>n!=null&&Number.isFinite(n)?n.toFixed(t):"…",Z=n=>n.map(t=>`${t.count} ${t.group}`).join(", ");function He(n,t){return _e(()=>{const a=Ne(F);if(!a?.files.rawFiles)throw new Error(`case '${F}' is not in the bundled corpus`);return we(F,We(a.files.rawFiles,n.c1,n.c2,t))},`${n.id}|${t}`,"choupoProps")}function Ze(n){const t=n.result?.advisories?.find(c=>c.locus==="UNIFAC group interactions");if(t)return t.message;const a=/UNIFAC: the published interaction table [^\n]*/.exec(n.log??n.result?.log??"");return a?a[0]:null}function I({n,title:t,children:a}){return e.jsxs(oe,{p:"xs","data-example":n,style:Ye,children:[e.jsxs(De,{order:5,children:["Example ",n,". ",t]}),e.jsx(ee,{gap:6,mt:4,children:a})]})}const X=(n,t)=>e.jsx(f.Th,{children:n},t),Q=(n,t)=>e.jsx(f.Td,{children:n},t);function je(n){const t=[];return n.mainOf.forEach((a,c)=>{t.some(C=>C.main===a)||t.push({main:a,k:c})}),t}function Cn(){const[n,t]=E.useState(J[0].id),[a,c]=E.useState(323.15),[C,b]=E.useState(.5),s=J.find(u=>u.id===n)??J[0],g=He(s,a),l=He($,a),v={mode:"live",case:F,busy:g.busy,runKey:`${s.id}|${a}`},H={mode:"live",case:F,busy:l.busy,runKey:`gap|${a}`},p=E.useMemo(()=>he(g.result?.csvFiles?.[se]),[g.result]),T=E.useMemo(()=>he(l.result?.csvFiles?.[se]),[l.result]),A=p?fe(p,C):null,w=p&&A!==null?p.g1[A]:null,N=p&&A!==null?p.g2[A]:null,r=E.useMemo(()=>me(be,[s.g1,s.g2],a,[C,1-C]),[s,a,C]),y=E.useMemo(()=>me(be,[$.g1,$.g2],a,[.5,.5]),[a]),M=g.err??l.err,ne=M?e.jsx(Pe,{color:"red",variant:"light",title:"The run ended with an error",children:e.jsx(O,{size:"xs",ff:"monospace",style:{whiteSpace:"pre-wrap"},children:M})}):null,k=`${s.n1} (1) + ${s.n2} (2), T = ${a.toFixed(2)} K, x₁ = ${C.toFixed(3)}`,U=e.jsxs(ee,{gap:"xs","data-card":"unifac-figure",children:[e.jsxs(O,{size:"xs",c:te,children:["Activity coefficients of ",s.n1," (1) and ",s.n2," (2) at ",a.toFixed(2)," K against the liquid mole fraction x₁ of ",s.n1," (mol/mol); logarithmic ordinate, dimensionless.  The pair and temperature controls re-run the engine; the composition control selects a row of the run."]}),e.jsxs(oe,{style:{display:"grid",gap:14,gridTemplateColumns:"minmax(200px, 250px) 1fr"},children:[e.jsxs(ee,{gap:10,children:[e.jsx(S,{of:"assumption",set:["pair","temperature T","composition x₁"]}),e.jsx(ae,{label:"pair",children:e.jsx(Te,{orientation:"vertical",fullWidth:!0,size:"xs",value:n,onChange:t,data:J.map(u=>({value:u.id,label:$e[u.id]??u.id}))})}),e.jsx(ae,{label:`temperature T = ${a.toFixed(2)} K`,children:e.jsx(de,{min:283.15,max:363.15,step:5,value:a,onChange:c,label:null})}),e.jsx(ae,{label:`composition x₁ = ${C.toFixed(3)}`,children:e.jsx(de,{min:0,max:1,step:.025,value:C,onChange:b,label:null})}),g.busy&&e.jsxs(ce,{gap:6,wrap:"nowrap",children:[e.jsx(ye,{size:"xs"}),e.jsx(O,{size:"xs",c:te,children:"computing the activity coefficients…"})]}),e.jsxs(ee,{gap:4,children:[e.jsxs(Ce,{variant:"light",color:"blue",tt:"none",children:["γ₁ = ",d(w,4)]}),e.jsxs(Ce,{variant:"light",color:"orange",tt:"none",children:["γ₂ = ",d(N,4)]})]})]}),e.jsxs(oe,{style:{minWidth:0},children:[e.jsx(S,{of:"engine",run:v,note:"choupoProps, operation propertyScan1D with model UNIFAC, in a copy of the case: its component list and its operation are replaced, its thermodynamic package is kept"}),p?e.jsx(Ke,{ylog:!0,series:[{name:`γ₁, ${s.n1}`,color:Le,line:p.x.map((u,m)=>[u,p.g1[m]]),points:A!==null?[[p.x[A],p.g1[A]]]:[]},{name:`γ₂, ${s.n2}`,color:ze,line:p.x.map((u,m)=>[u,p.g2[m]]),points:A!==null?[[p.x[A],p.g2[A]]]:[]}],xLabel:`x₁, mole fraction of ${s.n1} in the liquid (mol/mol)`,yLabel:"activity coefficient γ (-)",ariaLabel:`Activity coefficients of ${s.n1} and ${s.n2} against liquid composition, computed by the engine with UNIFAC`}):e.jsx(O,{size:"sm",c:te,children:g.busy?"computing the activity coefficients…":"the activity coefficients have yet to arrive"})]})]})]}),W=e.jsxs(I,{n:1,title:"Volume and area parameters of the two molecules",children:[e.jsx(S,{of:["reference","page"],note:"R, Q and the main groups are the catalogue record parameters/UNIFAC/groups.dat; the counts are each component's own record",arithmetic:"r = Σ ν R; q = Σ ν Q; l = (z/2)(r − q) − (r − 1), z = 10"}),e.jsxs(O,{size:"sm",children:[s.n1," is ",Z(s.g1),"; ",s.n2," is ",Z(s.g2),"."]}),e.jsx(f.ScrollContainer,{minWidth:440,children:e.jsxs(f,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-size":"",children:[e.jsx(f.Thead,{children:e.jsx(f.Tr,{children:["subgroup","main group","R","Q",`ν in ${s.n1}`,`ν in ${s.n2}`].map(X)})}),e.jsx(f.Tbody,{children:r.groups.map((u,m)=>e.jsx(f.Tr,{children:[u,r.mainOf[m],r.R[m].toFixed(4),r.Q[m].toFixed(3),r.nu[0][m],r.nu[1][m]].map(Q)},u))})]})}),e.jsxs(O,{size:"sm",children:[s.n1,": r₁ = ",d(r.r[0],4),", q₁ = ",d(r.q[0],3),", l₁ = ",d(r.l[0],4),"."," ",s.n2,": r₂ = ",d(r.r[1],4),", q₂ = ",d(r.q[1],3),", l₂ = ",d(r.l[1],4),". The ratio q/r is ",d(r.q[0]/r.r[0],3)," and ",d(r.q[1]/r.r[1],3),": the surface offered per unit of volume."]})]}),q=e.jsxs(I,{n:2,title:"Combinatorial part at the composition set",children:[e.jsx(S,{of:["page","assumption"],set:["pair","composition x₁"],arithmetic:"φᵢ/xᵢ = rᵢ/Σxⱼrⱼ; θᵢ/φᵢ = (qᵢ/Σxⱼqⱼ)/(rᵢ/Σxⱼrⱼ); ln γᵢᶜ = ln(φᵢ/xᵢ) + (z/2) qᵢ ln(θᵢ/φᵢ) + lᵢ − (φᵢ/xᵢ) Σxⱼlⱼ"}),e.jsxs(O,{size:"sm","data-example-comb":"",children:["At x₁ = ",C.toFixed(3),", with the parameters of Example 1: φ₁/x₁ = ",d(r.phiOverX[0],4),", θ₁/φ₁ = ",d(r.thetaOverPhi[0],4),", ln γ₁ᶜ = ",d(r.lnC[0],4),"; φ₂/x₂ = ",d(r.phiOverX[1],4),", θ₂/φ₂ = ",d(r.thetaOverPhi[1],4),", ln γ₂ᶜ = ",d(r.lnC[1],4),".  The lattice coordination number is z = ",re,".  The values are independent of temperature."]})]}),_=je(r),L=(u,m)=>r.absent.includes(`${u}/${m}`),z=e.jsxs(I,{n:3,title:"Interaction factors at the temperature set",children:[e.jsx(S,{of:["reference","page","assumption"],set:["pair","temperature T"],note:"a is the catalogue record parameters/UNIFAC/interactions.dat",arithmetic:"Ψ(m,n) = exp(−a(m,n)/T); 1 within a main group"}),_.length<2?e.jsxs(O,{size:"sm",children:["Every subgroup of this pair belongs to the main group ",_[0]?.main,": all interaction factors are 1."]}):e.jsx(f.ScrollContainer,{minWidth:440,children:e.jsxs(f,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-psi":"",children:[e.jsx(f.Thead,{children:e.jsx(f.Tr,{children:["main group m","main group n","a(m,n), K",`Ψ(m,n) at ${a.toFixed(2)} K`].map(X)})}),e.jsx(f.Tbody,{children:_.flatMap(u=>_.filter(m=>m.main!==u.main).map(m=>e.jsx(f.Tr,{children:[u.main,m.main,L(u.main,m.main)?"unlisted in the table; taken as 0":r.a[u.k][m.k].toFixed(2),r.psi[u.k][m.k].toFixed(4)].map(Q)},`${u.main}/${m.main}`)))})]})}),e.jsx(O,{size:"sm",children:"The table is asymmetric: a(m,n) and a(n,m) are separate entries.  Subgroups of one main group have Ψ = 1."})]}),V=e.jsxs(I,{n:4,title:"Group fractions and group activity coefficients",children:[e.jsx(S,{of:["page","assumption"],set:["pair","temperature T","composition x₁"],arithmetic:"X(m) = Σᵢ ν(m,i) xᵢ / Σᵢ Σₙ ν(n,i) xᵢ; Θ(m) = Q(m) X(m) / Σₙ Q(n) X(n); ln Γ(k) = Q(k) [1 − ln Σ Θ(m) Ψ(m,k) − Σ Θ(m) Ψ(k,m) / Σ Θ(n) Ψ(n,m)]"}),e.jsx(f.ScrollContainer,{minWidth:520,children:e.jsxs(f,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-groups":"",children:[e.jsx(f.Thead,{children:e.jsx(f.Tr,{children:["subgroup","X, mixture","Θ, mixture","ln Γ, mixture",`ln Γ, pure ${s.n1}`,`ln Γ, pure ${s.n2}`].map(X)})}),e.jsx(f.Tbody,{children:r.groups.map((u,m)=>e.jsx(f.Tr,{children:[u,r.Xmix[m].toFixed(4),r.thetaMix[m].toFixed(4),r.lnGmix[m].toFixed(4),r.nu[0][m]>0?r.lnGpure[0][m].toFixed(4):"–",r.nu[1][m]>0?r.lnGpure[1][m].toFixed(4):"–"].map(Q)},u))})]})}),e.jsxs(O,{size:"sm",children:[k,".  A dash marks a subgroup the pure component lacks; its reference value is unused."]})]}),G=w!==null?Math.abs(r.gamma[0]-w):null,B=N!==null?Math.abs(r.gamma[1]-N):null,Y=e.jsxs(I,{n:5,title:"Activity coefficients by hand and by the engine",children:[e.jsx(S,{of:["engine","assumption"],run:v,set:["pair","temperature T","composition x₁"]}),e.jsx(S,{of:"page",arithmetic:"ln γᵢᴿ = Σₖ ν(k,i) [ln Γ(k) − ln Γ(k), pure i]; γᵢ = exp(ln γᵢᶜ + ln γᵢᴿ)"}),e.jsx(f.ScrollContainer,{minWidth:520,children:e.jsxs(f,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-gamma":"",children:[e.jsx(f.Thead,{children:e.jsx(f.Tr,{children:["component","ln γᶜ","ln γᴿ","γ, page","γ, engine","difference"].map(X)})}),e.jsxs(f.Tbody,{children:[e.jsx(f.Tr,{children:[s.n1,d(r.lnC[0],4),d(r.lnR[0],4),d(r.gamma[0],6),d(w,6),G!==null?G.toExponential(1):"…"].map(Q)}),e.jsx(f.Tr,{children:[s.n2,d(r.lnC[1],4),d(r.lnR[1],4),d(r.gamma[1],6),d(N,6),B!==null?B.toExponential(1):"…"].map(Q)})]})]})}),e.jsxs(O,{size:"sm",children:[k,".  The residual parts sum the rows of Example 4 with the counts of Example 1; the combinatorial parts are those of Example 2.  The engine's values are the row of its scan at this composition, printed to nine significant figures in its output."]})]}),K=p?p.x.length:0,i=e.jsxs(I,{n:6,title:"Activity coefficients at infinite dilution",children:[e.jsx(S,{of:["engine","assumption"],run:v,set:["pair","temperature T"],note:"the first and the last row of the engine's scan, x₁ = 0 and x₁ = 1"}),p&&K>1?e.jsxs(O,{size:"sm","data-example-infinite":"",children:[s.n1," (1) + ",s.n2," (2) at ",a.toFixed(2)," K: γ₁∞ = ",d(p.g1[0],3)," at x₁ = ",d(p.x[0],1),", where γ₂ = ",d(p.g2[0],3),"; γ₂∞ = ",d(p.g2[K-1],3)," at x₁ = ",d(p.x[K-1],1),", where γ₁ = ",d(p.g1[K-1],3),".  Their logarithms are ",d(Math.log(p.g1[0]),3)," and"," ",d(Math.log(p.g2[K-1]),3),"."]}):e.jsx(O,{size:"sm",c:"dimmed",children:"The two values are read once the engine's scan is in hand."})]}),o=Ze(l),h=T?fe(T,.5):null,j=$,x=e.jsxs(I,{n:7,title:"Ethyl acetate and perfluorooctane: an unlisted group pair",children:[e.jsx(S,{of:["reference","page"],note:"the main-group pairs are looked up in the catalogue record parameters/UNIFAC/interactions.dat",arithmetic:"every ordered pair of the main groups of the two molecules, looked up in the table"}),e.jsxs(O,{size:"sm","data-example-gap":"",children:[j.n1," is ",Z(j.g1),"; ",j.n2," is ",Z(j.g2),".  Their main groups are ",je(y).map(u=>u.main).join(", "),".  Unlisted in the table: ",y.absent.length>0?y.absent.join(", "):"none","."]}),e.jsx(S,{of:["engine","assumption"],run:H,set:["temperature T"],note:"the same scan for this pair; the statement below is the engine's advisory for the run"}),o&&e.jsx(O,{size:"xs",ff:"monospace","data-example-advisory":"",style:{whiteSpace:"pre-wrap"},children:o}),T&&h!==null?e.jsxs(O,{size:"sm",children:["At ",a.toFixed(2)," K and x₁ = ",d(T.x[h],3)," the engine gives γ₁ = ",d(T.g1[h],4)," and γ₂ = ",d(T.g2[h],4),"; the page's arithmetic with a = 0 for the unlisted pair gives ",d(y.gamma[0],4)," and ",d(y.gamma[1],4),", of which the combinatorial parts are ln γ₁ᶜ = ",d(y.lnC[0],4)," and ln γ₂ᶜ = ",d(y.lnC[1],4),".  The unlisted pair is athermal; the combinatorial part and the other group pairs keep their values, so the mixture does not become ideal."]}):e.jsx(O,{size:"sm",c:"dimmed",children:"The engine's values are read once its scan for this pair is in hand."}),e.jsx(S,{of:"page",arithmetic:"the hand calculation of Examples 1 to 5 for this pair at x₁ = 0.5, with Ψ = 1 for the unlisted pair"})]}),D=u=>({kind:"bench",node:u}),R=(u,m,...Ae)=>({id:u,title:ie.find(Se=>Se.n===m).title,pieces:[{kind:"step",n:m},...Ae]}),ge=[{id:"activity-coefficient",title:ie[0].title,pieces:[D(U),{kind:"step",n:1}]},R("group-parameters",2,D(W)),R("combinatorial",3,D(q)),R("interaction",4,D(z)),R("group-activity",5,D(V)),R("residual",6,D(Y)),R("infinite-dilution",7,D(i)),R("unlisted-parameters",8,D(x))],ve={form:"handbook",title:"UNIFAC",question:Fe,openingNumber:e.jsxs(ce,{gap:8,wrap:"wrap",align:"center","data-opening-number":"",children:[e.jsxs(O,{size:"sm",children:[k,": γ₁ = ",d(w,3),", γ₂ = ",d(N,3),"."]}),e.jsx(S,{of:["engine","assumption"],run:v,set:["pair","temperature T","composition x₁"]})]}),steps:ie,quiz:Ie,limits:Ee,blocks:ge};return e.jsx(Re,{tool:"unifac-theory",doc:ve,alerts:ne})}export{$ as UNIFAC_GAP_PAIR,Ee as UNIFAC_LIMITS,Fe as UNIFAC_OPENING,J as UNIFAC_PAIRS,Ie as UNIFAC_QUIZ,ie as UNIFAC_STEPS,be as UNIFAC_TABLES,Cn as UnifacTheoryTool,Cn as default};
