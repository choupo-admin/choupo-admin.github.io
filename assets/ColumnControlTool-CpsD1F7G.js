import{hX as It,g$ as Ot,hr as j,iu as Ue,gm as e,b7 as ge,f as k,bg as d,O as ve,ag as je,b as Ie,bl as le,d as M,b6 as Dt,bc as xe,bk as St}from"./index-HDk-9BpP.js";import{b as Rt,L as _t}from"./lessonDocument-BJ32hiMj.js";import{c as Ke}from"./methodRun-BA9gXbPn.js";import{b as Ye,P as Qe}from"./knobPanel-Cwz3DC3e.js";import{C as $t,b as Ft,c as Je,a as Pt}from"./columnControlLesson-DLxdLkAc.js";import{a as W}from"./origin-CsuufSVS.js";import"./chapters-DfeJuXqH.js";import"./engineCaveats-CwE9TQGy.js";import"./Slider-fm_TnP_d.js";const Wt=`/*--------------------------------*- Choupo -*-----------------------*\\
  WHY THE INTERACTION ARGUMENT AGAINST LV DOES NOT SETTLE IT.

  The standard case against the LV configuration is that at high purity its
  relative gain is enormous, so the two composition loops fight.  This record
  carries the counter that the interaction is a property of the problem as POSED
  -- pose it with a fast temperature loop already closed and the number collapses.

  It is deliberately NOT filed as a resolution of the disagreement.  It is one
  authority's argument, quoted as his, beside the other; the tool shows both and
  the reader decides which set of conditions is theirs.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       fastLoopReducesRga;

claim      "Closing a fast temperature loop collapses the steady-state relative gain of the composition problem that remains -- from about 35 to below 2 in the cited example -- and also reduces the overshoot from the inputs to the outputs.";

stances
(
    { structure LV; stance favours; }
);
topics     ( interaction );

validity   "A two-product column whose temperature loop is fast relative to the composition layer above it; the numbers quoted are the cited article's own example, not a general result.";

notCovered "It is one example's arithmetic, not a bound: it does not say by how much the relative gain falls on any other column, and it does not claim the residual interaction is negligible.  It says nothing about a column run with no inner temperature loop, which is the case the conflicting records were written about.";

conflictsWith ( ratioBestForTwoPoint );

authority  primaryLiterature;
source
{
    author       "S. Skogestad";
    year         2007;
    title        "The dos and don'ts of distillation column control";
    publication  "Chemical Engineering Research and Design, volume 85 (A1), pages 13-23 (2007)";
    locus        "the article's discussion of the temperature loop; a page inside 13-23 is NOT claimed";
    verification searchIndexQuotation;
    verificationNote "Bibliographic record corroborated against publisher listings.  The claim, including the 35-to-below-2 figures, was returned in the paper's own words by a literature search over the author's own copy; the document was NOT opened.";
}
`,zt=`/*--------------------------------*- Choupo -*-----------------------*\\
  FIVE CRITERIA WERE COMPARED, AND THE ONE THE COMPARISON PREFERS IS THE ONE
  CHOUPO DOES NOT COMPUTE.

  This record exists so that the two criteria the EduTools tool DOES compute
  cannot be read as "the" answer.  It carries the comparison and its stated
  conclusion, including the half that is inconvenient here: the paper favours
  the singular-value-decomposition criterion, which needs a steady-state gain
  matrix the engine does not publish (see NOT-SHIPPED.md 2 and 4).

  WHAT THIS RECORD DELIBERATELY DOES NOT SAY.  It does not claim, in the
  paper's name, that the criteria select DIFFERENT trays.  That sentence is a
  plausible reading of why a comparison was needed, and a plausible reading is
  not a citation.  What Choupo can say about disagreement it says as its OWN
  observation, computed on the reader's own column and shown beside the two
  answers -- an observation carries the run that produced it, and needs no
  author.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       fiveCriteriaCompared;

claim      "Five criteria are in print for choosing a temperature-control tray -- slope, sensitivity, singular value decomposition, invariant temperature and minimum product variability -- and the comparison that evaluated their effectiveness concluded that singular value decomposition is a simple and effective method.";

topics     ( traySelection );

validity   "Established over systems ranging from ideal binary to azeotropic multicomponent in the cited comparison.";

notCovered "It does not make the other four criteria wrong, and it gives no rule for reconciling them when they disagree on a particular column.  Choupo computes two of the five and does not compute this one's recommendation, so nothing on this screen is that comparison's preferred answer.";

authority  primaryLiterature;
source
{
    author       "W. L. Luyben";
    year         2006;
    title        "Evaluation of criteria for selecting temperature control trays in distillation columns";
    publication  "Journal of Process Control, volume 16, pages 115-134 (2006)";
    locus        "the article's stated purpose and conclusion -- a quantitative comparison of the effectiveness of the five alternative criteria over systems from ideal binary to azeotropic multicomponent";
    verification searchIndexQuotation;
    verificationNote "Bibliographic record corroborated against publisher listings.  The five criteria and the conclusion favouring singular value decomposition were returned by a literature search over the paper's own abstract; the paper was NOT opened, so the conclusion is attributed to the abstract rather than to a numbered page.";
}
`,Mt=`/*--------------------------------*- Choupo -*-----------------------*\\
  INVENTORY BEFORE QUALITY -- Choupo's own guidance, quoted.

  AUTHORITY: the Design Guide, which carries an author on its title page.  A
  guide is SIGNED; a record is CITED.  This record therefore QUOTES the guide
  and POINTS at the section; it does not paraphrase the guide's paragraph into a
  second home for it, and it does not dress authored engineering judgement up as
  a literature result.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       inventoryBeforeQuality;

claim      "Control every inventory -- level, pressure -- before any quality: an unbounded inventory shuts the plant down.";

topics     ( inventory );

validity   "Any continuous plant; stated as the first move of a control-structure design, before any pairing question is opened.";

notCovered "It gives no order among the inventories themselves, and no rule for which stream holds which level -- that is the separate record beside it.";

authority  choupoDesignGuide;
source
{
    author       "see the guide's own title page -- docs/preamble.tex decides the authorship line, and this record does not copy its answer";
    year         2026;
    title        "Choupo Design Guide";
    publication  "docs/designGuide.tex, section 'Process control & instrumentation heuristics'";
    locus        "the paragraph headed 'Inventory first.'";
    verification checkedCopy;
    verificationNote "Read in the repository's own source of the guide.  This is Choupo's signed engineering judgement, not a cited literature result, and the tool renders it as such.";
}
`,Ht=`/*--------------------------------*- Choupo -*-----------------------*\\
  HOLD A LEVEL WITH THE LARGER STREAM LEAVING IT -- Choupo's own guidance,
  quoted, and the reason it is not a cited record.

  This is the rule that decides LV against DV: at a high reflux ratio the big
  stream leaving the reflux drum is the REFLUX, so the drum level goes on reflux
  and the distillate is freed for composition, which is the DV configuration.

  The literature states the same rule with a NUMERIC THRESHOLD on the reflux
  ratio, and the thresholds disagree across sources.  None could be pinned to a
  page in a copy that was opened, so no threshold is shipped -- see
  NOT-SHIPPED.md 1.  What is shipped is the general form, which is Choupo's own
  and needs no threshold to be true: whichever stream is larger is larger.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       levelOnLargerLeavingStream;

claim      "Each level must be held by an OUTFLOW, and by the LARGER stream leaving that drum -- so a high reflux ratio puts the reflux-drum level on the reflux and frees the distillate for composition.";

stances
(
    { structure DV; stance favours; }
    { structure LV; stance conditional; }
);
topics     ( inventory );

validity   "A two-product column at a known reflux ratio; the guide states it as the rule that decides between the LV and DV arrangements.";

notCovered "It gives no threshold: at what reflux ratio the reflux becomes 'the larger stream' in the sense that matters for level control is a question the general form does not answer, and Choupo ships no number for it.  It also says nothing about the reboiler end, where the same argument runs on the boilup against the bottoms.";

authority  choupoDesignGuide;
source
{
    author       "see the guide's own title page -- docs/preamble.tex decides the authorship line, and this record does not copy its answer";
    year         2026;
    title        "Choupo Design Guide";
    publication  "docs/designGuide.tex, section 'Process control & instrumentation heuristics'";
    locus        "the paragraph beginning 'Distillation is the hard one'";
    verification checkedCopy;
    verificationNote "Read in the repository's own source of the guide.  Choupo's signed engineering judgement, not a cited literature result.";
}
`,Vt=`/*--------------------------------*- Choupo -*-----------------------*\\
  THE STANDARD RECOMMENDATION: LV levels plus a fast inner temperature loop.

  The single most quoted recommendation in the modern distillation-control
  literature, and the one a student should meet first -- not because it is
  always right, but because it is the default the alternatives are argued
  against.  It conflicts, on its face, with the ratio scheme the same author
  group recommended for two-point composition control seventeen years earlier;
  the conditions differ, and Choupo shows BOTH rather than choosing.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       lvWithFastTemperatureLoop;

claim      "For most columns, use the standard LV configuration for the levels -- condensation on pressure, distillate on condenser level, bottoms on reboiler level -- combined with a fast temperature loop.";

stances
(
    { structure LV;            stance favours; }
    { structure singleEndedLV; stance favours; }
);
topics     ( sensorPlacement );

validity   "Stated as the general recommendation for a two-product column, within a plantwide-control framework, with a temperature loop closed inside whatever composition or optimisation layer sits above it.";

notCovered "It is a recommendation for MOST columns and names no test for the ones it is wrong for.  It does not say which tray the temperature loop should measure, and it does not claim LV is best for two-point composition control with no inner loop -- which is the case the conflicting record covers.";

conflictsWith ( ratioBestForTwoPoint );

authority  primaryLiterature;
source
{
    author       "S. Skogestad";
    year         2007;
    title        "The dos and don'ts of distillation column control";
    publication  "Chemical Engineering Research and Design, volume 85 (A1), pages 13-23 (2007)";
    locus        "the abstract, on the article's first page, p. 13";
    verification searchIndexQuotation;
    verificationNote "Bibliographic record corroborated against publisher listings.  The recommendation and the LV definition it rests on were returned, in the paper's own words, by a literature search over the author's own copy; the document itself was NOT opened.  The page is claimed only because an abstract sits on an article's opening page, which here is 13 -- it is an inference from the page range, not a page that was read.";
}
`,qt=`/*--------------------------------*- Choupo -*-----------------------*\\
  THE RATIO SCHEME (L/D)(V/B) FOR TWO-POINT COMPOSITION CONTROL.

  The recommendation that does not match the later one from the same author
  group -- and the pair is the most useful thing in this record set, because the
  conditions are printed beside each and they are not the same conditions.  1990
  asks "which configuration for TWO-POINT composition control, judged on
  frequency-dependent relative gain"; 2007 asks "what should most columns do",
  and answers with an inner temperature loop that changes the question.

  Choupo displays both and resolves neither.  A weighting nobody published,
  presented as a verdict, is the worst possible artefact for a reader who cannot
  yet judge it.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       ratioBestForTwoPoint;

claim      "Judged on frequency-dependent relative-gain analysis with optimal PI designs over four configurations, the (L/D)(V/B) double ratio scheme is the best choice for two-point composition control.";

stances
(
    { structure ratioLDVB; stance favours; }
    { structure LV;        stance warnsAgainst; }
);
topics     ( interaction );

validity   "Two-point (dual) composition control of a two-product column, the four configurations compared in the cited study, with the loops tuned as optimal PI.";

notCovered "It is a comparison among four candidates on the studied columns, not a proof of optimality over all structures or all columns.  It does not cover single-ended control, and it does not cover a column with a fast inner temperature loop already closed -- which is the case its conflicting record was written about.";

conflictsWith ( lvWithFastTemperatureLoop );

authority  primaryLiterature;
source
{
    author       "S. Skogestad, P. Lundstrom and E. W. Jacobsen";
    year         1990;
    title        "Selecting the best distillation control configuration";
    publication  "AIChE Journal, volume 36, issue 5, pages 753-764 (1990)";
    locus        "the article's stated main finding; a page inside 753-764 is NOT claimed";
    verification searchIndexQuotation;
    verificationNote "Bibliographic record corroborated against the publisher's listing.  The finding was returned by a literature search over the paper's own abstract; the document was NOT opened.";
}
`,Bt=`/*--------------------------------*- Choupo -*-----------------------*\\
  THE SENSITIVITY CRITERION for locating a temperature-control tray.

  The criterion a control engineer reaches for rather than a designer: not
  "where does the profile change fastest" but "where does the profile RESPOND
  most to the handle I am going to turn".  It costs a second solve, which is
  exactly why it belongs in a simulator and not on a ruler.

  It carries a question the slope criterion does not have: WHICH manipulated
  variable.  The answer moves with it, and Choupo's tool shows it moving.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       sensitivityCriterion;

claim      "Locate the temperature-control tray where the temperature changes most for a small change in the manipulated variable the loop will use.";

topics     ( traySelection );

validity   "One manipulated variable perturbed at a time, by a step small enough that the response is still linear, with every other column specification held.";

notCovered "It does not say WHICH manipulated variable, and the tray it selects depends on that choice -- so an answer quoted without naming the handle is incomplete.  It also says nothing about the size of the perturbation, about interaction with a second loop, or about what happens where the gain changes sign.";

authority  primaryLiterature;
source
{
    author       "W. L. Luyben";
    year         2006;
    title        "Evaluation of criteria for selecting temperature control trays in distillation columns";
    publication  "Journal of Process Control, volume 16, pages 115-134 (2006)";
    locus        "the article, which sets out the sensitivity criterion as one of the five it compares";
    verification searchIndexQuotation;
    verificationNote "Bibliographic record corroborated against publisher listings; the list of five criteria (slope, sensitivity, singular value decomposition, invariant temperature, minimum product variability) was returned by a literature search over the paper's own text.  The paper was NOT opened; no page inside 115-134 is claimed for this sentence.";
}
`,Gt=`/*--------------------------------*- Choupo -*-----------------------*\\
  THE PLACEMENT RULE: pair the sensor with a flow at ITS OWN END.

  This is the rule that makes the cross-section worth drawing.  A tray
  temperature in the stripping section belongs to the boilup, one in the
  rectifying section belongs to the reflux -- and when the tray a numerical
  criterion selects sits at the far end from the handle the reader chose, the
  drawing shows a signal line running the length of the column, which is the
  defect made visible.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       sensorAndFlowSameEnd;

claim      "Use a flow at the SAME END of the column as the temperature sensor, and avoid a temperature loop whose manipulated flow can saturate -- control is then lost and setpoints from the layer above cannot be followed.";

stances
(
    { structure LV;            stance favours; }
    { structure singleEndedLV; stance favours; }
);
topics     ( sensorPlacement traySelection );

validity   "A single-loop temperature controller inside a two-product column, under the plantwide framework of the cited article.";

notCovered "It does not say WHICH tray at that end, so it constrains the answer without producing one -- it is a filter over the numerical criteria, not a substitute for them.  It says nothing about a column controlled from both ends at once, and nothing about how close to the end 'the same end' means.";

authority  primaryLiterature;
source
{
    author       "S. Skogestad";
    year         2007;
    title        "The dos and don'ts of distillation column control";
    publication  "Chemical Engineering Research and Design, volume 85 (A1), pages 13-23 (2007)";
    locus        "the article's guidelines on the temperature loop; a page inside 13-23 is NOT claimed";
    verification searchIndexQuotation;
    verificationNote "Bibliographic record corroborated against publisher listings.  Both halves of the claim -- 'an input (flow) in the same end as the temperature sensor should be used' and the warning about input saturation -- were returned in the paper's own words by a literature search over the author's own copy.  The document was NOT opened and the sentences could not be located on a numbered page.";
}
`,Ut=`/*--------------------------------*- Choupo -*-----------------------*\\
  SINGLE-ENDED CONTROL IS THE ROBUST DEFAULT -- Choupo's own guidance, quoted.

  It is also the record that names, in the guide's own words, WHY this whole
  tool exists: "which is exactly why students find column control hard".
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       singleEndedDefault;

claim      "Single-end control -- hold one composition and let the other float -- is the robust default; dual-composition control saves energy but the two loops interact strongly and usually need decoupling.";

stances
(
    { structure singleEndedLV; stance favours; }
    { structure LV;            stance conditional; }
    { structure ratioLDVB;     stance conditional; }
);
topics     ( interaction );

validity   "A two-product column whose second product has a specification loose enough to float, or whose energy penalty for over-purifying one end is acceptable.";

notCovered "It does not say WHICH end to hold, and it does not quantify the energy the floating end costs.  It says nothing about a column whose two products are both on tight specification, where the default it recommends is not available.";

authority  choupoDesignGuide;
source
{
    author       "see the guide's own title page -- docs/preamble.tex decides the authorship line, and this record does not copy its answer";
    year         2026;
    title        "Choupo Design Guide";
    publication  "docs/designGuide.tex, section 'Process control & instrumentation heuristics'";
    locus        "the paragraph beginning 'Distillation is the hard one'";
    verification checkedCopy;
    verificationNote "Read in the repository's own source of the guide.  Choupo's signed engineering judgement, not a cited literature result.";
}
`,Kt=`/*--------------------------------*- Choupo -*-----------------------*\\
  THE SLOPE CRITERION for locating a temperature-control tray.

  The oldest and cheapest of the published criteria: read the converged
  temperature profile and take the tray where it is steepest.  It is the one a
  student can apply with a ruler, and it is the one Choupo computes first,
  because the profile is already on the screen.

  Choupo's EduTools column-control tool applies it in the source's own form --
  the difference between ADJACENT trays, T(n+1) - T(n) -- and never as a
  smoothed or central difference, because a smoothing convention is a second
  definition of somebody else's criterion.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       slopeCriterion;

claim      "Locate the temperature-control tray where the steady-state temperature difference between adjacent trays is largest.";

topics     ( traySelection );

validity   "A converged steady-state profile at a fixed column pressure.  The criterion is a screening rule read off one operating point.";

notCovered "It says nothing about whether that tray's temperature actually MOVES when the manipulated variable moves -- a tray can sit on the steepest part of the profile and still have a small gain, or a gain that changes sign.  It also says nothing about which manipulated variable the loop will use, about pressure variation along the column, or about the temperature-composition ambiguity that appears once more than two components are present.";

authority  primaryLiterature;
source
{
    author       "W. L. Luyben";
    year         2006;
    title        "Evaluation of criteria for selecting temperature control trays in distillation columns";
    publication  "Journal of Process Control, volume 16, pages 115-134 (2006)";
    locus        "the article, whose subject is the comparison of five such criteria; the slope criterion is stated there as selecting trays with large steady-state temperature change based on T(n+1) - T(n)";
    verification searchIndexQuotation;
    verificationNote "Bibliographic record (journal, volume, page range, year) corroborated against publisher listings.  The criterion's wording above was returned by a literature search over the paper's own text; the paper was NOT opened, so no single page inside the 115-134 range is claimed for the sentence.";
}
`,Yt=`/*--------------------------------*- Choupo -*-----------------------*\\
  THE DB CONFIGURATION HAS AN INFINITE STEADY-STATE RELATIVE GAIN -- AND CAN BE
  CONTROLLED ANYWAY.

  The sharpest single fact in this whole subject, and the one that teaches the
  lesson the ruling is after: a criterion can return a definite, dramatic,
  wrong-looking number and still not settle the question, because it asked at
  the wrong frequency.  A student who has met this once will never again read a
  relative gain as a verdict.

  Choupo does NOT compute a relative gain for the reader's column (NOT-SHIPPED.md
  4).  This claim is carried as literature and marked as such.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       steadyStateRgaMisleads;

claim      "Selecting a configuration on the steady-state relative gain can mislead: the DB configuration has an infinite steady-state relative gain and can still be controlled well, because its high-frequency relative gain is close to one -- so the judgement belongs to the initial response, not to the steady state.";

//  \`conditional\`, not \`favours\` (C259 audit F9): the claim is that the
//  steady-state relative gain is not a reason to REJECT DB, and its own
//  notCovered says it does not call DB a good choice; a \`favours\` badge
//  on the DB card said the opposite.
stances
(
    { structure DB; stance conditional; }
);
topics     ( interaction );

validity   "Two-point composition control, judged by frequency-dependent relative-gain analysis with optimal PI controllers, on the columns of the cited study.";

notCovered "It does not say the DB configuration is a good choice, only that the steady-state number is not the reason to reject it.  It does not tell a designer which frequency to look at on their own column, and Choupo computes no relative gain at all, at any frequency.";

authority  primaryLiterature;
source
{
    author       "S. Skogestad, P. Lundstrom and E. W. Jacobsen";
    year         1990;
    title        "Selecting the best distillation control configuration";
    publication  "AIChE Journal, volume 36, issue 5, pages 753-764 (1990)";
    locus        "the article's argument about the steady-state relative gain and its conclusion that controller decisions should be based on the initial response; a page inside 753-764 is NOT claimed";
    verification searchIndexQuotation;
    verificationNote "Bibliographic record (journal, volume, issue, page range, year) corroborated against the publisher's listing.  The claim was returned by a literature search over the paper's own abstract; the document was NOT opened.";
}
`,Qt=`/*--------------------------------*- Choupo -*-----------------------*\\
  A TRAY TEMPERATURE STANDS IN FOR A COMPOSITION -- Choupo's own guidance,
  quoted, and the premise the whole tray-selection question rests on.

  Every "composition loop" drawn in the cross-section actually measures a
  temperature.  If that substitution were not made, the question "which tray?"
  would not exist -- so this record is the one that has to be read before the
  computed diagnostic means anything.
\\*---------------------------------------------------------------------------*/

recordType controlHeuristic;
domain     distillationControl;
name       trayTemperatureStandsForComposition;

claim      "Infer a column composition from a SENSITIVE TRAY TEMPERATURE rather than from a composition analyser: the analyser is slow and expensive, and the tray temperature tracks the composition.";

topics     ( sensorPlacement traySelection );

validity   "A column whose temperature profile is sensitive to the composition being controlled -- which is what makes 'sensitive tray' part of the rule rather than decoration.";

notCovered "The substitution is exact only for a binary at fixed pressure.  With more than two components a tray temperature no longer fixes the composition, and the guide's own statement does not cover what to do then; nor does it cover a column whose pressure moves, where the temperature shifts with no composition change at all.";

authority  choupoDesignGuide;
source
{
    author       "see the guide's own title page -- docs/preamble.tex decides the authorship line, and this record does not copy its answer";
    year         2026;
    title        "Choupo Design Guide";
    publication  "docs/designGuide.tex, section 'Process control & instrumentation heuristics'";
    locus        "the pairing table's last row, and the paragraph beginning 'Distillation is the hard one'";
    verification checkedCopy;
    verificationNote "Read in the repository's own source of the guide.  Choupo's signed engineering judgement; the same substitution is recommended in the cited literature (see columnControl-lvWithFastTemperatureLoop.dat), which is a corroboration and not this record's authority.";
}
`,Jt=`/*--------------------------------*- Choupo -*-----------------------*\\
  Two-product distillation column: the CANDIDATE CONTROL STRUCTURES.

  This file is a VOCABULARY, not a heuristic.  It says what each named
  structure IS -- which measurement drives which valve -- so that the EduTools
  cross-section can be drawn from a record instead of from a table typed into a
  component.  Nothing here recommends anything; the recommendations are the
  \`columnControl-*.dat\` claims beside it, each with its own citation.

  THE NAMING CONVENTION.  A two-product column has five valves (condenser duty,
  distillate D, reflux L, boilup V, bottoms B) and five things to hold
  (pressure, condenser level, reboiler level, and two compositions).  Pressure
  takes one valve and each level takes another, which leaves TWO -- and the
  structure is NAMED AFTER THOSE TWO.  "LV" therefore means: the levels are on D
  and B, so reflux and boilup are what remains for composition.

  THE ONE CITED DEFINITION.  Skogestad (2007), p. 13, defines the standard LV
  configuration in exactly those terms: condensation flow controls pressure,
  distillate flow controls condenser level, bottoms flow controls reboiler
  level, so that reflux L and boilup V remain free for composition control.
  The other four entries follow from the SAME convention applied to the other
  choices of the two free valves -- they are the convention worked through, not
  four further claims, and no source is quoted for them because none is needed
  to say what a name means.

  WHAT THE COMPOSITION LOOPS MEASURE.  Every composition loop here measures a
  TRAY TEMPERATURE rather than a composition: an analyser is slow and expensive,
  and the substitution is Choupo's own guidance (designGuide, "Process control
  & instrumentation heuristics") and Skogestad's recommendation
  (columnControl-lvWithFastTemperatureLoop.dat).  WHICH tray is not declared
  here -- it is the diagnostic the tool computes on the reader's own column.
\\*---------------------------------------------------------------------------*/

recordType controlStructureCatalogue;
domain     distillationControl;
apparatus  twoProductColumn;

//  The measurement points and the valves the cross-section can draw.  A loop
//  below may only name one of each; an unknown name is refused by the reader,
//  because a signal line drawn to nowhere is worse than a missing one.
measurementPoints ( overhead refluxDrum sump rectifyingTray strippingTray refluxLine feedLine );
valves            ( condenserDuty distillate reflux boilup bottoms feed );

structures
(
    {
        name        LV;
        label       "LV -- reflux and boilup";
        summary     "The conventional structure: each level is held by the product stream leaving it, so reflux and boilup are what remain for composition.";
        freeForComposition ( reflux boilup );
        loops
        (
            { controlled pressure;          measuredAt overhead;      manipulates condenserDuty; kind inventory; }
            { controlled condenserLevel;    measuredAt refluxDrum;    manipulates distillate;    kind inventory; }
            { controlled reboilerLevel;     measuredAt sump;          manipulates bottoms;       kind inventory; }
            { controlled topComposition;    measuredAt rectifyingTray; manipulates reflux;       kind quality; }
            { controlled bottomComposition; measuredAt strippingTray;  manipulates boilup;       kind quality; }
        );
    }

    {
        name        LB;
        label       "LB -- reflux and bottoms";
        summary     "The reboiler level is held by boilup instead of by the bottoms product, which frees B for the bottom composition.";
        freeForComposition ( reflux bottoms );
        loops
        (
            { controlled pressure;          measuredAt overhead;      manipulates condenserDuty; kind inventory; }
            { controlled condenserLevel;    measuredAt refluxDrum;    manipulates distillate;    kind inventory; }
            { controlled reboilerLevel;     measuredAt sump;          manipulates boilup;        kind inventory; }
            { controlled topComposition;    measuredAt rectifyingTray; manipulates reflux;       kind quality; }
            { controlled bottomComposition; measuredAt strippingTray;  manipulates bottoms;      kind quality; }
        );
    }

    {
        name        DV;
        label       "DV -- distillate and boilup";
        summary     "The condenser level is held by reflux instead of by the distillate product, which frees D for the top composition -- the arrangement a high reflux ratio invites, because reflux is then the big stream leaving the drum.";
        freeForComposition ( distillate boilup );
        loops
        (
            { controlled pressure;          measuredAt overhead;      manipulates condenserDuty; kind inventory; }
            { controlled condenserLevel;    measuredAt refluxDrum;    manipulates reflux;        kind inventory; }
            { controlled reboilerLevel;     measuredAt sump;          manipulates bottoms;       kind inventory; }
            { controlled topComposition;    measuredAt rectifyingTray; manipulates distillate;   kind quality; }
            { controlled bottomComposition; measuredAt strippingTray;  manipulates boilup;       kind quality; }
        );
    }

    {
        name        DB;
        label       "DB -- distillate and bottoms";
        summary     "Both levels are held by the internal flows, leaving both PRODUCTS for composition -- the structure a steady-state material balance argues cannot work, and which the frequency-domain argument says can.";
        freeForComposition ( distillate bottoms );
        loops
        (
            { controlled pressure;          measuredAt overhead;      manipulates condenserDuty; kind inventory; }
            { controlled condenserLevel;    measuredAt refluxDrum;    manipulates reflux;        kind inventory; }
            { controlled reboilerLevel;     measuredAt sump;          manipulates boilup;        kind inventory; }
            { controlled topComposition;    measuredAt rectifyingTray; manipulates distillate;   kind quality; }
            { controlled bottomComposition; measuredAt strippingTray;  manipulates bottoms;      kind quality; }
        );
    }

    {
        name        ratioLDVB;
        label       "(L/D)(V/B) -- the double ratio scheme";
        summary     "The levels are held as in LV, but each composition loop sets a RATIO -- reflux to distillate, boilup to bottoms -- so a change in throughput moves both members of the pair together.";
        freeForComposition ( reflux boilup );
        loops
        (
            { controlled pressure;          measuredAt overhead;      manipulates condenserDuty; kind inventory; }
            { controlled condenserLevel;    measuredAt refluxDrum;    manipulates distillate;    kind inventory; }
            { controlled reboilerLevel;     measuredAt sump;          manipulates bottoms;       kind inventory; }
            { controlled topComposition;    measuredAt rectifyingTray; manipulates reflux;       kind quality;  ratioWith distillate; }
            { controlled bottomComposition; measuredAt strippingTray;  manipulates boilup;       kind quality;  ratioWith bottoms; }
        );
    }

    {
        name        singleEndedLV;
        label       "Single-ended LV -- one composition loop";
        summary     "LV with only ONE quality loop closed: the other end is left on a fixed flow and its composition floats, which costs energy and removes the interaction between the two quality loops entirely.";
        freeForComposition ( boilup );
        loops
        (
            { controlled pressure;          measuredAt overhead;      manipulates condenserDuty; kind inventory; }
            { controlled condenserLevel;    measuredAt refluxDrum;    manipulates distillate;    kind inventory; }
            { controlled reboilerLevel;     measuredAt sump;          manipulates bottoms;       kind inventory; }
            { controlled refluxFlow;        measuredAt refluxLine;    manipulates reflux;        kind fixedFlow; }
            { controlled bottomComposition; measuredAt strippingTray; manipulates boilup;        kind quality; }
        );
    }
);
`,Xt=Object.assign({"../../../../data/standards/heuristics/columnControl-fastLoopReducesRga.dat":Wt,"../../../../data/standards/heuristics/columnControl-fiveCriteriaCompared.dat":zt,"../../../../data/standards/heuristics/columnControl-inventoryBeforeQuality.dat":Mt,"../../../../data/standards/heuristics/columnControl-levelOnLargerLeavingStream.dat":Ht,"../../../../data/standards/heuristics/columnControl-lvWithFastTemperatureLoop.dat":Vt,"../../../../data/standards/heuristics/columnControl-ratioBestForTwoPoint.dat":qt,"../../../../data/standards/heuristics/columnControl-sensitivityCriterion.dat":Bt,"../../../../data/standards/heuristics/columnControl-sensorAndFlowSameEnd.dat":Gt,"../../../../data/standards/heuristics/columnControl-singleEndedDefault.dat":Ut,"../../../../data/standards/heuristics/columnControl-slopeCriterion.dat":Kt,"../../../../data/standards/heuristics/columnControl-steadyStateRgaMisleads.dat":Yt,"../../../../data/standards/heuristics/columnControl-trayTemperatureStandsForComposition.dat":Qt,"../../../../data/standards/heuristics/columnControlStructures.dat":Jt}),Zt=t=>t.split("/").pop().replace(/\.dat$/,""),w=t=>typeof t=="string"?t:"",ce=t=>Array.isArray(t)?t.filter(n=>typeof n=="string"):[],Re=t=>Array.isArray(t)?t.filter(n=>typeof n=="object"&&n!==null&&!Array.isArray(n)):[],Xe=["checkedCopy","searchIndexQuotation","generalKnowledge"],Ze=["favours","warnsAgainst","conditional","neutral"],en=["inventory","quality","fixedFlow"];function tn(t,n){const o=w(n.name)||t,s=w(n.claim);if(!s)return`${t}: no \`claim\` — a heuristic that cannot be stated in one sentence is a chapter, not a rule.`;const c=w(n.authority);if(c!=="primaryLiterature"&&c!=="choupoDesignGuide")return`${t}: \`authority\` is '${c||"absent"}' — it must be primaryLiterature (cited) or choupoDesignGuide (Choupo's own signed statement).`;const i=c,r=typeof n.source=="object"&&n.source!==null&&!Array.isArray(n.source)?n.source:null;if(!r)return`${t}: no \`source {}\` block.`;const g=w(r.author),p=w(r.publication);if(i==="primaryLiterature"&&(!g||!p))return`${t}: \`authority primaryLiterature\` with no ${g?"publication":"author"} — an uncited heuristic is refused entry.`;const m=w(r.verification);if(!Xe.includes(m))return`${t}: \`source.verification\` is '${m||"absent"}' — it must be one of ${Xe.join(" / ")}, because how well a citation is known is not something a reader should have to guess.`;const y=[];for(const f of Re(n.stances)){const v=w(f.structure),h=w(f.stance);if(!v||!Ze.includes(h))return`${t}: a \`stances\` entry names structure '${v||"?"}' with stance '${h||"?"}' — both are required and the stance must be one of `+Ze.join(" / ")+".";y.push({structure:v,stance:h})}const x=ce(n.topics);return y.length===0&&x.length===0?`${t}: neither \`stances\` nor \`topics\` — a claim that speaks to no structure and no question renders nowhere.`:{file:t,name:o,claim:s,validity:w(n.validity),notCovered:w(n.notCovered),authority:i,source:{author:g,publication:p,year:typeof r.year=="number"?r.year:null,title:w(r.title),locus:w(r.locus),verification:m,verificationNote:w(r.verificationNote)},stances:y,topics:x,conflictsWith:ce(n.conflictsWith)}}function nn(t,n){const o=ce(n.measurementPoints),s=ce(n.valves);if(o.length===0||s.length===0)return`${t}: the structure catalogue must declare both \`measurementPoints\` and \`valves\` — a loop may only name something the record itself introduced, so a signal line is never drawn to nowhere.`;const c=[];for(const i of Re(n.structures)){const r=w(i.name);if(!r)return`${t}: a structure with no \`name\`.`;const g=[];for(const p of Re(i.loops)){const m=w(p.controlled),y=w(p.measuredAt),x=w(p.manipulates),f=w(p.kind);if(!m||!en.includes(f))return`${t}: structure ${r} has a loop with no \`controlled\` or an unknown \`kind\` ('${f||"absent"}').`;if(!o.includes(y))return`${t}: structure ${r} measures '${m}' at '${y}', which is not in \`measurementPoints\`.`;if(!s.includes(x))return`${t}: structure ${r} drives '${x}', which is not in \`valves\`.`;const v=w(p.ratioWith);g.push(v?{controlled:m,measuredAt:y,manipulates:x,kind:f,ratioWith:v}:{controlled:m,measuredAt:y,manipulates:x,kind:f})}if(g.length===0)return`${t}: structure ${r} declares no loops.`;c.push({name:r,label:w(i.label)||r,summary:w(i.summary),freeForComposition:ce(i.freeForComposition),loops:g})}return c.length===0?`${t}: no \`structures\` — the catalogue is empty.`:{structures:c,points:o,valves:s}}function on(t=Xt){const n=[],o=[],s=[];let c=[],i=[];for(const m of Object.keys(t).sort()){const y=Zt(m);let x;try{x=It(Ot(t[m]))}catch(v){s.push(`${y}: does not parse as a Choupo dict (${v instanceof Error?v.message:String(v)}).`);continue}const f=w(x.recordType);if(f==="controlHeuristic"){const v=tn(y,x);typeof v=="string"?s.push(v):o.push(v)}else if(f==="controlStructureCatalogue"){const v=nn(y,x);if(typeof v=="string"){s.push(v);continue}n.push(...v.structures),c=v.points,i=v.valves}else s.push(`${y}: unknown \`recordType\` '${f||"absent"}' — this reader knows controlHeuristic and controlStructureCatalogue.`)}const r=new Set(n.map(m=>m.name)),g=new Set(o.map(m=>m.name)),p=[];for(const m of o){const y=m.stances.find(f=>!r.has(f.structure));if(y){s.push(`${m.file}: takes a stance on structure '${y.structure}', which the structure catalogue does not declare.`);continue}const x=m.conflictsWith.find(f=>!g.has(f));if(x){s.push(`${m.file}: declares a conflict with '${x}', which is not a record here — a disagreement with an absence.`);continue}p.push(m)}return{structures:n,heuristics:p,measurementPoints:c,valves:i,refusals:s.sort()}}function ot(t,n){return t.heuristics.filter(o=>o.stances.some(s=>s.structure===n))}function sn(t,n){return t.heuristics.filter(o=>o.topics.includes(n))}function rn(t,n){return t.stances.find(o=>o.structure===n)?.stance??null}function an(t,n){const o=ot(t,n),s=[];for(let c=0;c<o.length;++c)for(let i=c+1;i<o.length;++i){const r=o[c],g=o[i];(r.conflictsWith.includes(g.name)||g.conflictsWith.includes(r.name))&&s.push([r,g])}return s}const _e="stage",we="T";function Oe(t,n){if(!t)return[];const o=[];for(const s of t){if(s.xAxis!==_e)continue;const c=s.columns[we],i=s.columns[_e];if(!c||!i||c.length!==i.length||c.length<4)continue;const r=n?.[s.unit];o.push(r?{unit:s.unit,profile:s,kpis:r}:{unit:s.unit,profile:s})}return o.sort((s,c)=>s.unit.localeCompare(c.unit))}function ln(t,n){const o=t?.units;if(!Array.isArray(o))return"total";const c=o.find(g=>g!==null&&typeof g=="object"&&!Array.isArray(g)&&String(g.name)===n)?.operation,i=c&&typeof c=="object"&&!Array.isArray(c)?c.condenser:void 0;return(i&&typeof i=="object"&&!Array.isArray(i)?i.type:void 0)==="partial"?"partial":"total"}function he(t,n="total"){const o=n==="partial"?2:1;return{lo:o,hi:Math.max(o,t-1)}}function cn(t,n="total"){const o=t.length;if(o<4)return[];const{lo:s,hi:c}=he(o,n),i=[];for(let r=s;r<=c-1;++r){const g=t[r-1],p=t[r];g===void 0||p===void 0||!Number.isFinite(g)||!Number.isFinite(p)||i.push({stage:r,value:Math.abs(p-g)})}return i}function un(t,n,o,s="total"){const c=Math.min(t.length,n.length);if(c<4||!Number.isFinite(o)||o===0)return[];const{lo:i,hi:r}=he(c,s),g=[];for(let p=i;p<=r;++p){const m=t[p-1],y=n[p-1];m===void 0||y===void 0||!Number.isFinite(m)||!Number.isFinite(y)||g.push({stage:p,value:(y-m)/(o*100)})}return g}function dn(t){const n=t?.D,o=t?.L_rect,s=t?.R,c=typeof o=="number"?o:typeof s=="number"&&typeof n=="number"?s*n:void 0;return typeof c!="number"||typeof n!="number"||!Number.isFinite(c)||!Number.isFinite(n)||c<=0||n<=0?null:{L:c,D:n,ratio:c/n,larger:c>n?"reflux":"distillate"}}function et(t){let n=null;for(const o of t)Number.isFinite(o.value)&&(n===null||Math.abs(o.value)>Math.abs(n.value))&&(n=o);return n}function hn(t){const n=[];for(let o=0;o+1<t.length;++o){const s=t[o],c=t[o+1];!Number.isFinite(s.value)||!Number.isFinite(c.value)||(s.value<0&&c.value>0||s.value>0&&c.value<0)&&n.push({below:s.stage,above:c.stage})}return n}const $e="steady/distillation/column02_simultaneous",it=2,st=50,rt=8,Pe=[{id:"refluxRatio",label:"reflux ratio R = L/D",file:"system/flowsheetDict",key:"refluxRatio",def:it,min:.5,max:6,step:.1,unit:"",why:"the reflux ratio decides which stream leaving the reflux drum is the larger one (the reflux above R = 1, the distillate below it), which is the heuristic that decides LV against DV — and it moves the temperature profile the tray criteria are read from"},{id:"distillateRate",label:"distillate rate D",file:"system/flowsheetDict",key:"distillateRate",def:st,min:20,max:80,step:1,unit:"kmol/h",why:"the material-balance handle: it sets the split before any loop is closed, and it is the second of the two handles the sensitivity criterion can be asked about"},{id:"feedStage",label:"feed stage",file:"system/flowsheetDict",key:"feedStage",def:rt,min:3,max:13,step:1,unit:"",why:"the feed is where the profile bends; moving it moves the steep region and therefore the tray the slope criterion picks"}];function mn(){const t={};for(const n of Pe)t[n.id]=n.def;return t}function at(t){const n=[];for(const o of Pe){const s=t[o.id];s!==void 0&&Number.isFinite(s)&&n.push({file:o.file,key:o.key,value:s})}return n}function pn(t,n,o){const s=t.refluxRatio??it,c=t.distillateRate??st,i=at(t),r=(g,p)=>{const m=i.findIndex(y=>y.key===g);m>=0?i[m]={...i[m],value:p}:i.push({file:"system/flowsheetDict",key:g,value:p})};return n==="reflux"?r("refluxRatio",s*(1+o)):(r("distillateRate",c*(1+o)),r("refluxRatio",s/(1+o))),i}const Te={reflux:{label:"reflux L",means:"R is raised with D held: L rises and the vapour to the condenser rises with it (\\(V_{top} = L + D\\), total condenser; the boilup equals it only under constant molar overflow with a saturated-liquid feed), while D and B stay put — the internal-flow move that sharpens the separation.  It is not LV's open-loop move, L at constant V, which would lower D by as much as L rose."},distillate:{label:"distillate D",means:"D is raised and R lowered together so that \\(L = R\\,D\\) is unchanged: the vapour to the condenser rises with D (\\(V_{top} = L + D\\)) and B falls (\\(B = F - D\\)) — the material-balance move that shifts the whole profile.  It is not DV's open-loop move, D at constant V, which would lower L instead."}};function fn(t,n){return t?t.loops.find(o=>o.kind==="quality"&&o.manipulates===n)??null:null}const gn=`The chapter case ${$e} is solved twice by choupoSolve in the browser: once as declared and once with the manipulated variable moved.  Every temperature is the column's own published stage profile; the differences between stages and between the two runs are taken in this chapter's arithmetic.`,lt=620,Ce=470,_=132,N=214,X=96,J=392,yn={condenserDuty:{x:388,y:44},distillate:{x:500,y:158},reflux:{x:268,y:122},boilup:{x:388,y:448},bottoms:{x:500,y:424}},tt={overhead:{x:292,y:62},refluxDrum:{x:420,y:122},sump:{x:173,y:420},refluxLine:{x:300,y:100},feedLine:{x:60,y:214}};function B(t,n,o="total"){const{lo:s,hi:c}=he(n,o),i=Math.max(1,c-s+1),r=Math.min(Math.max(t-s,0),i-1);return X+(r+.5)*(J-X)/i}const Y=(t,n,o)=>({x:N+10,y:B(t,n,o)});function De(t,n,o,s="total"){return t==="feed"?{x:86,y:B(n,o,s)}:yn[t]??null}function bn(t){return{pressure:"PC",condenserLevel:"LC",reboilerLevel:"LC",topComposition:"TC",bottomComposition:"TC",refluxFlow:"FC",feedFlow:"FC"}[t]??t.slice(0,2).toUpperCase()}const Z=(t,n=4)=>typeof t=="number"&&Number.isFinite(t)?t.toPrecision(n):"—",ct="var(--mantine-color-default-border)",T="var(--mantine-color-dimmed)",D="#8d9aa8",ue="#9575cd",de="#ffb74d",G="#26c6da",Fe="#66bb6a",ee="#ef5350";function ke(t,n){return t<n?"rectifyingTray":"strippingTray"}function vn({structure:t,nStages:n,feedStage:o,sensorStage:s,sensorCriterion:c,sensorLoop:i,condenser:r,busyOverlay:g}){const{lo:p,hi:m}=he(n,r),y=[];for(let h=p;h<=m;++h)y.push(h);const x=t.loops.filter(h=>De(h.manipulates,o,n,r)===null||h.measuredAt!=="rectifyingTray"&&h.measuredAt!=="strippingTray"&&!tt[h.measuredAt]).map(h=>h.controlled),f=h=>{if(h.measuredAt==="rectifyingTray"||h.measuredAt==="strippingTray"){if(i&&h.controlled===i.controlled&&s!==null)return Y(s,n,r);const b=h.measuredAt==="rectifyingTray"?Math.max(p,Math.round(n*.3)):Math.min(m,Math.round(n*.72));return Y(b,n,r)}return tt[h.measuredAt]??null},v=s!==null&&i!==null&&(i.measuredAt==="rectifyingTray"||i.measuredAt==="strippingTray")&&ke(s,o)!==i.measuredAt;return e.jsxs(k,{style:{flex:1,minHeight:0,position:"relative"},children:[g&&e.jsx(k,{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",zIndex:1,background:"light-dark(rgba(255,255,255,0.5), rgba(0,0,0,0.35))"},children:e.jsx(je,{size:"sm"})}),e.jsxs("svg",{viewBox:`0 0 ${lt} ${Ce}`,width:"100%",height:"100%",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":`Cross-section of a two-product distillation column under the ${t.name} control structure, with the instrument bubbles, the control valves and the signal line from each measurement to the valve it drives`,children:[e.jsx("rect",{x:_,y:X,width:N-_,height:J-X,fill:"none",stroke:D,strokeWidth:2,rx:6}),y.map(h=>e.jsx("line",{x1:_+6,y1:B(h,n,r),x2:N-6,y2:B(h,n,r),stroke:ct,strokeWidth:1},`t${h}`)),e.jsxs("text",{x:(_+N)/2,y:X-10,textAnchor:"middle",fontSize:11,fill:T,children:[n," stages: ",y.length," trays + reboiler",r==="partial"?" + partial condenser":""]}),e.jsx("rect",{x:330,y:44,width:104,height:34,fill:"none",stroke:D,strokeWidth:1.6,rx:4}),e.jsx("text",{x:382,y:65,textAnchor:"middle",fontSize:10,fill:T,children:"condenser"}),e.jsx("rect",{x:330,y:104,width:104,height:38,fill:"none",stroke:D,strokeWidth:1.6,rx:4}),e.jsx("text",{x:382,y:127,textAnchor:"middle",fontSize:10,fill:T,children:"reflux drum"}),e.jsx("rect",{x:330,y:396,width:104,height:36,fill:"none",stroke:D,strokeWidth:1.6,rx:4}),e.jsx("text",{x:382,y:418,textAnchor:"middle",fontSize:10,fill:T,children:"reboiler"}),e.jsx("polyline",{points:`${(_+N)/2},${X} ${(_+N)/2},62 330,62`,fill:"none",stroke:de,strokeWidth:2}),e.jsx("line",{x1:382,y1:78,x2:382,y2:104,stroke:G,strokeWidth:2}),e.jsx("line",{x1:388,y1:20,x2:388,y2:44,stroke:G,strokeWidth:2}),e.jsx("text",{x:396,y:26,fontSize:10,fill:T,children:"coolant"}),e.jsx("polyline",{points:`330,122 ${N},122`,fill:"none",stroke:G,strokeWidth:2}),e.jsx("text",{x:276,y:114,fontSize:10,fill:T,children:"reflux L"}),e.jsx("polyline",{points:"434,122 470,122 470,158 520,158",fill:"none",stroke:G,strokeWidth:2}),e.jsx("text",{x:504,y:150,fontSize:11,fill:T,children:"D"}),e.jsx("polyline",{points:`${N},414 300,414 300,414 330,414`,fill:"none",stroke:D,strokeWidth:2}),e.jsx("polyline",{points:`330,400 300,400 300,${J} ${N},${J}`,fill:"none",stroke:de,strokeWidth:2}),e.jsx("text",{x:244,y:396,fontSize:10,fill:T,children:"boilup V"}),e.jsx("line",{x1:388,y1:432,x2:388,y2:458,stroke:de,strokeWidth:2}),e.jsx("text",{x:396,y:456,fontSize:10,fill:T,children:"steam"}),e.jsx("polyline",{points:"434,424 520,424",fill:"none",stroke:D,strokeWidth:2}),e.jsx("text",{x:504,y:416,fontSize:11,fill:T,children:"B"}),e.jsx("line",{x1:_,y1:J,x2:_,y2:424,stroke:D,strokeWidth:2}),e.jsx("line",{x1:N,y1:J,x2:N,y2:424,stroke:D,strokeWidth:2}),e.jsx("line",{x1:_,y1:424,x2:N,y2:424,stroke:D,strokeWidth:2}),e.jsx("polyline",{points:`40,${B(o,n,r)} ${_},${B(o,n,r)}`,fill:"none",stroke:D,strokeWidth:2}),e.jsxs("text",{x:40,y:B(o,n,r)-8,fontSize:10,fill:T,children:["feed (stage ",o,")"]}),t.loops.map(h=>{const b=De(h.manipulates,o,n,r);return b?e.jsx("g",{children:e.jsx("path",{d:`M ${b.x-8} ${b.y-7} L ${b.x+8} ${b.y+7} L ${b.x+8} ${b.y-7} L ${b.x-8} ${b.y+7} Z`,fill:"none",stroke:D,strokeWidth:1.6})},`v${h.controlled}`):null}),t.loops.map(h=>{const b=f(h),A=De(h.manipulates,o,n,r);if(!b||!A)return null;const I=i!==null&&h.controlled===i.controlled,u=h.kind==="quality"&&!I,O=I?Fe:h.kind==="quality"?T:ue;return e.jsxs("g",{children:[e.jsx("polyline",{points:`${b.x},${b.y} ${(b.x+A.x)/2},${b.y} ${(b.x+A.x)/2},${A.y} ${A.x},${A.y}`,fill:"none",stroke:O,strokeWidth:1.2,strokeDasharray:"4 3",opacity:u?.45:1}),e.jsx("circle",{cx:b.x,cy:b.y,r:11,fill:"var(--mantine-color-body)",stroke:O,strokeWidth:I?2:1.4,opacity:u?.55:1}),e.jsx("text",{x:b.x,y:b.y+3.5,textAnchor:"middle",fontSize:9,fill:O,opacity:u?.7:1,children:bn(h.controlled)}),h.ratioWith&&e.jsxs("text",{x:b.x,y:b.y-15,textAnchor:"middle",fontSize:8,fill:O,children:["ratio ÷ ",h.ratioWith]})]},`l${h.controlled}`)}),s!==null&&i!==null&&e.jsxs("text",{x:Y(s,n,r).x+16,y:Y(s,n,r).y+3.5,fontSize:10,fill:Fe,children:["stage ",s," — picked by the"," ",c==="sensitivity"?"sensitivity criterion":"slope criterion"]}),s!==null&&v&&e.jsxs("text",{x:Y(s,n,r).x+16,y:Y(s,n,r).y+17,fontSize:9,fill:ee,children:["a ",ke(s,o)==="strippingTray"?"stripping tray, below the feed":"rectifying tray, above the feed"," ","— see the notes under the figure"]}),i===null&&e.jsx("text",{x:244,y:Ce-8,fontSize:10,fill:ee,children:"the chosen handle is not free for composition in this structure — see the notes under the figure"}),x.length>0&&e.jsxs("text",{x:20,y:Ce-8,fontSize:10,fill:ee,children:["not drawn (no place on this layout): ",x.join(", ")]})]})]})}const ye=62,Se=292,se=20,z=396,be=356,re=596;function xn({T:t,slope:n,sens:o,slopePick:s,sensPick:c,handle:i,condenser:r,busyOverlay:g}){const p=t.length,m=t.filter(u=>Number.isFinite(u)),y=m.length?Math.min(...m):0,x=m.length?Math.max(...m):1,f=u=>se+(z-se)*(u-1)/Math.max(1,p-1),v=u=>ye+(Se-ye)*(u-y)/Math.max(1e-9,x-y),h=Math.max(1e-9,...n.map(u=>Math.abs(u.value))),b=Math.max(1e-9,...o.map(u=>Math.abs(u.value))),A=(re-be)/2,I=(be+re)/2;return e.jsxs(k,{style:{flex:1,minHeight:0,position:"relative"},children:[g&&e.jsx(k,{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",zIndex:1,background:"light-dark(rgba(255,255,255,0.5), rgba(0,0,0,0.35))"},children:e.jsx(je,{size:"sm"})}),e.jsxs("svg",{viewBox:`0 0 ${lt} ${Ce}`,width:"100%",height:"100%",preserveAspectRatio:"xMidYMid meet",role:"img","aria-label":`Stage temperature profile beside the two tray-selection
          criteria, with the stage each one selects marked`,children:[e.jsx("text",{x:(ye+Se)/2,y:12,textAnchor:"middle",fontSize:11,fill:T,children:"stage temperature (K)"}),e.jsx("polyline",{points:t.map((u,O)=>Number.isFinite(u)?`${v(u).toFixed(2)},${f(O+1).toFixed(2)}`:"").filter(Boolean).join(" "),fill:"none",stroke:de,strokeWidth:2}),t.map((u,O)=>Number.isFinite(u)?e.jsx("circle",{cx:v(u),cy:f(O+1),r:2,fill:de},`p${O}`):null),e.jsx("text",{x:ye,y:z+18,fontSize:10,fill:T,children:Z(y,5)}),e.jsx("text",{x:Se,y:z+18,textAnchor:"end",fontSize:10,fill:T,children:Z(x,5)}),e.jsxs("text",{x:16,y:(se+z)/2,fontSize:10,fill:T,transform:`rotate(-90 16 ${(se+z)/2})`,children:["stage (1 = ",r==="partial"?"partial condenser":"top tray",","," ",p," = reboiler)"]}),e.jsx("line",{x1:I,y1:se,x2:I,y2:z,stroke:ct,strokeWidth:1}),e.jsx("text",{x:be,y:12,fontSize:10,fill:G,children:"slope |T(n+1)−T(n)|"}),e.jsxs("text",{x:re,y:12,textAnchor:"end",fontSize:10,fill:ue,children:["sensitivity to ",Te[i].label]}),n.map(u=>e.jsx("rect",{x:I-A*Math.abs(u.value)/h,y:f(u.stage)-5,width:A*Math.abs(u.value)/h,height:10,fill:G,opacity:s?.stage===u.stage?1:.45},`s${u.stage}`)),o.map(u=>e.jsx("rect",{x:I,y:f(u.stage)-5,width:A*Math.abs(u.value)/b,height:10,fill:u.value<0?ee:ue,opacity:c?.stage===u.stage?1:.45},`v${u.stage}`)),s&&e.jsx("text",{x:be-4,y:f(s.stage)+3.5,textAnchor:"end",fontSize:10,fill:G,children:s.stage}),c&&e.jsx("text",{x:re+4,y:f(c.stage)+3.5,fontSize:10,fill:ue,children:c.stage}),e.jsx("text",{x:I,y:z+18,textAnchor:"middle",fontSize:9,fill:T,children:"bars are scaled to each criterion's own maximum — the two are not comparable in size, only in which stage they pick"}),e.jsx("text",{x:re,y:z+32,textAnchor:"end",fontSize:9,fill:ee,children:"a red bar is a negative gain: the temperature falls when the handle rises"})]})]})}function nt({h:t,structure:n}){const o=rn(t,n),s=t.authority==="primaryLiterature";return e.jsxs(k,{style:{borderLeft:`3px solid ${o==="favours"?Fe:o==="warnsAgainst"?ee:ue}`,paddingLeft:10,marginBottom:12},children:[e.jsxs(ve,{gap:6,wrap:"wrap",align:"center",mb:2,children:[o&&e.jsx(M,{size:"xs",variant:"light",tt:"none",color:o==="favours"?"green":o==="warnsAgainst"?"red":"grape",children:o==="favours"?"favours this structure":o==="warnsAgainst"?"warns against this structure":o==="conditional"?"conditional on this structure":"neutral"}),e.jsx(M,{size:"xs",variant:"outline",tt:"none",color:s?"blue":"orange",children:s?"cited":"Choupo Design Guide (signed)"}),e.jsx(le,{withArrow:!0,multiline:!0,w:430,label:t.source.verificationNote,children:e.jsx(M,{size:"xs",variant:"light",tt:"none",color:t.source.verification==="checkedCopy"?"teal":t.source.verification==="searchIndexQuotation"?"yellow":"red",styles:{root:{cursor:"help"}},children:t.source.verification==="checkedCopy"?"checked copy":t.source.verification==="searchIndexQuotation"?"citation not opened":"unverified (general knowledge)"})})]}),e.jsx(d,{size:"sm",style:{lineHeight:1.35},children:t.claim}),e.jsxs(d,{size:"xs",c:"dimmed",mt:3,children:[t.source.author,t.source.year?` (${t.source.year})`:"",","," ",e.jsx("i",{children:t.source.title}),". ",t.source.publication,t.source.locus?` — ${t.source.locus}`:""]}),t.validity&&e.jsxs(d,{size:"xs",c:"dimmed",mt:3,children:[e.jsx("b",{children:"Asserted for:"})," ",t.validity]}),t.notCovered&&e.jsxs(d,{size:"xs",c:"dimmed",mt:2,children:[e.jsx("b",{children:"Does not cover:"})," ",t.notCovered]})]})}const wn={border:"1px solid var(--mantine-color-default-border)",borderRadius:6},E={size:"xs",ff:"monospace"};function Q({n:t,title:n,children:o}){return e.jsxs(k,{p:"xs","data-example":t,style:wn,children:[e.jsxs(St,{order:5,children:["Example ",t,". ",n]}),e.jsx(xe,{gap:6,mt:4,children:o})]})}const $=(t,n)=>typeof t=="number"&&Number.isFinite(t)?t.toFixed(n):"—";function ae(t,n){return t?.loops.find(o=>o.controlled===n)?.manipulates??""}const Tn={reflux:"L",boilup:"V",distillate:"D",bottoms:"B",condenserDuty:"condenser duty"},S=t=>Tn[t]??(t||"—");function Dn(){const t=j.useMemo(()=>on(),[]),n=Ue(a=>a.runResult),o=Ue(a=>a.caseFiles),[s,c]=j.useState("LV"),i=t.structures.find(a=>a.name===s)??t.structures[0]??null,[r,g]=j.useState("reflux"),[p,m]=j.useState("section"),[y,x]=j.useState(1),[f,v]=j.useState(mn),h=j.useCallback((a,C)=>{v(q=>({...q,[a]:C}))},[]),b=j.useMemo(()=>Oe(n?.profiles,n?.kpis)[0]??null,[n]),[A,I]=j.useState("classroom"),u=b!==null&&A==="current"?"current":"classroom",O=b!==null||A==="current",U=y/100,We=j.useMemo(()=>JSON.stringify(f),[f]),ze=j.useMemo(()=>JSON.stringify([f,r,U]),[f,r,U]),ut=j.useMemo(()=>at(f),[f]),dt=j.useMemo(()=>pn(f,r,U),[f,r,U]),Me=u==="classroom"?$e:null,te=Ke(Me,ut,We,"choupoSolve"),ne=Ke(Me,dt,ze,"choupoSolve"),oe=te.busy||ne.busy,H=j.useMemo(()=>u==="current"?b:Oe(te.result?.profiles,te.result?.kpis)[0]??null,[u,b,te.result]),He=j.useMemo(()=>u==="current"?null:Oe(ne.result?.profiles,ne.result?.kpis)[0]??null,[u,ne.result]),F=u==="current"&&H?ln(o?.flowsheet,H.unit):"total",l=j.useMemo(()=>{if(!H)return null;const a=H.profile.columns[we];if(!a)return null;const C=cn(a,F),q=He?.profile.columns[we],Ne=q?un(a,q,U,F):[];return{unit:H.unit,T:a,Tp:q??null,nStages:a.length,slope:C,sens:Ne,slopePick:et(C),sensPick:et(Ne),crossings:hn(Ne),drum:dn(H.kpis)}},[H,He,U,F]),R=fn(i,r),ht=l?.sensPick?"sensitivity":l?.slopePick?"slope":null,K=l?.sensPick?.stage??l?.slopePick?.stage??null,me=Math.round(f.feedStage??rt),mt=e.jsxs(e.Fragment,{children:[e.jsx(W,{of:"assumption",note:"the structure, the handle and the column values set on this chart"}),O&&e.jsx(ge,{size:"xs",value:u,fullWidth:!0,onChange:a=>I(a==="current"?"current":"classroom"),data:[{label:"Chapter case",value:"classroom"},{label:"Current run",value:"current"}]}),e.jsxs(k,{children:[e.jsx(d,{size:"xs",c:"dimmed",mb:2,children:"view"}),e.jsx(ge,{size:"xs",value:p,fullWidth:!0,orientation:"vertical",onChange:a=>m(a),data:[{label:"Cross-section (P&ID)",value:"section"},{label:"Tray selection",value:"tray"},{label:"Cited heuristics",value:"rules"}]})]}),e.jsxs(k,{children:[e.jsx(d,{size:"xs",c:"dimmed",mb:2,children:"control structure"}),e.jsx(ge,{size:"xs",value:s,fullWidth:!0,orientation:"vertical",onChange:c,data:t.structures.map(a=>({label:a.name,value:a.name}))})]}),e.jsxs(k,{children:[e.jsx(d,{size:"xs",c:"dimmed",mb:2,children:"manipulated variable of the temperature loop"}),e.jsx(ge,{size:"xs",value:r,fullWidth:!0,onChange:a=>g(a),data:[{label:"reflux L",value:"reflux"},{label:"distillate D",value:"distillate"}]}),e.jsx(d,{size:"xs",c:"dimmed",mt:3,style:{lineHeight:1.25},children:e.jsx(Rt,{text:Te[r].means})})]}),u==="classroom"&&e.jsxs(e.Fragment,{children:[oe&&e.jsxs(ve,{gap:6,wrap:"nowrap",align:"center",children:[e.jsx(je,{size:"xs"}),e.jsx(d,{size:"xs",c:"dimmed",children:"two solves: the base column and the perturbed one"})]}),Pe.map(a=>e.jsx(Ye,{knob:a,value:f[a.id]??a.def,onChange:C=>h(a.id,C)},a.id)),e.jsx(Ye,{knob:{id:"step",label:"perturbation for the sensitivity",min:.25,max:5,step:.25,unit:"% of the handle",why:"the sensitivity criterion is a finite difference with a step size; a selected stage that changes with the step marks a pick that depends on the step"},value:y,onChange:x,showWhy:!0}),e.jsx(Qe,{children:gn})]}),u==="current"&&e.jsx(Qe,{children:"The app's current run is read.  Only the slope criterion is available on it: the sensitivity criterion needs a second solve with the manipulated variable moved, and a finished run is one operating point."})]}),Ve=te.err??ne.err,pt=e.jsxs(e.Fragment,{children:[u==="classroom"&&Ve!==null&&e.jsx(Ie,{color:"red",variant:"light",m:12,title:"The run refused or failed — the engine's message, verbatim",children:e.jsx(d,{size:"xs",ff:"monospace",style:{whiteSpace:"pre-wrap"},children:Ve})}),t.refusals.length>0&&e.jsx(Ie,{color:"orange",variant:"light",m:12,title:`${t.refusals.length} heuristic record(s) could not be read; each is named below`,children:t.refusals.map(a=>e.jsx(d,{size:"xs",ff:"monospace",children:a},a))})]}),qe=i?ot(t,i.name):[],ft=sn(t,"traySelection"),gt=i?an(t,i.name):[],yt=e.jsxs(ve,{gap:"sm",wrap:"wrap",align:"center",children:[i&&e.jsx(le,{withArrow:!0,multiline:!0,w:430,label:i.summary,children:e.jsx(M,{variant:"light",color:"grape",tt:"none",styles:{root:{cursor:"help"}},children:i.label})}),e.jsx(le,{withArrow:!0,multiline:!0,w:440,label:"The largest |T(n+1) − T(n)| over the stages that are trays "+(F==="partial"?"(stage 1 is the partial condenser and the last stage the reboiler, so neither can carry a tray thermocouple).  ":"(with the default total condenser stage 1 is the top tray, the condenser is not a stage, and the last stage is the reboiler, which carries no tray thermocouple).  ")+"Read off one solved profile.",children:e.jsxs(M,{variant:"light",color:"cyan",tt:"none",styles:{root:{cursor:"help"}},children:["slope picks ",l?.slopePick?`stage ${l.slopePick.stage} (${Z(l.slopePick.value,4)} K between it and stage ${l.slopePick.stage+1})`:"—"]})}),e.jsx(le,{withArrow:!0,multiline:!0,w:440,label:"The largest |ΔT| per 1 % move of the manipulated variable, from a second solve of the same column.  A published table cannot give this number: it belongs to this column at these settings with this handle.",children:e.jsxs(M,{variant:"light",color:"violet",tt:"none",styles:{root:{cursor:"help"}},children:["sensitivity picks ",l?.sensPick?`stage ${l.sensPick.stage} (${l.sensPick.value>=0?"+":""}${Z(l.sensPick.value,3)} K per 1 % of ${Te[r].label})`:u==="current"?"— (needs a second solve)":"—"]})}),l?.drum&&e.jsx(le,{withArrow:!0,multiline:!0,w:450,label:`Choupo's Design Guide holds a level with the larger stream leaving that drum, and both streams are on this run's KPI row (L_rect and D, or R and D): L/D = ${Z(l.drum.ratio,4)}.  The rule ships no threshold: the published forms differ on where 'larger' starts to matter, none could be pinned to a checked page, and the chip states which stream is larger and nothing more.`,children:e.jsxs(M,{variant:"light",color:"orange",tt:"none",styles:{root:{cursor:"help"}},children:["leaving the drum: L/D = ",Z(l.drum.ratio,4),", the"," ",l.drum.larger==="reflux"?"reflux":"distillate"," is the"," ","larger stream"]})}),l?.slopePick&&l.sensPick&&e.jsx(M,{variant:"light",tt:"none",color:l.slopePick.stage===l.sensPick.stage?"green":"orange",children:l.slopePick.stage===l.sensPick.stage?"the two criteria agree":`the two criteria differ: stage ${l.slopePick.stage} and stage ${l.sensPick.stage}`})]}),bt=!i&&p==="section"?e.jsx(k,{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:12},children:e.jsx(d,{size:"sm",c:"dimmed",ta:"center",maw:520,children:"No control structure could be read from data/standards/heuristics/. The drawing is declared there, and the alert above names every record that could not be used.  The sections below are unaffected, because the count and the convention are not heuristics."})}):p==="section"&&i?e.jsx(vn,{structure:i,nStages:l?.nStages??15,feedStage:me,sensorStage:K,sensorCriterion:ht,sensorLoop:R,condenser:F,busyOverlay:u==="classroom"&&oe}):p==="tray"?l?e.jsx(xn,{T:l.T,slope:l.slope,sens:l.sens,slopePick:l.slopePick,sensPick:l.sensPick,handle:r,condenser:F,busyOverlay:u==="classroom"&&oe}):e.jsx(k,{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:12},children:oe?e.jsx(je,{size:"sm"}):e.jsxs(d,{size:"sm",c:"dimmed",ta:"center",maw:520,children:["The diagnostic needs a solved unit that publishes a per-stage profile whose axis is ",e.jsx("b",{children:_e})," and which carries a"," ",e.jsx("b",{children:we})," column, as a ",e.jsx("code",{children:"distillationColumn"})," ","does."]})}):e.jsx(Dt,{style:{flex:1,minHeight:0},type:"auto",children:e.jsxs(k,{p:12,children:[e.jsxs(d,{size:"xs",c:"dimmed",mb:8,children:["What the authorities assert about ",e.jsx("b",{children:i?.label??"the structure"}),". Where two disagree, both are shown with the conditions each assumed; nothing here is scored, weighted or reconciled."]}),qe.length===0&&e.jsx(d,{size:"sm",c:"dimmed",mb:12,children:"No record of the catalogue takes a stance on this structure; the absence of a stance is not a verdict."}),i&&qe.map(a=>e.jsx(nt,{h:a,structure:i.name},a.file)),i&&gt.map(([a,C])=>e.jsxs(Ie,{color:"orange",variant:"light",mb:12,title:"Two authorities disagree here; the chapter does not resolve it",children:[e.jsxs(d,{size:"xs",children:[e.jsxs("b",{children:[a.source.author," (",a.source.year,")"]})," ",a.claim]}),e.jsxs(d,{size:"xs",mt:4,children:[e.jsxs("b",{children:[C.source.author," (",C.source.year,")"]})," ",C.claim]}),e.jsxs(d,{size:"xs",mt:6,c:"dimmed",children:["The conditions asserted by the two (the ",e.jsx("i",{children:"Asserted for"})," lines above) differ.  Applying either claim to a column requires comparing that column with those conditions; the chapter assigns no weight to either."]})]},`${a.name}|${C.name}`)),e.jsx(d,{size:"xs",c:"dimmed",mt:16,mb:6,style:{fontWeight:600},children:"On the choice of the tray"}),i&&ft.map(a=>e.jsx(nt,{h:a,structure:i.name},`t${a.file}`))]})}),Be={mode:"live",case:u==="classroom"?$e:"the run open in the workbench",busy:u==="classroom"&&oe,responds:["the column values of the chart","the manipulated variable","the perturbation"],runKey:u==="classroom"?`${We}|${ze}`:`run:${l?.unit??""}`},Ae=a=>e.jsxs(e.Fragment,{children:[e.jsx(W,{of:["engine","assumption"],run:Be,set:["the column values of the chart","the manipulated variable","the perturbation"]}),e.jsx(W,{of:"page",arithmetic:a})]}),Le=e.jsx(d,{size:"sm",c:"dimmed","data-example-pending":"",children:"The numbers of this example are read from the engine's run and appear when it has finished."}),ie=l?he(l.nStages,F):null,L=l?.slopePick?l.slopePick.stage:null,P=l?.sensPick?l.sensPick.stage:null,pe=Te[r].label,Ee=i?.loops.filter(a=>a.kind==="inventory").length??0,vt=e.jsx(Q,{n:1,title:"Valves left for composition in the structure of the chart",children:i?e.jsxs(e.Fragment,{children:[e.jsx(W,{of:["page","reference"],arithmetic:"5 valves − the inventory loops of the structure's record",note:"the wiring is the catalogue record of the structure; the subtraction is this chapter's"}),e.jsxs(d,{...E,children:["inventory loops of ",i.name,": ",Ee," (pressure on ",S(ae(i,"pressure")),", drum level on ",S(ae(i,"condenserLevel")),", sump level on ",S(ae(i,"reboilerLevel")),")"]}),e.jsxs(d,{...E,children:["valves left: 5 − ",Ee," = ",5-Ee," ","(",i.freeForComposition.map(S).join(", ")," free for composition)"]}),i.loops.some(a=>a.kind==="fixedFlow")&&e.jsxs(d,{size:"xs",c:"dimmed",children:["One of the remaining valves is held on a fixed flow (",i.loops.filter(a=>a.kind==="fixedFlow").map(a=>S(a.manipulates)).join(", "),"), so a single composition loop is closed."]})]}):e.jsx(d,{size:"sm",c:"dimmed",children:"The structure records could not be read."})}),xt=e.jsx(Q,{n:2,title:"Naming of the structure of the chart",children:i?e.jsxs(e.Fragment,{children:[e.jsx(W,{of:["page","reference"],arithmetic:"the row of the naming table, read from the structure's record",note:"the catalogue record of the structure"}),e.jsxs(d,{...E,children:[i.name,": free ",i.freeForComposition.map(S).join(", "),"; drum level on ",S(ae(i,"condenserLevel")),"; sump level on ",S(ae(i,"reboilerLevel"))]}),e.jsx(d,{size:"xs",c:"dimmed",children:i.summary})]}):e.jsx(d,{size:"sm",c:"dimmed",children:"The structure records could not be read."})}),wt=e.jsx(Q,{n:3,title:"Temperature loops of the structure and the chosen handle",children:i?e.jsxs(e.Fragment,{children:[e.jsx(W,{of:["page","reference"],arithmetic:"the quality loops of the structure's record against the handle of the chart",note:"the catalogue record of the structure"}),i.loops.filter(a=>a.kind==="quality").map(a=>e.jsxs(d,{...E,children:[a.measuredAt==="rectifyingTray"?"T_top":"T_bot"," ← ",S(a.manipulates),a.ratioWith?` as the ratio ${S(a.manipulates)}/${S(a.ratioWith)}`:""]},a.controlled)),e.jsx(d,{size:"xs",children:R?e.jsxs(e.Fragment,{children:["The handle of the chart, ",pe,", drives the ",R.measuredAt==="rectifyingTray"?"top":"bottom"," temperature loop of ",i.name,"."]}):e.jsxs(e.Fragment,{children:["The handle of the chart, ",pe,", is held on ",i.loops.find(a=>a.manipulates===r)?.controlled??"an inventory"," in ",i.name,", and no temperature loop of this structure uses it."]})})]}):e.jsx(d,{size:"sm",c:"dimmed",children:"The structure records could not be read."})}),Tt=e.jsxs(Q,{n:4,title:"Tray selected by the slope criterion",children:[Ae("|T(n+1) − T(n)| for the adjacent trays, largest value"),l&&ie&&L!==null?e.jsxs(e.Fragment,{children:[e.jsxs(d,{...E,children:[l.nStages," stages; trays ",ie.lo," to ",ie.hi," (",F," condenser); pairs ",ie.lo," to ",ie.hi-1]}),e.jsxs(d,{...E,children:["n* = ",L,": T(",L,") = ",$(l.T[L-1],2)," K, T(",L+1,") = ",$(l.T[L],2)," K"]}),e.jsxs(d,{...E,children:["|T(",L+1,") − T(",L,")| = ",$(l.slopePick?.value,3)," K"]})]}):Le]}),Ct=e.jsxs(Q,{n:5,title:"Tray selected by the sensitivity criterion",children:[Ae("(T_perturbed − T_base)/(relative step × 100), per 1 % of the handle"),l&&P!==null&&l.Tp?e.jsxs(e.Fragment,{children:[e.jsxs(d,{...E,children:["handle ",pe,", step ",$(y,2)," % of the handle"]}),e.jsxs(d,{...E,children:["n* = ",P,": T_base = ",$(l.T[P-1],3)," K, T_perturbed = ",$(l.Tp[P-1],3)," K"]}),e.jsxs(d,{...E,children:["ΔT/Δu = ",$(l.sensPick?.value,4)," K per 1 % of the handle"]}),e.jsxs(d,{size:"xs",children:[l.crossings.length>0?e.jsxs(e.Fragment,{children:["The response changes sign between stage ",l.crossings[0].below," and stage ",l.crossings[0].above,"; a sensor there responds little to the handle."]}):e.jsx(e.Fragment,{children:"The response keeps one sign over the trays of this run."})," ","The slope criterion selects stage ",L??"—"," and the sensitivity criterion stage ",P,L===P?": the two agree.":": the two differ."]})]}):u==="current"?e.jsx(d,{size:"sm",c:"dimmed",children:"The current run is one operating point; the sensitivity criterion needs the second solve of the chapter case."}):Le]}),jt=e.jsxs(Q,{n:6,title:"Streams leaving the reflux drum",children:[Ae("L = R·D where only R is published; the ratio L/D"),l?.drum?e.jsxs(e.Fragment,{children:[e.jsxs(d,{...E,children:["L = ",$(l.drum.L,3),", D = ",$(l.drum.D,3)," (the engine's units; only the ratio is used)"]}),e.jsxs(d,{...E,children:["L/D = ",$(l.drum.ratio,4),": the ",l.drum.larger," is the larger stream"]}),e.jsx(d,{size:"xs",c:"dimmed",children:'The Design Guide record holds the level with the larger stream leaving the drum and ships no threshold for "larger".'})]}):Le]}),kt=l&&R!==null&&K!==null&&(R.measuredAt==="rectifyingTray"||R.measuredAt==="strippingTray")&&ke(K,me)!==R.measuredAt,At=e.jsxs(xe,{gap:4,children:[e.jsxs(d,{size:"xs",c:"dimmed",children:[e.jsx("b",{children:"Cross-section"})," draws the selected structure as a P&ID over a steady column: every valve, every instrument bubble and a dashed signal line from each measurement to the valve it drives.",e.jsx("b",{children:" Tray selection"})," plots the engine's stage-temperature profile beside the two criteria and marks the tray each one selects.  ",e.jsx("b",{children:"Cited heuristics"})," lists what published authorities assert about the structure, including where two of them disagree.  Nothing in the three views is scored or ranked."]}),i&&R===null&&e.jsxs(d,{size:"xs",c:"red",children:["In ",i.name,", ",pe," is spent on"," ",i.loops.find(a=>a.manipulates===r)?.controlled??"an inventory",". The sensitivity above is a valid perturbation of this column, and no loop of this structure drives it."]}),l&&kt&&R!==null&&K!==null&&e.jsxs(d,{size:"xs",c:"dimmed",children:["Stage ",K," is a"," ",ke(K,me)==="strippingTray"?"stripping tray, at or below the feed":"rectifying tray, above the feed"," ","(feed stage ",me,"), and it carries the sensor of the"," ",R.measuredAt==="rectifyingTray"?"top":"bottom"," loop.  The criterion ranks every tray of either section, and the largest response of this handle lies there; whether a loop should measure in the other section is the question of the cited same-end heuristic (Cited heuristics view)."]}),e.jsx(d,{size:"xs",c:"dimmed",children:"Every temperature is the column's own published stage profile; the chapter takes a difference between adjacent stages and a difference between two engine runs.  It computes no relative gain, because the engine publishes no gain matrix, and it shows no transient: a level that moves is an accumulation term and the engine has no dynamic column."})]}),Lt=e.jsxs(xe,{gap:"sm",children:[e.jsx(W,{of:["engine","page","reference"],note:"the stage temperatures are two runs of the chapter case in this browser (choupoSolve); the slopes and the run-to-run differences are this chapter's arithmetic; the heuristics are their cited authors'"}),yt,e.jsxs(k,{style:{display:"grid",gap:14,gridTemplateColumns:"minmax(200px, 240px) 1fr"},children:[e.jsx(xe,{gap:8,children:mt}),e.jsx(k,{style:{minWidth:0,height:500,display:"flex",flexDirection:"column"},children:bt})]}),At]}),V=a=>({kind:"bench",node:a}),Ge=a=>Je.find(C=>C.n===a).title,fe=(a,C,...q)=>({id:a,title:Ge(C),pieces:[{kind:"step",n:C},...q]}),Et=[{id:"structure-chart",title:Ge(1),pieces:[V(Lt),{kind:"step",n:1},V(vt)]},fe("structures",2,V(xt)),fe("interaction",3,V(wt)),fe("tray",4,V(Tt),V(Ct)),fe("choice",5,V(jt))],Nt={form:"handbook",title:"Distillation column control: structure and instrumentation",question:Pt,openingNumber:e.jsxs(ve,{gap:8,wrap:"wrap",align:"center","data-opening-number":"",children:[e.jsx(d,{size:"sm",children:l&&L!==null?e.jsxs(e.Fragment,{children:["The column of the chart has ",l.nStages," stages; the slope criterion selects stage ",L,P!==null?e.jsxs(e.Fragment,{children:[" and the sensitivity criterion stage ",P]}):null,"."]}):e.jsx(e.Fragment,{children:"The stage temperatures of the column of the chart are read from the engine's run and appear when it has finished."})}),e.jsx(W,{of:"engine",run:Be})]}),steps:Je,quiz:Ft,limits:$t,blocks:Et};return e.jsx(_t,{tool:"column-control",doc:Nt,alerts:pt})}export{Pe as COLUMN_CONTROL_KNOBS,$e as COLUMN_CONTROL_WITNESS,Dn as ColumnControlTool,Te as HANDLE_TEXT,_e as STAGE_COLUMN,we as T_COLUMN,st as WITNESS_DISTILLATE_RATE,rt as WITNESS_FEED_STAGE,it as WITNESS_REFLUX_RATIO,at as baseOverrides,ln as condenserTypeOf,mn as defaultKnobValues,dn as drumStreams,Oe as findColumnFeeds,bn as isaTag,pn as perturbedOverrides,et as pickStage,De as placeValve,fn as qualityLoopFor,ke as sectionOf,un as sensitivityMetric,hn as signChanges,cn as slopeMetric,B as stageY,he as trayRange};
