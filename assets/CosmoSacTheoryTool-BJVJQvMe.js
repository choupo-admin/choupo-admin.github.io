import{hr as N,gm as e,bc as Z,bg as C,f as K,b7 as Oe,O as se,ag as je,d as ae,bf as r,hZ as Me,fO as Re,bk as Ee,b as Fe,z as Ve,br as Ge,E as Le,bp as Ie}from"./index-CQbO06gj.js";import{u as He}from"./methodRun-BFZD64Qg.js";import{X as re}from"./AdsorptionIsothermsTool-Csg4FRGD.js";import{K as J}from"./knobPanel-BlkOWvQ8.js";import{L as Ne}from"./lessonDocument-_IB1N41S.js";import{a as A}from"./origin-CVnMu0s1.js";import{c as Y,C as Be,b as ze,a as De}from"./cosmoSacTheoryLesson-BOBngjdi.js";import{S as ie}from"./Slider-BIPFmBHq.js";import"./engineCaveats-Byj2jDiW.js";import"./adsorptionIsothermsLesson-CLDoP_Bm.js";import"./chapters-B5arrc2V.js";const $e=`/*---------------------------------------------------------------------------*\\
    Copyright (C) 2026 Vítor Geraldes
    SPDX-License-Identifier: GPL-3.0-or-later
    Part of Choupo.  Credit: see AUTHORS ; Notices: see NOTICE.

    COSMO-SAC 2002 (Lin & Sandler, Bell 2020) + LVPP-HFTZVP-2018 (Ferrarini 2018).
\\*---------------------------------------------------------------------------*/

#include "CosmoSac.H"
#include "thermo/Component.H"
#include <cmath>
#include <iostream>
#include <stdexcept>

namespace Choupo {

// ---- COSMO-SAC 2002 constants (usnistgov/COSMOSAC, COSMO1Constants) ----------
namespace {
constexpr scalar A_EFF    = 7.5;        // effective segment area [A^2]
constexpr scalar ALPHA_P  = 16466.72;   // misfit constant [kcal A^4 / (mol e^2)]
constexpr scalar C_HB     = 85580.0;    // hydrogen-bond constant [kcal A^4 / (mol e^2)]
constexpr scalar SIGMA_HB = 0.0084;     // hydrogen-bond cutoff [e/A^2]
constexpr scalar Z_COORD  = 10.0;       // coordination number
constexpr scalar R0_NORM  = 66.69;      // volume normalisation [A^3]
constexpr scalar Q0_NORM  = 79.53;      // area normalisation [A^2]
constexpr scalar R_GAS    = 0.001987;   // gas constant [kcal/(mol K)] (Mullins-consistent)
constexpr scalar SIGMA_MIN = -0.025;    // grid [e/A^2]
constexpr scalar DSIGMA    = 0.001;

// ---- LVPP-HFTZVP-2018 constants (Ferrarini, Flores, Muniz & Soares, AIChE J.
//      64 (2018) 3443, p. 11: the HF/TZVP refit of the 2002 equations) --------
//  The SAME equations as 2002, refitted to LVPP's GAMESS HF/TZVP profiles.
//  The paper leaves two choices open; the reading used here, and how it was
//  chosen, is in docs/design/cosmo-sac-lvpp-hftzvp-2018.md and is announced on
//  every run that uses it.  z, r0, q0 and R are the 2002 ones (the paper:
//  "the original COSMO-SAC model ... the only modification ... r_avg").
constexpr scalar LVPP18_R_EFF    = 1.1565;      // standard segment radius [A]
constexpr scalar LVPP18_F_POL    = 0.8041;      // polarisation factor [-]
constexpr scalar LVPP18_C_HB     = 58250.49;    // hydrogen-bond constant [kcal A^4 / (mol e^2)]
constexpr scalar LVPP18_SIGMA_HB = 0.01008;     // hydrogen-bond cutoff [e/A^2]
constexpr scalar EPS0            = 2.395e-4;    // vacuum permittivity [e^2 mol / (kcal A)]
const char* const LVPP18_VARIANT  = "LVPP-HFTZVP-2018";
//  The profile protocol these constants were fitted with; a set under this
//  variant must declare exactly this \`protocol\` (averaging radius and decay
//  are profile-construction constants, applied by bin/curate/lvpp_sigma_profile.py).
const char* const LVPP18_PROTOCOL =
    "LVPP-18.07 GAMESS HF/TZVP; r_av 1.4 A; f_decay 3.57; d in A; sigma = q/a";
} // namespace

CosmoSac::CosmoSac(const DictPtr& dict, const std::vector<Component>& comps)
    : n_(comps.size())
{
    // The parameter SET to use, \`activityModel { model cosmoSAC; source <set>; }\`.
    // Empty -> each component's lone set (the natural default); a component with
    // several sets then REQUIRES an explicit source (no silent pick).
    const std::string want = dict->lookupWordOrDefault("source", "");

    area_.resize(n_);
    vol_.resize(n_);
    pArea_.resize(n_);

    for (std::size_t i = 0; i < n_; ++i)
    {
        const Component& c = comps[i];
        const auto names = c.cosmoSetNames();
        if (names.empty())
            throw std::runtime_error("cosmoSAC: component '" + c.name()
                + "' has no \`cosmo { <set> { area; volume; sigmaProfile ( ... ); } }\` "
                  "block in its .dat -- COSMO-SAC needs the COSMO surface data per "
                  "component (no silent crutch; add it or select another activityModel).");

        std::string set = want;
        if (set.empty()) set = c.defaultCosmoSet();
        if (set.empty())
        {
            std::string avail;
            for (const auto& s : names) avail += " " + s;
            throw std::runtime_error("cosmoSAC: component '" + c.name()
                + "' carries several COSMO sets (" + avail + " ) -- name one with "
                  "\`activityModel { model cosmoSAC; source <set>; }\`.");
        }
        if (!c.hasCosmoSet(set))
            throw std::runtime_error("cosmoSAC: component '" + c.name()
                + "' has no COSMO set '" + set + "' (add it, or pick a set it carries).");

        const Component::CosmoSet& cs = c.cosmoSet(set);
        // TWO variants, ONE set of equations: \`variant "2002"\` (Lin & Sandler,
        // VT-2005 profiles) and \`variant "LVPP-HFTZVP-2018"\` (Ferrarini 2018,
        // LVPP 18.07 GAMESS HF/TZVP profiles).  A profile is NEVER paired with
        // another variant's constants: the constants were fitted together with
        // the profiles' quantum protocol (an LVPP profile under the 2002
        // constants flips the sign of G^E on water/acetone,
        // data/tmp/COSMO_VALIDATION_STUDY.md).  So every mismatch REFUSES.
        if (cs.model != "COSMOSAC"
            || (cs.variant != "2002" && cs.variant != LVPP18_VARIANT))
            throw std::runtime_error("cosmoSAC: component '" + c.name() + "' set '" + set
                + "' declares model/variant '" + cs.model + "/" + cs.variant + "', but only "
                  "COSMOSAC variants 2002 and " + LVPP18_VARIANT + " are implemented (do not "
                  "mix a profile with the wrong variant's constants).");
        if (i == 0) variant_ = cs.variant;
        else if (cs.variant != variant_)
            throw std::runtime_error("cosmoSAC: component '" + c.name() + "' set '" + set
                + "' is variant '" + cs.variant + "' but '" + comps[0].name()
                + "' is variant '" + variant_ + "' -- one mixture, one set of "
                  "constants: every component must carry a profile of the same variant.");
        if (cs.variant == "2002"
            && (!cs.protocol.empty() || cs.source.find("LVPP") != std::string::npos))
            throw std::runtime_error("cosmoSAC: component '" + c.name() + "' set '" + set
                + "' is labelled variant 2002 but its profile declares a foreign protocol"
                  " or source ('" + (cs.protocol.empty() ? cs.source : cs.protocol)
                + "'): the 2002 constants were fitted to VT-2005 (DMol3) profiles only.");
        if (cs.variant == LVPP18_VARIANT && cs.protocol != LVPP18_PROTOCOL)
            throw std::runtime_error("cosmoSAC: component '" + c.name() + "' set '" + set
                + "' is variant " + LVPP18_VARIANT + " but declares protocol '"
                + cs.protocol + "'; these constants were fitted to profiles built as '"
                + LVPP18_PROTOCOL + "' and refuse any other (regenerate the profile with "
                  "bin/curate/lvpp_sigma_profile.py gamess).");
        if (cs.sigmaProfile.empty())
            throw std::runtime_error("cosmoSAC: component '" + c.name()
                + "' set '" + set + "' is an EXTERNAL REFERENCE (licence"
                  " externalRestricted; installed false) -- the public tree"
                  " ships no VT-2005 values, whose redistribution is not"
                  " confirmed.  Install your own copy of the profile:\\n"
                  "    bin/choupo-import-cosmo " + set + " " + c.name()
                + " <your-profile-file>\\n"
                  "which writes data/local/cosmo/" + set + "/" + c.name()
                + ".dat (gitignored, yours).  No fallback is applied.");
        if (static_cast<int>(cs.sigmaProfile.size()) != NGRID)
            throw std::runtime_error("cosmoSAC: component '" + c.name() + "' set '" + set
                + "' sigmaProfile has " + std::to_string(cs.sigmaProfile.size())
                + " points, expected " + std::to_string(NGRID)
                + " (the -0.025..0.025 e/A^2 grid, step 0.001).");
        area_[i]  = cs.area;
        vol_[i]   = cs.volume;
        pArea_[i] = cs.sigmaProfile;
    }

    // The variant's constants (the 2002 ones unless every set is LVPP-HFTZVP-2018).
    aEff_ = A_EFF;  alphaP_ = ALPHA_P;  cHB_ = C_HB;  sigmaHB_ = SIGMA_HB;
    if (variant_ == LVPP18_VARIANT)
    {
        aEff_    = 3.14159265358979323846 * LVPP18_R_EFF * LVPP18_R_EFF;
        alphaP_  = 0.3 * LVPP18_F_POL * std::pow(aEff_, 1.5) / EPS0;
        cHB_     = LVPP18_C_HB;
        sigmaHB_ = LVPP18_SIGMA_HB;
        static bool announced = false;      // once per run, not per rebuild
        if (!announced)
        {
            announced = true;
            std::cerr << "[cosmoSAC] variant " << LVPP18_VARIANT << " (Ferrarini et al.,"
                " AIChE J. 64 (2018) 3443; profiles: LVPP sigma-profile database 18.07,"
                " GAMESS HF/TZVP, MIT).  PREDICTIVE: no binary parameter is fitted.\\n"
                "  The paper leaves TWO choices open: the decay f_decay of the charge"
                " averaging, and the area in the misfit constant alpha'.  Reading used:"
                " f_decay 3.57 with distances in A, and alpha' = 0.3 f_pol (pi r_eff^2)^1.5"
                " / eps0 = " << alphaP_ << " kcal A^4/(mol e^2), a_eff = " << aEff_
                << " A^2.\\n  That reading was SELECTED among the four on Lin & Sandler"
                " 2002 Table 2 (ln gamma-inf in water and hexane, 298.15 K): that table"
                " CHOSE it, so agreeing with it proves no prediction (docs/design/cosmo-sac-lvpp-hftzvp-2018.md).\\n";
        }
    }

    // The sigma grid + the (temperature-independent) exchange-energy matrix.
    for (int m = 0; m < NGRID; ++m) sigma_[m] = SIGMA_MIN + DSIGMA * m;
    for (int m = 0; m < NGRID; ++m)
        for (int nn = 0; nn < NGRID; ++nn)
        {
            const scalar sm = sigma_[m], sn = sigma_[nn];
            const scalar s_acc = std::max(sm, sn);
            const scalar s_don = std::min(sm, sn);
            dW_[m][nn] = 0.5 * alphaP_ * (sm + sn) * (sm + sn)
                       + cHB_ * std::max(0.0, s_acc - sigmaHB_)
                             * std::min(0.0, s_don + sigmaHB_);
        }
}

std::vector<scalar>
CosmoSac::lnSegmentGamma(scalar T_K, const std::vector<scalar>& pProb) const
{
    // exp(-DELTAW/RT), then Gamma(m) = 1 / sum_n p(n) Gamma(n) exp(-DW/RT),
    // fixed-point with 1/2 damping (NIST recipe), tol 1e-8.
    const scalar RT = R_GAS * T_K;
    std::vector<scalar> G(NGRID, 1.0), Gnew(NGRID, 1.0);
    for (int iter = 0; iter < 500; ++iter)
    {
        scalar maxdiff = 0.0;
        for (int m = 0; m < NGRID; ++m)
        {
            scalar s = 0.0;
            for (int nn = 0; nn < NGRID; ++nn)
                s += pProb[nn] * G[nn] * std::exp(-dW_[m][nn] / RT);
            Gnew[m] = 1.0 / s;
            maxdiff = std::max(maxdiff, std::fabs(Gnew[m] - G[m]));
        }
        for (int m = 0; m < NGRID; ++m) G[m] = 0.5 * (G[m] + Gnew[m]);
        if (maxdiff < 1e-8) break;
    }
    std::vector<scalar> lnG(NGRID);
    for (int m = 0; m < NGRID; ++m) lnG[m] = std::log(G[m]);
    return lnG;
}

sVector CosmoSac::gamma(scalar T_K, const sVector& x) const
{
    // ---- RESIDUAL: mixture segment activities vs each pure component's --------
    scalar Amix = 0.0;
    for (std::size_t i = 0; i < n_; ++i) Amix += x[i] * area_[i];

    std::vector<scalar> pS(NGRID, 0.0);              // mixture probability profile
    if (Amix > 0.0)
        for (int k = 0; k < NGRID; ++k)
        {
            scalar acc = 0.0;
            for (std::size_t i = 0; i < n_; ++i) acc += x[i] * pArea_[i][k];
            pS[k] = acc / Amix;
        }
    const std::vector<scalar> lnGS = lnSegmentGamma(T_K, pS);

    // ---- COMBINATORIAL (Staverman-Guggenheim) sums ---------------------------
    scalar sumRx = 0.0, sumQx = 0.0;
    std::vector<scalar> r(n_), q(n_), l(n_);
    for (std::size_t i = 0; i < n_; ++i)
    {
        r[i] = vol_[i]  / R0_NORM;
        q[i] = area_[i] / Q0_NORM;
        l[i] = 0.5 * Z_COORD * (r[i] - q[i]) - (r[i] - 1.0);
        sumRx += r[i] * x[i];
        sumQx += q[i] * x[i];
    }
    scalar sumXl = 0.0;
    for (std::size_t i = 0; i < n_; ++i) sumXl += x[i] * l[i];

    sVector out(n_);
    for (std::size_t i = 0; i < n_; ++i)
    {
        // residual: pure-i probability profile + its own segment activities
        std::vector<scalar> pI(NGRID);
        for (int k = 0; k < NGRID; ++k) pI[k] = pArea_[i][k] / area_[i];
        const std::vector<scalar> lnGI = lnSegmentGamma(T_K, pI);
        scalar res = 0.0;
        for (int k = 0; k < NGRID; ++k) res += pI[k] * (lnGS[k] - lnGI[k]);
        res *= area_[i] / aEff_;

        // combinatorial (x-free ratios, so infinite dilution x_i=0 is finite)
        const scalar phi_over_x   = (sumRx > 0.0) ? r[i] / sumRx : 0.0;
        const scalar theta_over_x = (sumQx > 0.0) ? q[i] / sumQx : 0.0;
        scalar comb = 0.0;
        if (phi_over_x > 0.0)
            comb = std::log(phi_over_x)
                 + 0.5 * Z_COORD * q[i] * std::log(theta_over_x / phi_over_x)
                 + l[i] - phi_over_x * sumXl;

        out[i] = std::exp(comb + res);
    }
    return out;
}

} // namespace Choupo
`,y=51,ne=500,qe=1e-8,ke=41,We="gamma_cosmo.csv",Ze=3.141592653589793;function Ke(n){const a={};for(const i of n.matchAll(/constexpr scalar\s+(\w+)\s*=\s*([-+\d.eE]+)\s*;/g))a[i[1]]=Number(i[2]);const o=i=>{const b=a[i];if(b===void 0||!Number.isFinite(b))throw new Error(`CosmoSac.cpp declares no constant ${i}`);return b},c={z:o("Z_COORD"),r0:o("R0_NORM"),q0:o("Q0_NORM"),R:o("R_GAS"),sigmaMin:o("SIGMA_MIN"),dSigma:o("DSIGMA")},m={rEff:o("LVPP18_R_EFF"),fPol:o("LVPP18_F_POL"),eps0:o("EPS0")},g=Ze*m.rEff*m.rEff;return{c2002:{...c,aEff:o("A_EFF"),alphaP:o("ALPHA_P"),cHB:o("C_HB"),sigmaHB:o("SIGMA_HB")},lvpp:{...c,aEff:g,alphaP:.3*m.fPol*Math.pow(g,1.5)/m.eps0,cHB:o("LVPP18_C_HB"),sigmaHB:o("LVPP18_SIGMA_HB")},lvppInputs:m}}const Xe="props/molecular/cosmoSAC01_water_ethanol",Qe="props/molecular/cosmoSAC03_ethanol_water_predictive",k=[{id:"2002",label:"2002 constants",host:Xe,set:"VT2005"},{id:"lvpp",label:"LVPP-HFTZVP-2018",host:Qe,set:"LVPP-HFTZVP-2018"}];function W(n,a){const c=new RegExp(`(^|\\s)${a.replace(/[-]/g,"\\-")}\\s*\\{`,"m").exec(n.slice(n.search(/^cosmo\s*$|^cosmo\s*\{/m)));if(!c)throw new Error(`the record carries no cosmo set '${a}'`);const m=n.search(/^cosmo\s*$|^cosmo\s*\{/m)+c.index+c[0].length;let g=1,i=m;for(;i<n.length&&g>0;i++)n[i]==="{"?g++:n[i]==="}"&&g--;const b=n.slice(m,i-1),u=f=>{const T=new RegExp(`^\\s*${f}\\s+([-+\\d.eE]+)\\s*;`,"m").exec(b);if(!T)throw new Error(`cosmo set '${a}' declares no ${f}`);return Number(T[1])},x=/sigmaProfile\s*\(([^)]*)\)/.exec(b);if(!x)throw new Error(`cosmo set '${a}' declares no sigmaProfile`);const h=x[1].trim().split(/\s+/).map(Number);if(h.length!==y||h.some(f=>!Number.isFinite(f)))throw new Error(`cosmo set '${a}': the sigmaProfile does not hold ${y} numbers`);return{area:u("area"),volume:u("volume"),profile:h}}const D=(n,a)=>n.sigmaMin+n.dSigma*a;function fe(n,a,o){const c=Math.max(a,o),m=Math.min(a,o);return .5*n.alphaP*(a+o)*(a+o)+n.cHB*Math.max(0,c-n.sigmaHB)*Math.min(0,m+n.sigmaHB)}function Ue(n){const a=[];for(let o=0;o<y;o++){const c=[];for(let m=0;m<y;m++)c.push(fe(n,D(n,o),D(n,m)));a.push(c)}return a}function ce(n,a,o,c){const m=n.R*o,g=a.map(x=>x.map(h=>Math.exp(-h/m))),i=new Array(y).fill(1),b=new Array(y).fill(1);let u=0;for(let x=0;x<ne;x++){u=x+1;let h=0;for(let f=0;f<y;f++){let T=0;for(let d=0;d<y;d++)T+=c[d]*i[d]*g[f][d];b[f]=1/T,h=Math.max(h,Math.abs(b[f]-i[f]))}for(let f=0;f<y;f++)i[f]=.5*(i[f]+b[f]);if(h<qe)break}return{lnG:i.map(Math.log),sweeps:u}}function Je(n,a,o,c){const m=a.length,g=Ue(n),i=a.reduce((l,p,S)=>l+c[S]*p.area,0),b=new Array(y).fill(0);if(i>0)for(let l=0;l<y;l++){let p=0;for(let S=0;S<m;S++)p+=c[S]*a[S].profile[l];b[l]=p/i}const u=ce(n,g,o,b),x=a.map(l=>l.volume/n.r0),h=a.map(l=>l.area/n.q0),f=x.map((l,p)=>.5*n.z*(l-h[p])-(l-1)),T=x.reduce((l,p,S)=>l+p*c[S],0),d=h.reduce((l,p,S)=>l+p*c[S],0),Q=f.reduce((l,p,S)=>l+p*c[S],0),v=a.map(l=>l.profile.map(p=>p/l.area)),j=v.map(l=>ce(n,g,o,l)),O=x.map(l=>T>0?l/T:0),L=h.map((l,p)=>d>0&&O[p]>0?l/d/O[p]:0),_=x.map((l,p)=>O[p]>0?Math.log(O[p])+.5*n.z*h[p]*Math.log(L[p])+f[p]-O[p]*Q:0),$=a.map((l,p)=>{let S=0;for(let I=0;I<y;I++)S+=v[p][I]*(u.lnG[I]-j[p].lnG[I]);return S*l.area/n.aEff});return{r:x,q:h,l:f,phiOverX:O,thetaOverPhi:L,lnC:_,lnR:$,gamma:_.map((l,p)=>Math.exp(l+$[p])),pMix:b,pPure:v,lnGmix:u.lnG,lnGpure:j.map(l=>l.lnG),sweepsMix:u.sweeps,sweepsPure:j.map(l=>l.sweeps)}}function Ye(n,a,o,c){const m=n["constant/thermoPhysPropDict"];if(m===void 0)throw new Error("the host case carries no constant/thermoPhysPropDict");const g=/^components\s*\([^)]*\);/m;if(!g.test(m))throw new Error("the host case: the components line was not found");const i={...n};return i["constant/thermoPhysPropDict"]=m.replace(g,`components       ( ${a}  ${o} );`),i["system/propsDict"]=["operations","(","    {","        name        gamma_cosmo;","        type        propertyScan1D;",`        vary        { variable x[${a}];  from 0.0;  to 1.0;  n ${ke}; }`,`        state       { T ${c.toFixed(2)} K;  P 1.01325 bar;  composition { ${a} 0.5;  ${o} 0.5; } }`,`        properties  ( gamma_${a}  gamma_${o} );`,`        output      { file ${We}; }`,"    }",");",""].join(`
`),i}function le(n){if(!n)return null;const o=n.trim().split(`
`).slice(1).map(c=>c.split(",").map(Number)).filter(c=>c.length>=3&&c.every(m=>Number.isFinite(m)));return o.length<2?null:{x:o.map(c=>c[0]),g1:o.map(c=>c[1]),g2:o.map(c=>c[2])}}function me(n,a){let o=0;return n.x.forEach((c,m)=>{Math.abs(c-a)<Math.abs(n.x[o]-a)&&(o=m)}),o}const ee="var(--mantine-color-dimmed)",de="var(--mantine-color-blue-6)",pe="var(--mantine-color-orange-7)",en={border:"1px solid var(--mantine-color-default-border)",borderRadius:6},X=Ke($e),nn={2002:[W(Le,"VT2005"),W(Ie,"VT2005")],lvpp:[W(Ve,"LVPP-HFTZVP-2018"),W(Ge,"LVPP-HFTZVP-2018")]},B=["ethanol","water"],tn=n=>n==="2002"?X.c2002:X.lvpp,P=(n,a)=>n!=null&&Number.isFinite(n)?n.toFixed(a):"…",on=(n,a)=>n.toExponential(a);function he(n,a){return He(()=>{const o=Me(n.host);if(!o?.files.rawFiles)throw new Error(`case '${n.host}' is not in the bundled corpus`);return Re(n.host,Ye(o.files.rawFiles,"ethanol","water",a))},`${n.id}|${a}`,"choupoProps")}function z({n,title:a,children:o}){return e.jsxs(K,{p:"xs","data-example":n,style:en,children:[e.jsxs(Ee,{order:5,children:["Example ",n,". ",a]}),e.jsx(Z,{gap:6,mt:4,children:o})]})}const V=(n,a)=>e.jsx(r.Th,{children:n},a),G=(n,a)=>e.jsx(r.Td,{children:n},a),sn=(n,a)=>Math.round((a-n.sigmaMin)/n.dSigma);function an(n,a){let o=0,c=0,m=0;return a.profile.forEach((g,i)=>{m+=g,D(n,i)<-n.sigmaHB?o+=g:D(n,i)>n.sigmaHB&&(c+=g)}),{neg:o/m,pos:c/m}}function gn(){const[n,a]=N.useState("lvpp"),[o,c]=N.useState(298.15),[m,g]=N.useState(.5),i=k.find(s=>s.id===n)??k[0],b=k.find(s=>s.id!==i.id),u=tn(i.id),x=nn[i.id],h=he(i,o),f=he(b,o),T=(s,t)=>({mode:"live",case:s.host,busy:t.busy,runKey:`${s.id}|${o}`}),d=N.useMemo(()=>le(h.result?.csvFiles?.["gamma_cosmo.csv"]),[h.result]),Q=N.useMemo(()=>le(f.result?.csvFiles?.["gamma_cosmo.csv"]),[f.result]),v=d?me(d,m):null,j=d&&v!==null?d.g1[v]:null,O=d&&v!==null?d.g2[v]:null,L=d&&v!==null?d.x[v]:m,_=N.useMemo(()=>Je(u,x,o,[L,1-L]),[u,x,o,L]),$=h.err??f.err,l=$?e.jsx(Fe,{color:"red",variant:"light",title:"The run ended with an error",children:e.jsx(C,{size:"xs",ff:"monospace",style:{whiteSpace:"pre-wrap"},children:$})}):null,p=`ethanol (1) + water (2), ${i.label}, T = ${o.toFixed(2)} K, x₁ = ${L.toFixed(3)}`,S=N.useMemo(()=>Array.from({length:y},(s,t)=>D(u,t)),[u]),I=e.jsxs(Z,{gap:"xs","data-card":"cosmo-figure",children:[e.jsxs(C,{size:"xs",c:ee,children:["Activity coefficients of ethanol (1) and water (2) at ",o.toFixed(2)," K against the liquid mole fraction x₁ of ethanol (mol/mol), under the constants of the ",i.label," set; logarithmic ordinate, dimensionless. The set and temperature controls re-run the engine; the composition control selects a row of the run."]}),e.jsxs(K,{style:{display:"grid",gap:14,gridTemplateColumns:"minmax(200px, 250px) 1fr"},children:[e.jsxs(Z,{gap:10,children:[e.jsx(A,{of:"assumption",set:["constant set","temperature T","composition x₁"]}),e.jsx(J,{label:"constant set",children:e.jsx(Oe,{orientation:"vertical",fullWidth:!0,size:"xs",value:n,onChange:s=>a(s),data:k.map(s=>({value:s.id,label:s.label}))})}),e.jsx(J,{label:`temperature T = ${o.toFixed(2)} K`,children:e.jsx(ie,{min:283.15,max:363.15,step:5,value:o,onChange:c,label:null})}),e.jsx(J,{label:`composition x₁ = ${m.toFixed(3)}`,children:e.jsx(ie,{min:0,max:1,step:.025,value:m,onChange:g,label:null})}),h.busy&&e.jsxs(se,{gap:6,wrap:"nowrap",children:[e.jsx(je,{size:"xs"}),e.jsx(C,{size:"xs",c:ee,children:"computing the activity coefficients…"})]}),e.jsxs(Z,{gap:4,children:[e.jsxs(ae,{variant:"light",color:"blue",tt:"none",children:["γ₁ = ",P(j,4)]}),e.jsxs(ae,{variant:"light",color:"orange",tt:"none",children:["γ₂ = ",P(O,4)]})]})]}),e.jsxs(K,{style:{minWidth:0},children:[e.jsx(A,{of:"engine",run:T(i,h),note:"choupoProps, operation propertyScan1D with model cosmoSAC, in a scratch copy of the case: its component list and its operation are replaced, its thermodynamic package is kept"}),d?e.jsx(re,{ylog:!0,series:[{name:"γ₁, ethanol",color:de,line:d.x.map((s,t)=>[s,d.g1[t]]),points:v!==null?[[d.x[v],d.g1[v]]]:[]},{name:"γ₂, water",color:pe,line:d.x.map((s,t)=>[s,d.g2[t]]),points:v!==null?[[d.x[v],d.g2[v]]]:[]}],xLabel:"x₁, mole fraction of ethanol in the liquid (mol/mol)",yLabel:"activity coefficient γ (-)",ariaLabel:"Activity coefficients of ethanol and water against liquid composition, computed by the engine with COSMO-SAC"}):e.jsx(C,{size:"sm",c:ee,children:h.busy?"computing the activity coefficients…":"the activity coefficients have yet to arrive"})]})]}),e.jsxs(K,{children:[e.jsx(A,{of:["reference","page"],note:"the profiles are the case-local component records of the host case; the page divides each bin by the cavity area",arithmetic:"p_i(σ) = A_i(σ) / A_i, one value per bin of the grid"}),e.jsx(re,{series:[{name:"p(σ), ethanol",color:de,line:S.map((s,t)=>[s,x[0].profile[t]/x[0].area])},{name:"p(σ), water",color:pe,line:S.map((s,t)=>[s,x[1].profile[t]/x[1].area])}],xLabel:"screening charge density σ (e/Å²)",yLabel:"fraction of the surface per bin p(σ) (-)",ariaLabel:`Sigma-profiles of ethanol and water of the ${i.label} set`})]})]}),ue=e.jsxs(z,{n:1,title:"Cavity data and sigma-profiles of ethanol and water",children:[e.jsx(A,{of:["reference","page"],set:["constant set"],note:"area, volume and profile are read from the component records of the host case",arithmetic:"Σ A_i(σ) summed over the 51 bins; share = Σ over the bins beyond ±σ_HB / Σ over all bins"}),e.jsx(r.ScrollContainer,{minWidth:520,children:e.jsxs(r,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-profiles":"",children:[e.jsx(r.Thead,{children:e.jsx(r.Tr,{children:["component","A, Å²","V, Å³","Σ A(σ), Å²","share σ < −σ_HB","share σ > +σ_HB"].map(V)})}),e.jsx(r.Tbody,{children:x.map((s,t)=>{const w=an(u,s);return e.jsx(r.Tr,{children:[B[t],s.area.toFixed(3),s.volume.toFixed(3),s.profile.reduce((F,U)=>F+U,0).toFixed(3),w.neg.toFixed(4),w.pos.toFixed(4)].map(G)},B[t])})})]})}),e.jsxs(C,{size:"sm",children:["The hydrogen-bond cutoff of the ",i.label," set is σ_HB = ",u.sigmaHB," e/Å².  The screening charge σ is opposite in sign to the molecule's own surface charge, so the area beyond the cutoff on the positive side is the acceptor surface (lone pairs) and on the negative side the donor surface (polar hydrogen); the hydrogen-bond term of the exchange energy acts between the two."]})]}),M=X.c2002,R=X.lvpp,xe=[["a_eff",M.aEff,R.aEff,"Å²","effective segment area"],["α'",M.alphaP,R.alphaP,"kcal Å⁴/(mol e²)","misfit constant"],["c_HB",M.cHB,R.cHB,"kcal Å⁴/(mol e²)","hydrogen-bond constant"],["σ_HB",M.sigmaHB,R.sigmaHB,"e/Å²","hydrogen-bond cutoff"],["z",M.z,R.z,"-","coordination number"],["r₀",M.r0,R.r0,"Å³","volume normalisation"],["q₀",M.q0,R.q0,"Å²","area normalisation"],["R",M.R,R.R,"kcal/(mol K)","gas constant in the units of the fitted constants"]],_e=[[0,0],[.01,.01],[.02,.02],[.005,-.005],[.012,-.012],[.02,-.02]],ge=e.jsxs(z,{n:2,title:"Constants of the two sets and exchange energy of segment pairs",children:[e.jsx(A,{of:["reference","page"],note:"the constants are the constexpr lines of src/thermo/activityCoefficient/CosmoSac.cpp, read from the file; for the LVPP-HFTZVP-2018 set a_eff and α' are formed from the inputs r_eff, f_pol and ε₀ declared there",arithmetic:"a_eff = π r_eff²; α' = 0.3 f_pol a_eff^(3/2) / ε₀"}),e.jsx(r.ScrollContainer,{minWidth:520,children:e.jsxs(r,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-constants":"",children:[e.jsx(r.Thead,{children:e.jsx(r.Tr,{children:["symbol","2002","LVPP-HFTZVP-2018","unit","quantity"].map(V)})}),e.jsx(r.Tbody,{children:xe.map(([s,t,w,F,U])=>e.jsx(r.Tr,{children:[s,String(Number(t.toPrecision(7))),String(Number(w.toPrecision(7))),F,U].map(G)},s))})]})}),e.jsx(A,{of:["page","assumption"],set:["constant set","temperature T"],arithmetic:"misfit = (α'/2)(σ_m + σ_n)²; hydrogen bond = c_HB max(0, σ_acc − σ_HB) min(0, σ_don + σ_HB); ΔW is their sum"}),e.jsx(r.ScrollContainer,{minWidth:520,children:e.jsxs(r,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-dw":"",children:[e.jsx(r.Thead,{children:e.jsx(r.Tr,{children:["σ_m, e/Å²","σ_n, e/Å²","misfit, kcal/mol","hydrogen bond, kcal/mol","ΔW, kcal/mol",`ΔW/RT at ${o.toFixed(2)} K`].map(V)})}),e.jsx(r.Tbody,{children:_e.map(([s,t])=>{const w=fe(u,s,t),F=.5*u.alphaP*(s+t)*(s+t);return e.jsx(r.Tr,{children:[s.toFixed(3),t.toFixed(3),F.toFixed(4),(w-F).toFixed(4),w.toFixed(4),(w/(u.R*o)).toFixed(3)].map(G)},`${s}/${t}`)})})]})}),e.jsxs(C,{size:"sm",children:["Constants of the ",i.label," set.  A pair of equal densities of one sign is repelled by the misfit term; a pair of opposite densities cancels it, and beyond ±σ_HB the hydrogen-bond term lowers the energy below zero."]})]}),Pe=[-.02,-.01,0,.01,.02],Se=e.jsxs(z,{n:3,title:"Segment activity coefficients of the mixture and of the pure liquids",children:[e.jsx(A,{of:["page","assumption"],set:["constant set","temperature T","composition x₁"],arithmetic:"Γ(σ_m) = 1 / Σ_n p(σ_n) Γ(σ_n) exp(−ΔW(σ_m, σ_n)/RT), damped fixed point from Γ = 1, tolerance 1e-8, cap 500 sweeps"}),e.jsx(r.ScrollContainer,{minWidth:520,children:e.jsxs(r,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-segment":"",children:[e.jsx(r.Thead,{children:e.jsx(r.Tr,{children:["σ, e/Å²","ln Γ, mixture","ln Γ, pure ethanol","ln Γ, pure water"].map(V)})}),e.jsx(r.Tbody,{children:Pe.map(s=>{const t=sn(u,s);return e.jsx(r.Tr,{children:[D(u,t).toFixed(3),_.lnGmix[t].toFixed(4),_.lnGpure[0][t].toFixed(4),_.lnGpure[1][t].toFixed(4)].map(G)},s)})})]})}),e.jsxs(C,{size:"sm","data-example-sweeps":"",children:[p,".  Sweeps used: mixture ",_.sweepsMix,", pure ethanol ",_.sweepsPure[0],", pure water ",_.sweepsPure[1],"; the cap is ",ne,"."," ",[_.sweepsMix,..._.sweepsPure].some(s=>s>=ne)?"A count equal to the cap marks a profile on which the fixed point had not reached the tolerance; the engine uses the values at the cap.":"Every solution reached the tolerance before the cap."]})]}),be=e.jsxs(z,{n:4,title:"Residual part at the composition set",children:[e.jsx(A,{of:["page","assumption"],set:["constant set","temperature T","composition x₁"],arithmetic:"ln γᵢᴿ = (Aᵢ/a_eff) Σₖ pᵢ(σₖ) [ln Γ_S(σₖ) − ln Γᵢ(σₖ)]"}),e.jsx(r.ScrollContainer,{minWidth:520,children:e.jsxs(r,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-residual":"",children:[e.jsx(r.Thead,{children:e.jsx(r.Tr,{children:["component","A, Å²","A/a_eff","Σ p [ln Γ_S − ln Γ_i]","ln γᴿ"].map(V)})}),e.jsx(r.Tbody,{children:x.map((s,t)=>e.jsx(r.Tr,{children:[B[t],s.area.toFixed(3),(s.area/u.aEff).toFixed(3),(_.lnR[t]*u.aEff/s.area).toFixed(5),_.lnR[t].toFixed(4)].map(G)},B[t]))})]})}),e.jsxs(C,{size:"sm",children:[p,".  The mixture profile is the area-weighted average of the two profiles of Example 1."]})]}),ve=e.jsxs(z,{n:5,title:"Combinatorial part at the composition set",children:[e.jsx(A,{of:["page","assumption"],set:["constant set","composition x₁"],arithmetic:"r = V/r₀; q = A/q₀; l = (z/2)(r − q) − (r − 1); φᵢ/xᵢ = rᵢ/Σxⱼrⱼ; θᵢ/φᵢ = (qᵢ/Σxⱼqⱼ)/(rᵢ/Σxⱼrⱼ); ln γᵢᶜ = ln(φᵢ/xᵢ) + (z/2) qᵢ ln(θᵢ/φᵢ) + lᵢ − (φᵢ/xᵢ) Σxⱼlⱼ"}),e.jsx(r.ScrollContainer,{minWidth:520,children:e.jsxs(r,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-comb":"",children:[e.jsx(r.Thead,{children:e.jsx(r.Tr,{children:["component","r","q","l","φ/x","θ/φ","ln γᶜ"].map(V)})}),e.jsx(r.Tbody,{children:x.map((s,t)=>e.jsx(r.Tr,{children:[B[t],_.r[t].toFixed(4),_.q[t].toFixed(4),_.l[t].toFixed(4),_.phiOverX[t].toFixed(4),_.thetaOverPhi[t].toFixed(4),_.lnC[t].toFixed(4)].map(G)},B[t]))})]})}),e.jsxs(C,{size:"sm",children:[p,".  The lattice coordination number is z = ",u.z,"; the parameters follow from the cavity volumes and areas of Example 1, and the values are independent of temperature."]})]}),te=j!==null?Math.abs(_.gamma[0]-j):null,oe=O!==null?Math.abs(_.gamma[1]-O):null,q=d?d.x.length:0,we=e.jsxs(z,{n:6,title:"Activity coefficients by hand and by the engine",children:[e.jsx(A,{of:["engine","assumption"],run:T(i,h),set:["constant set","temperature T","composition x₁"]}),e.jsx(A,{of:"page",arithmetic:"γᵢ = exp(ln γᵢᶜ + ln γᵢᴿ), from Examples 4 and 5"}),e.jsx(r.ScrollContainer,{minWidth:520,children:e.jsxs(r,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-gamma":"",children:[e.jsx(r.Thead,{children:e.jsx(r.Tr,{children:["component","ln γᶜ","ln γᴿ","γ, page","γ, engine","difference"].map(V)})}),e.jsx(r.Tbody,{children:B.map((s,t)=>e.jsx(r.Tr,{children:[s,P(_.lnC[t],4),P(_.lnR[t],4),P(_.gamma[t],6),P(t===0?j:O,6),(t===0?te:oe)!==null?on(t===0?te:oe,1):"…"].map(G)},s))})]})}),d&&q>1?e.jsxs(C,{size:"sm","data-example-infinite":"",children:["At ",o.toFixed(2)," K the first and the last row of the engine's scan give γ₁∞ = ",P(d.g1[0],3)," (ethanol in water, x₁ = ",P(d.x[0],1),") and γ₂∞ = ",P(d.g2[q-1],3)," (water in ethanol, x₁ = ",P(d.x[q-1],1),"). Their logarithms are ",P(Math.log(d.g1[0]),3)," and ",P(Math.log(d.g2[q-1]),3),".  In the pure liquids the engine's rows give γ₂ = ",P(d.g2[0],6)," at x₁ = 0 and γ₁ = ",P(d.g1[q-1],6)," at x₁ = 1."]}):e.jsx(C,{size:"sm",c:"dimmed",children:"The infinite-dilution values are read once the engine's scan is in hand."})]}),Te=[[i,d,h],[b,Q,f]],Ce=e.jsxs(z,{n:7,title:"Ethanol and water under the two constant sets",children:[e.jsx(A,{of:["engine","assumption"],run:T(i,h),set:["temperature T","composition x₁"],note:"two engine runs at the same temperature, one per constant set, each in a scratch copy of its own host case"}),e.jsx(r.ScrollContainer,{minWidth:520,children:e.jsxs(r,{withTableBorder:!0,withColumnBorders:!0,fz:"xs","data-example-sets":"",children:[e.jsx(r.Thead,{children:e.jsx(r.Tr,{children:["constant set","profiles",`γ₁ at x₁ = ${m.toFixed(3)}`,`γ₂ at x₁ = ${m.toFixed(3)}`,"γ₁∞","γ₂∞"].map(V)})}),e.jsx(r.Tbody,{children:[...Te].sort((s,t)=>(s[0].id==="2002"?-1:1)-(t[0].id==="2002"?-1:1)).map(([s,t])=>{const w=t?me(t,m):null;return e.jsx(r.Tr,{children:[s.label,s.id==="2002"?"synthetic surrogates":"LVPP, open",t&&w!==null?P(t.g1[w],4):"…",t&&w!==null?P(t.g2[w],4):"…",t?P(t.g1[0],3):"…",t?P(t.g2[t.x.length-1],3):"…"].map(G)},s.id)})})]})}),e.jsx(C,{size:"sm",children:"The profiles of the 2002 row are the synthetic profiles of the case props/molecular/cosmoSAC01_water_ethanol; its numbers show the behaviour of the model and are no prediction.  The LVPP row uses the open profiles of the case props/molecular/cosmoSAC03_ethanol_water_predictive."})]}),E=s=>({kind:"bench",node:s}),H=(s,t,...w)=>({id:s,title:Y.find(F=>F.n===t).title,pieces:[{kind:"step",n:t},...w]}),Ae=[{id:"activity-coefficient",title:Y[0].title,pieces:[E(I),{kind:"step",n:1}]},H("sigma-profile",2,E(ue)),H("exchange-energy",3,E(ge)),H("segment-activity",4,E(Se)),H("residual",5,E(be)),H("combinatorial",6,E(ve)),H("infinite-dilution",7,E(we)),H("constant-sets",8,E(Ce))],ye={form:"handbook",title:"COSMO-SAC",question:De,openingNumber:e.jsxs(se,{gap:8,wrap:"wrap",align:"center","data-opening-number":"",children:[e.jsxs(C,{size:"sm",children:[p,": γ₁ = ",P(j,3),", γ₂ = ",P(O,3),"."]}),e.jsx(A,{of:["engine","assumption"],run:T(i,h),set:["constant set","temperature T","composition x₁"]})]}),steps:Y,quiz:ze,limits:Be,blocks:Ae};return e.jsx(Ne,{tool:"cosmo-sac-theory",doc:ye,alerts:l})}export{B as COSMO_COMPONENTS,X as COSMO_CONSTANT_SETS,Be as COSMO_LIMITS,De as COSMO_OPENING,ze as COSMO_QUIZ,nn as COSMO_SETS,Y as COSMO_STEPS,gn as CosmoSacTheoryTool,gn as default};
