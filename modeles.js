/* Dieux déchus : modèles des personnages, matières et animations.
   Chargé au milieu d'index.html (il lit DIEUX, ren, soleil, dec, loadT, cfg, phase, P…).
   Une posture : U F W = bras droit, avant-bras droit, arme ; u f w2 = côté gauche ; g d = pieds [côté, avant] en longueurs de jambe ;
   lean twist roll = tronc ; hy = bassin tourné ; px pz = poids du corps ; bas = flexion. Le suffixe S est la fin du geste (l'arme finit sa course). */
const POSES=(()=>{const V=(...a)=>a,C={
  repos:{},marche:{U:V(-.52,-.80,-.34),F:V(-.40,-.88,.10),W:V(-.42,-.30,-.86),u:V(.42,-.88,.10),f:V(.05,-.55,.82),lean:.30,twist:-.14,head:-.18,yaw:.08,bas:.09},
  arme:{U:V(-.80,.42,-.42),F:V(.05,.80,-.60),W:V(.10,.42,-.90),u:V(.42,-.25,.86),f:V(-.05,.10,1),lean:-.14,twist:-.78,hy:-.38,roll:-.08,head:.06,yaw:.62,bas:.17,px:-.06,pz:-.12,g:[.10,.34],d:[-.20,-.34]},
  frappe:{U:V(.10,-.48,.88),F:V(.20,-.62,.76),W:V(.08,-.40,.91),u:V(.70,-.62,-.35),f:V(.45,-.55,-.70),lean:.60,twist:.66,hy:.32,roll:.08,head:-.30,yaw:-.50,bas:.30,px:.04,pz:.24,g:[.12,.62],d:[-.16,-.62]},
  frappeS:{U:V(.45,-.70,.62),F:V(.62,-.72,.25),W:V(.55,-.62,.45),u:V(.75,-.60,-.40),f:V(.50,-.60,-.62),lean:.50,twist:.92,hy:.42,roll:.10,head:-.20,yaw:-.62,bas:.26,px:.06,pz:.20,g:[.14,.60],d:[-.14,-.58]},
  charge:{U:V(-.50,-.62,-.60),F:V(-.30,-.70,-.65),W:V(-.25,-.10,-.96),u:V(.55,-.25,.80),f:V(-.75,-.05,.66),lean:.62,twist:-.48,head:-.42,yaw:.40,bas:.14,g:[0.02,0.05],d:[-0.02,-0.05]},
  leve:{U:V(-.42,.72,.55),F:V(.34,.92,.16),W:V(.12,.98,-.14),u:V(.42,.70,.58),f:V(-.42,.88,.20),lean:-.24,head:.34,bas:.06,g:[.16,.22],d:[-.16,-.22]},
  glas:{U:V(.02,-.42,.90),F:V(.26,-.80,.54),W:V(.05,-.27,.96),u:V(.10,-.45,.88),f:V(-.42,-.72,.55),lean:.74,head:-.34,bas:.48,pz:.10,g:[.24,.46],d:[-.24,-.40]},
  glasS:{U:V(.02,-.60,.80),F:V(.20,-.88,.42),W:V(.05,-.45,.90),u:V(.10,-.60,.80),f:V(-.36,-.80,.48),lean:.60,head:-.22,bas:.42,pz:.08,g:[.24,.46],d:[-.24,-.40]},
  lance:{u:V(.12,-.12,1),f:V(-.02,.02,1),w2:V(-.02,.05,1),U:V(-.70,-.55,-.45),F:V(-.35,-.55,-.76),lean:.34,twist:-.72,hy:-.30,head:-.18,yaw:.66,bas:.20,pz:.18,g:[.06,.56],d:[-.18,-.50]},
  pose:{u:V(.30,.55,.80),f:V(.10,.75,.65),lean:-.10,twist:-.30,hy:-.14,head:.14,yaw:.24,bas:.08,g:[.10,.26],d:[-.12,-.22]},
  gagne:{U:V(-.45,.85,.25),F:V(-.05,1,.05),W:V(-.12,1,-.05),u:V(.75,-.45,.35),f:V(.45,.55,.7),w2:V(.3,.95,.1),lean:-.18,twist:-.16,head:.34,bas:.03,px:-.05,g:[.14,.12],d:[-.12,-.14]},
  sonne:{U:V(-.40,-.91,.10),F:V(-.20,-.96,.20),W:V(-.30,-.84,.45),u:V(.36,-.92,.12),f:V(.15,-.95,.28),w2:V(.3,-.84,.45),lean:.36,twist:.12,roll:.10,head:-.42,yaw:.2,bas:.16,g:[0.06,0.14],d:[-0.06,-0.14]},
  mort:{U:V(-.55,-.80,.24),F:V(-.35,-.70,.62),W:V(-.60,-.62,.50),u:V(.45,-.85,.28),f:V(.10,-.60,.80),w2:V(.6,-.62,.5),lean:1.05,twist:.18,roll:.12,head:-.62,yaw:.1,bas:.78,g:[0.05,0.11],d:[-0.05,-0.11]}},
 A={...C,marche:{lean:.24,head:-.14,bas:.07},
  vise:{U:V(-.55,-.05,-.55),F:V(-.05,.30,.9),W:V(.04,.10,1),u:V(.2,-.2,1),f:V(0,-.02,1),lean:-.12,twist:-.80,hy:-.34,head:-.02,yaw:.68,bas:.13,pz:-.10,g:[.05,.36],d:[-.16,-.32]},
  jette:{U:V(.0,-.15,1),F:V(.12,-.05,1),W:V(0,0,1),u:V(.65,-.65,-.35),f:V(.35,-.6,-.5),lean:.44,twist:.66,hy:.30,head:-.24,yaw:-.54,bas:.20,pz:.22,g:[.06,.58],d:[-.12,-.56]},
  jetteS:{U:V(.35,-.45,.85),F:V(.50,-.45,.75),W:V(.35,-.35,.9),u:V(.70,-.65,-.40),f:V(.45,-.65,-.55),lean:.36,twist:.80,hy:.34,head:-.16,yaw:-.60,bas:.18,pz:.18,g:[.06,.56],d:[-.12,-.54]},
  large:{U:V(-1,.05,-.15),F:V(-.6,.15,-.75),W:V(-.7,.1,-.7),u:V(.5,-.3,.8),f:V(.2,-.1,1),lean:.02,twist:-1.05,hy:-.42,yaw:.85,bas:.18,px:-.06,pz:-.08,g:[.12,.30],d:[-.24,-.30]},
  balaie:{U:V(.25,-.2,1),F:V(.85,-.1,.5),W:V(.95,-.1,.25),u:V(.8,-.5,-.3),f:V(.5,-.5,-.6),lean:.38,twist:1.0,hy:.38,yaw:-.76,bas:.24,pz:.14,g:[.16,.48],d:[-.18,-.46]},
  glisse:{U:V(-.55,-.6,-.58),F:V(-.35,-.45,-.8),W:V(-.25,-.1,-.96),u:V(.55,-.6,-.58),f:V(.35,-.45,-.8),lean:.48,head:-.35,bas:.08},
  appelle:{u:V(.35,.35,.85),f:V(.05,.75,.65),lean:-.12,twist:-.36,hy:-.16,head:.18,yaw:.28,bas:.06,g:[.08,.28],d:[-.10,-.22]},
  juge:{U:V(-.72,.62,.3),F:V(-.2,1,.1),W:V(.1,1,.15),u:V(.72,.62,.3),f:V(.2,1,.1),lean:-.26,head:.36,bas:.02,g:[.12,.16],d:[-.12,-.16]},
  juge2:{U:V(-.45,-.35,.85),F:V(-.1,-.65,.75),W:V(0,-.55,.85),u:V(.45,-.35,.85),f:V(.1,-.65,.75),lean:.52,head:-.34,bas:.22,pz:.08,g:[.14,.36],d:[-.14,-.34]},
  plante:{U:V(-.25,-.25,.95),F:V(-.05,-.2,1),W:V(0,1,.08),u:V(.8,-.1,.3),f:V(.7,.4,.5),lean:.28,bas:.20,pz:.12,g:[.10,.46],d:[-.14,-.40]}},
 D={reine:{...A,
   repos:{U:V(-.72,-.66,.26),F:V(-.34,.42,.84),W:V(.98,.07,.18),u:V(.36,-.92,.04),f:V(.22,-.92,.34),lean:-.06,twist:.16,hy:-.28,hr:.13,roll:-.17,ht:.13,head:.05,yaw:.16,bas:.055,px:.10,g:[.03,-.05],d:[-.13,.30]},
   repos2:{U:V(-.74,-.62,.30),F:V(-.38,.50,.78),W:V(.99,-.05,.10),u:V(.46,-.86,-.04),f:V(.30,-.80,.52),lean:-.03,twist:-.12,hy:.22,hr:-.11,roll:.14,ht:-.12,head:.02,yaw:-.16,bas:.055,px:-.09,g:[.12,.26],d:[-.03,-.06]},
   marche:{U:V(-.74,-.62,.10),F:V(-.40,.30,.86),W:V(.93,.05,.34),u:V(.52,-.80,-.30),f:V(.42,-.86,.20),lean:.22,twist:.08,head:-.08,bas:.05}},
  chemins:{...A,
   repos:{U:V(-.50,-.78,.36),F:V(-.42,-.62,.66),W:V(-.52,-.76,.38),u:V(.34,-.93,-.08),f:V(.10,-.92,.36),lean:.14,twist:.22,hy:.26,hr:-.11,roll:.13,ht:-.10,head:-.08,yaw:-.22,bas:.07,px:-.09,g:[.08,.32],d:[-.05,-.08]},
   marche:{U:V(-.52,-.80,-.10),F:V(-.30,-.50,.81),W:V(.10,-.26,.96),u:V(.38,-.88,-.28),f:V(.18,-.86,.46),lean:.34,twist:.10,head:-.22,bas:.10},
   plante:{...A.plante,W:V(.05,-1,.12)}},
  foyer:{...A,arme:{...C.arme,W:V(-.2,.5,-.8)},glas:{...C.glas},glasS:{...C.glasS},
   repos:{U:V(-.60,-.78,.16),F:V(-.52,-.62,.58),u:V(.50,-.85,.06),f:V(.34,-.88,.32),lean:.04,twist:-.22,hy:-.08,hr:-.09,roll:.11,ht:.12,head:-.10,yaw:.12,bas:.045,px:-.075,g:[.05,.07],d:[-.05,-.06]}},
  moissons:{...A,repos:{U:V(-.66,-.70,.10),F:V(-.55,-.62,.56),W:V(-.42,-.30,.85),u:V(.66,-.66,-.10),f:V(.58,-.68,.45),w2:V(.55,-.45,.70),lean:.48,twist:-.24,hy:-.30,hr:.08,roll:-.12,ht:.16,head:-.44,yaw:.26,bas:.24,pz:.05,px:.04,g:[.18,.36],d:[-.18,-.30]},
   marche:{U:V(-.70,-.55,-.45),F:V(-.62,-.62,-.10),W:V(-.45,-.25,-.85),u:V(.70,-.55,-.45),f:V(.62,-.62,-.10),w2:V(.45,-.25,-.85),lean:.62,head:-.50,bas:.20},
   arme:{U:V(-.9,.15,-.35),F:V(-.4,.6,-.6),W:V(-.3,.5,-.8),u:V(.9,.15,-.35),f:V(.4,.6,-.6),w2:V(.3,.5,-.8),lean:.20,twist:-.55,hy:-.25,head:-.10,yaw:.45,bas:.26,pz:-.10,g:[.14,.36],d:[-.22,-.36]},
   fauche:{U:V(.2,-.35,1),F:V(.65,-.25,.7),W:V(.95,-.1,.35),u:V(-.1,-.4,1),f:V(-.6,-.35,.7),w2:V(-.95,-.1,.35),lean:.72,twist:.50,hy:.20,head:-.44,yaw:-.3,bas:.34,pz:.28,g:[.12,.68],d:[-.16,-.62]},
   faucheS:{U:V(.45,-.45,.80),F:V(.85,-.30,.30),W:V(.92,-.05,-.40),u:V(-.35,-.50,.80),f:V(-.80,-.40,.30),w2:V(-.92,-.05,-.40),lean:.66,twist:.62,hy:.25,head:-.40,yaw:-.35,bas:.32,pz:.26,g:[.12,.68],d:[-.16,-.62]},
   fauche2:{U:V(-.95,-.2,.35),F:V(-.75,-.1,.7),W:V(-.98,0,.15),u:V(.95,-.2,.35),f:V(.75,-.1,.7),w2:V(.98,0,.15),lean:.52,twist:-.62,hy:-.25,head:-.26,yaw:.4,bas:.36,pz:.22,g:[.20,.60],d:[-.24,-.50]},
   saut:{U:V(-.8,.7,.1),F:V(-.4,.9,-.2),W:V(-.2,.6,-.8),u:V(.8,.7,.1),f:V(.4,.9,-.2),w2:V(.2,.6,-.8),lean:.50,head:-.25,bas:.0,g:[.14,.45],d:[-.14,-.40]},
   tourne:{U:V(-1,-.1,-.1),F:V(-.9,0,-.35),W:V(-.75,0,-.65),u:V(1,-.1,.1),f:V(.9,0,.35),w2:V(.75,0,.65),lean:.24,twist:-1.2,hy:-.4,yaw:.8,bas:.30,g:[.24,.34],d:[-.24,-.34]},
   tourne2:{U:V(-.8,-.2,.6),F:V(-.5,-.1,.9),W:V(.3,0,.95),u:V(.8,-.2,-.6),f:V(.5,-.1,-.9),w2:V(-.3,0,-.95),lean:.30,twist:1.2,hy:.4,yaw:-.6,bas:.32,g:[.26,.40],d:[-.26,-.40]}},
  couchant:{...A,
   repos:{U:V(-.52,-.80,.06),F:V(-.42,-.72,.55),W:V(-.36,-.62,.70),u:V(.34,-.93,-.06),f:V(.24,-.94,.22),w2:V(.46,-.72,.52),lean:.06,twist:.20,hy:-.10,hr:.12,roll:-.15,ht:.10,head:-.04,yaw:.28,bas:.06,px:.07,g:[.05,.08],d:[-.10,.16]},
   repos2:{U:V(-.46,-.86,.16),F:V(-.30,-.60,.74),W:V(-.12,-.30,.94),u:V(.42,-.90,-.10),f:V(.30,-.90,.28),w2:V(.52,-.74,.42),lean:.10,twist:.16,hy:.18,hr:-.10,roll:.12,ht:-.10,head:-.08,yaw:-.18,bas:.07,px:-.06,g:[.07,.02],d:[-.06,.14]},
   marche:{U:V(-.52,-.66,-.55),F:V(-.42,-.62,-.66),W:V(-.30,-.34,-.89),u:V(.52,-.66,-.55),f:V(.42,-.62,-.66),w2:V(.30,-.34,-.89),lean:.56,head:-.46,bas:.16},
   ombre:{U:V(-.40,-.62,.52),F:V(.42,-.30,.86),W:V(.80,-.10,.58),u:V(.40,-.62,.52),f:V(-.42,-.30,.86),w2:V(-.80,-.10,.58),lean:.62,twist:-.20,head:-.44,yaw:.18,bas:.30,g:[.14,.34],d:[-.16,-.28]},
   vise:{U:V(-.45,.45,-.55),F:V(-.10,.90,-.40),W:V(.05,.55,-.83),u:V(.30,-.35,.90),f:V(.05,-.10,1),w2:V(.50,-.40,.75),lean:-.08,twist:-.85,hy:-.36,head:0,yaw:.72,bas:.16,pz:-.08,g:[.08,.38],d:[-.18,-.34]},
   jette:{U:V(.10,-.10,1),F:V(.22,-.10,.98),W:V(.30,-.12,.95),u:V(.66,-.60,-.45),f:V(.50,-.55,-.66),w2:V(.45,-.30,-.85),lean:.50,twist:.72,hy:.32,head:-.28,yaw:-.58,bas:.24,pz:.24,g:[.08,.62],d:[-.12,-.60]},
   jetteS:{U:V(.48,-.42,.76),F:V(.70,-.48,.52),W:V(.80,-.42,.42),u:V(.70,-.62,-.40),f:V(.52,-.60,-.60),w2:V(.48,-.38,-.78),lean:.42,twist:.88,hy:.36,head:-.20,yaw:-.66,bas:.22,pz:.20,g:[.08,.60],d:[-.12,-.58]},
   viseG:{u:V(.45,.45,-.55),f:V(.10,.90,-.40),w2:V(-.05,.55,-.83),U:V(-.30,-.35,.90),F:V(-.05,-.10,1),W:V(-.50,-.40,.75),lean:-.08,twist:.85,hy:.36,head:0,yaw:-.72,bas:.16,pz:-.08,g:[.18,-.34],d:[-.08,.38]},
   jetteG:{u:V(-.10,-.10,1),f:V(-.22,-.10,.98),w2:V(-.30,-.12,.95),U:V(-.66,-.60,-.45),F:V(-.50,-.55,-.66),W:V(-.45,-.30,-.85),lean:.50,twist:-.72,hy:-.32,head:-.28,yaw:.58,bas:.24,pz:.24,g:[.12,-.60],d:[-.08,.62]},
   jetteGS:{u:V(-.48,-.42,.76),f:V(-.70,-.48,.52),w2:V(-.80,-.42,.42),U:V(-.70,-.62,-.40),F:V(-.52,-.60,-.60),W:V(-.48,-.38,-.78),lean:.42,twist:-.88,hy:-.36,head:-.20,yaw:.66,bas:.22,pz:.20,g:[.12,-.58],d:[-.08,.60]},
   ouvre:{U:V(-.92,.10,.38),F:V(-.86,.42,.30),W:V(-.80,.55,.22),u:V(.92,.10,.38),f:V(.86,.42,.30),w2:V(.80,.55,.22),lean:-.24,head:.20,bas:.10,pz:-.05,g:[.16,.30],d:[-.16,-.24]},
   rappelle:{U:V(-.30,-.40,.86),F:V(.72,-.10,.68),W:V(.88,.34,-.30),u:V(.30,-.40,.86),f:V(-.72,-.10,.68),w2:V(-.88,.34,-.30),lean:.42,head:-.34,bas:.24,pz:.08,g:[.18,.38],d:[-.18,-.34]},
   eclat:{U:V(-.35,-.20,-.92),F:V(-.24,-.10,-.96),W:V(-.18,.04,-.98),u:V(.18,.10,.98),f:V(.05,.12,.99),w2:V(.0,.10,.99),lean:1.12,twist:.30,head:-.86,bas:.26,pz:.20,g:[.05,.34],d:[-.06,-.92]},
   eclipse:{U:V(-.40,-.30,.86),F:V(.66,.20,.72),W:V(.90,.30,.30),u:V(.40,-.30,.86),f:V(-.66,.20,.72),w2:V(-.90,.30,.30),lean:.50,head:-.30,bas:.38,g:[.16,.30],d:[-.18,-.26]},
   zenith:{U:V(-.18,.96,.22),F:V(.05,1,.02),W:V(.04,1,-.04),u:V(.70,-.40,.55),f:V(.55,-.20,.80),w2:V(.60,-.30,.74),lean:-.22,twist:-.16,head:.40,bas:.0,g:[.10,.18],d:[-.12,-.20]},
   abat:{U:V(-.05,-.20,.98),F:V(.10,-.60,.80),W:V(.08,-.50,.86),u:V(.75,-.40,-.50),f:V(.60,-.30,-.74),w2:V(.55,-.10,-.82),lean:.66,twist:.34,hy:.16,head:-.40,yaw:-.2,bas:.36,pz:.18,g:[.12,.60],d:[-.16,-.52]}},
  dandy:{...A,
   repos:{U:V(-.40,-.90,.06),F:V(-.22,-.66,.72),W:V(-.14,-.42,.90),u:V(.36,-.92,-.04),f:V(.26,-.92,.28),w2:V(.24,-.90,.36),lean:.05,twist:.18,hy:-.12,hr:.12,roll:-.14,ht:.12,head:-.10,yaw:.22,bas:.05,px:.07,g:[.05,.10],d:[-.10,.14]},
   repos2:{U:V(-.38,-.92,-.02),F:V(-.26,-.90,.34),W:V(-.22,-.86,.44),u:V(.42,-.88,.08),f:V(.20,-.62,.76),w2:V(.12,-.38,.92),lean:.09,twist:-.16,hy:.14,hr:-.11,roll:.12,ht:-.10,head:-.12,yaw:-.18,bas:.06,px:-.06,g:[.08,.08],d:[-.06,.14]},
   marche:{U:V(-.50,-.76,-.40),F:V(-.34,-.70,.60),W:V(-.22,-.52,.82),u:V(.50,-.76,-.40),f:V(.34,-.70,.60),w2:V(.22,-.52,.82),lean:.40,head:-.32,bas:.12},
   pointe:{U:V(-.26,-.40,.88),F:V(-.02,-.02,1),W:V(.02,.02,1),u:V(.26,-.40,.88),f:V(.02,-.02,1),w2:V(-.02,.02,1),lean:.10,head:-.10,bas:.12,g:[.08,.34],d:[-.14,-.28]},
   tireD:{U:V(-.10,-.10,1),F:V(.05,.04,1),W:V(.05,.02,1),u:V(.42,-.72,.42),f:V(.10,-.18,.96),w2:V(.03,.10,.98),lean:.14,twist:.30,hy:.14,head:-.10,yaw:-.28,bas:.13,pz:.05,g:[.06,.32],d:[-.14,-.34]},
   tireDS:{U:V(-.20,-.14,.96),F:V(-.02,.42,.90),W:V(-.02,.66,.74),u:V(.34,-.50,.70),f:V(.06,-.05,1),w2:V(.0,.06,1),lean:.04,twist:.12,hy:.08,head:-.06,yaw:-.12,bas:.12,g:[.06,.32],d:[-.14,-.34]},
   croise:{U:V(-.30,-.62,.62),F:V(.46,-.10,.88),W:V(.30,.0,.95),u:V(.30,-.62,.62),f:V(-.46,-.02,.88),w2:V(-.30,.08,.95),lean:.22,head:-.16,bas:.22,pz:-.04,g:[.16,.34],d:[-.18,-.32]},
   decharge:{U:V(-.38,-.18,.90),F:V(-.16,-.02,.98),W:V(-.14,.02,.98),u:V(.38,-.18,.90),f:V(.16,-.02,.98),w2:V(.14,.02,.98),lean:.34,head:-.26,bas:.26,pz:.10,g:[.16,.44],d:[-.18,-.42]},
   dechargeS:{U:V(-.62,-.05,.70),F:V(-.34,.52,.78),W:V(-.28,.74,.62),u:V(.62,-.05,.70),f:V(.34,.52,.78),w2:V(.28,.74,.62),lean:-.06,head:.0,bas:.20,pz:-.06,g:[.16,.42],d:[-.18,-.42]},
   plonge:{U:V(-.20,.62,.76),F:V(-.04,.72,.70),W:V(.0,.78,.62),u:V(.20,.62,.76),f:V(.04,.72,.70),w2:V(.0,.78,.62),lean:1.20,twist:.18,head:-.78,bas:.34,pz:.16,g:[.10,-.62],d:[-.12,-.95]},
   suspend:{U:V(-.86,-.46,.18),F:V(-.80,-.20,.50),W:V(-.70,.10,.66),u:V(.86,-.46,.18),f:V(.80,-.20,.50),w2:V(.70,.10,.66),lean:-.14,head:.24,bas:.04,g:[.14,.16],d:[-.14,-.12]},
   epaule:{U:V(-.24,-.04,.97),F:V(.10,.06,.99),W:V(.10,.0,.99),u:V(.16,-.34,.92),f:V(-.42,.18,.88),w2:V(-.55,-.10,.80),lean:.06,twist:-.30,hy:-.24,head:-.14,yaw:.36,bas:.20,pz:-.06,g:[.08,.44],d:[-.20,-.40]},
   verdict:{U:V(-.12,-.02,1),F:V(.06,.06,1),W:V(.04,.02,1),u:V(.60,-.70,-.20),f:V(.52,-.62,.20),w2:V(.50,-.70,.30),lean:.16,twist:.26,hy:.10,head:-.16,yaw:-.20,bas:.22,pz:.04,g:[.08,.46],d:[-.20,-.42]},
   verdictS:{U:V(-.30,.30,.90),F:V(-.12,.86,.48),W:V(-.10,.96,.20),u:V(.60,-.70,-.10),f:V(.46,-.62,.34),w2:V(.42,-.66,.44),lean:-.14,twist:-.10,head:-.02,yaw:.06,bas:.20,pz:-.08,g:[.08,.44],d:[-.20,-.44]},
   gagne:{U:V(-.40,-.88,.10),F:V(-.05,.62,.78),W:V(.10,.96,.10),u:V(.60,-.76,.05),f:V(-.10,-.72,.62),w2:V(-.10,-.95,.20),lean:-.06,head:-.16,yaw:.2,bas:.03,px:.06,g:[.08,.06],d:[-.12,.12]}},
  /* Colosse : les mains suivent la masse. m = main droite depuis le milieu des épaules, p = angle du manche (0 tête au sol, 1.57 devant, 3.14 en l'air, plus = dans le dos), q = de côté,
     s = où la main tient le manche depuis la tête, sol = tête posée, dx = deuxième main (ec = écart), po = pouce vers la tête (coup) ou vers le bout (bâton) */
  colosse:{
   repos:{m:V(-.80,-.74,.60),p:.05,q:-.10,s:1.3,sol:1,u:V(.24,-.95,.02),f:V(.06,-.95,.28),lean:.09,twist:.14,hy:.18,hr:-.06,roll:.07,ht:-.06,head:-.06,yaw:-.10,bas:.05,px:-.04,g:[.13,.20],d:[-.10,-.10]},
   repos2:{m:V(-.80,-.70,.62),p:.08,q:-.14,s:1.3,sol:1,u:V(.28,-.94,.10),f:V(.06,-.93,.36),lean:.13,twist:-.08,hy:-.12,hr:.06,roll:-.06,ht:.08,head:-.10,yaw:.16,bas:.08,px:.05,g:[.13,.20],d:[-.10,-.10]},
   marche:{m:V(-.62,-.25,.72),p:3.90,q:.02,s:2.0,po:1,u:V(.34,-.92,.0),f:V(.16,-.90,.42),lean:.22,twist:-.05,head:-.14,bas:.08},
   arme:{m:V(-.62,.02,.48),p:3.66,q:-.22,s:1.65,po:1,dx:1,ec:.62,u:V(.20,-.40,.90),f:V(-.55,.30,.75),lean:-.10,twist:-.34,hy:-.26,roll:-.05,head:.04,yaw:.30,bas:.17,px:-.05,pz:-.12,g:[.14,.36],d:[-.20,-.34]},
   frappe:{m:V(-.62,-.86,.76),p:1.25,q:.08,s:1.92,po:1,dx:1,ec:.52,u:V(.10,-.60,.80),f:V(-.30,-.60,.74),lean:.44,twist:.16,hy:.16,roll:.04,head:-.28,yaw:-.12,bas:.27,pz:.18,g:[.16,.60],d:[-.18,-.58]},
   frappeS:{m:V(-.62,-.90,.72),p:1.20,q:.08,s:1.90,po:1,dx:1,ec:.52,u:V(.10,-.62,.78),f:V(-.30,-.64,.70),lean:.38,twist:.20,hy:.18,roll:.04,head:-.24,yaw:-.14,bas:.24,pz:.16,g:[.16,.58],d:[-.18,-.56]},
   charge:{m:V(-.86,-.98,-.22),p:-1.18,q:.12,s:1.95,u:V(.30,-.38,.86),f:V(-.72,.10,.62),lean:.62,twist:-.40,head:-.42,yaw:.34,bas:.16,g:[.03,.05],d:[-.03,-.05]},
   leve:{m:V(-.42,.22,.52),p:3.50,q:-.05,s:1.65,po:1,dx:1,ec:.62,u:V(.34,-.10,.90),f:V(-.30,.50,.80),lean:-.22,head:.22,bas:.06,g:[.18,.22],d:[-.18,-.22]},
   glas:{m:V(-.62,-.86,.76),p:1.02,q:.26,s:2.15,po:1,dx:1,ec:.52,u:V(.08,-.34,.94),f:V(-.24,-.50,.83),lean:.54,head:-.36,bas:.42,pz:.02,g:[.26,.42],d:[-.26,-.36]},
   glasS:{m:V(-.62,-.90,.72),p:.98,q:.26,s:2.10,po:1,dx:1,ec:.52,u:V(.08,-.42,.90),f:V(-.22,-.56,.80),lean:.46,head:-.28,bas:.36,pz:.02,g:[.26,.42],d:[-.26,-.36]},
   lance:{m:V(-.84,-.76,.40),p:.02,q:-.30,s:1.3,sol:1,u:V(.10,-.10,1),f:V(-.04,.03,1),lean:.28,twist:-.60,hy:-.28,head:-.16,yaw:.56,bas:.20,pz:.16,g:[.08,.54],d:[-.20,-.48]},
   pose:{m:V(-.82,-.70,.56),p:.04,q:-.15,s:1.3,sol:1,u:V(.30,-.45,.84),f:V(-.02,.40,.92),lean:-.02,twist:-.32,hy:-.16,head:.08,yaw:.28,bas:.08,g:[.13,.30],d:[-.14,-.22]},
   gagne:{m:V(-.84,.42,.40),p:3.08,q:-.10,s:1.30,po:1,u:V(.50,-.80,.10),f:V(-.10,-.70,.60),lean:-.14,twist:-.12,head:.26,bas:.03,px:-.05,g:[.16,.10],d:[-.14,-.12]},
   sonne:{m:V(-.34,-.62,.74),p:.10,q:-.10,s:1.2,sol:1,dx:1,ec:.40,u:V(.28,-.94,.16),f:V(.10,-.92,.36),lean:.44,twist:.06,roll:.08,head:-.40,yaw:.15,bas:.20,g:[.14,.10],d:[-.14,-.18]},
   mort:{m:V(-1.0,-.35,-.42),p:.0,q:-.15,s:1.3,u:V(.45,-.85,.28),f:V(.10,-.70,.70),lean:1.0,twist:.18,roll:.12,head:-.55,yaw:.1,bas:.74,g:[.06,.10],d:[-.06,-.10]}}};
 /* Dandy tire de la main gauche comme de la droite : même posture en miroir */
 {const m=v=>[-v[0],v[1],v[2]],Q=D.dandy;for(const k of['','S']){const p=Q['tireD'+k];Q['tireG'+k]={...p,U:m(p.u),F:m(p.f),W:m(p.w2),u:m(p.U),f:m(p.F),w2:m(p.W),twist:-p.twist,hy:-p.hy,yaw:-p.yaw,g:[-p.d[0],p.d[1]],d:[-p.g[0],p.g[1]]}}}return D})();
const LUMI={colosse:[1.5,1.43,1.34],reine:[1.1,1.12,1.1],moissons:[1.5,1.4,1.32],chemins:[.84,.83,.81],foyer:[1.22,1.18,1.2]};
const geoD={};
/* trois paliers francs : clair, ombre teintée, noir d'encre ; un filet de lumière pâle sur les bords éclairés */
const CELG=`{vec3 a2=texture2D(c2T,vMapUv).rgb,Ng=normalize(vNormal)*(gl_FrontFacing?1.:-1.),Nc=normalize(mix(Ng,N_,.45));
    vec3 Kc=normalize((viewMatrix*vec4(-.76,.50,.42,0.)).xyz);float nl=dot(Nc,Kc),aw=max(fwidth(nl)*.7,.012),cl1=smoothstep(.36-aw,.36+aw,nl),cl2=smoothstep(-.12-aw,-.12+aw,nl);
    float mx=max(a2.r,max(a2.g,a2.b)),sa2=(mx-min(a2.r,min(a2.g,a2.b)))/max(mx,.001),vif=smoothstep(.35,.7,sa2)*smoothstep(.10,.30,mx),pale=smoothstep(.35,.6,mx)*(1.-vif);
    vec3 om=mix(vec3(.16,.14,.20),vec3(.56,.40,.50),vif);om=mix(om,vec3(.40,.44,.46),pale);vec3 no=mix(vec3(.05,.045,.07),vec3(.20,.085,.06),vif);no=mix(no,vec3(.14,.14,.16),pale);
    om=mix(sqrt(om),om,cM_);no=mix(om,no,cM_);
    a2*=mix(vec3(1.),vec3(1.04,.93,1.),vif);vec3 dc=a2*mix(mix(no,om,cl2),vec3(1.),cl1);
    float bo=1.-clamp(dot(Nc,V_),0.,1.),fi=smoothstep(.62,.66,bo)*smoothstep(.30,.36,nl);dc=mix(dc,mix(a2*1.5+vec3(.05,.055,.035),vec3(.78,.80,.50),.35+.3*vif),fi*.75);
    float ec_=pow(max(0.,dot(Nc,normalize(Kc+V_))),40.);dc+=me*smoothstep(.45,.5,ec_)*(a2*1.2+.06);
    outgoingLight=mix(outgoingLight,dc*.69,cT_);}`;
function donnees(id){if(geoD[id])return geoD[id];const D=window.DIEUX[id],q=dec(D.p,Uint16Array),p=new Float32Array(D.n*3);for(let i=0;i<D.n;i++)for(let k=0;k<3;k++)p[i*3+k]=D.mn[k]+q[i*4+k]/65535*D.sz[k];
  const g=new THREE.BufferGeometry(),B_=(a,n,z)=>new THREE.BufferAttribute(a,n,z);g.setAttribute('position',B_(p,3));g.setAttribute('normal',B_(dec(D.nr,Int8Array),4,true));g.setAttribute('uv',B_(dec(D.uv,Uint16Array),2,true));g.setAttribute('skinIndex',B_(dec(D.si,Uint8Array),4));g.setAttribute('skinWeight',B_(dec(D.sw,Uint8Array),4,true));g.setIndex(B_(dec(D.i,D.n<65536?Uint16Array:Uint32Array),1));
  if(D.so)g.setAttribute('sou',B_(dec(D.so,Uint8Array),4,true));return geoD[id]={g,sou:!!D.so,c:loadT(D.c,true),cel:!!D.cel,n:loadT(D.n_),r:loadT(D.r),os:D.os,v2:D.v===2,prise:!!D.prise,ch:!!D.ch}}
/* reflets : une nef sombre, un vitrail chaud d'un côté, le ciel froid de l'autre, des feux en bas */
const envT=(()=>{const s=new THREE.Scene(),b=(c,i,x,y,z,w,h,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:C3(c).multiplyScalar(i)}));m.position.set(x,y,z);s.add(m)};s.background=C3(0x0b0d11);b(0xffd9a0,9,-7,7,-4,3,6,5);b(0xffc27a,5,-3,9,3,3,1,2);b(0x7fa8d8,2.2,8,5,-3,1,9,9);b(0x9db8d8,1.1,0,11,0,10,.5,8);b(0xff7a2a,4,5,-3,7,5,1.2,1.2);b(0xff6a1a,3,-6,-3,6,4,1,1);b(0x1a1410,1,0,-6,0,20,.5,20);const g=new THREE.PMREMGenerator(ren),t=g.fromScene(s,.03).texture;g.dispose();return t})();
/* rendu dessiné : aplats, couleurs vives et contour noir. t : part du dessin, ma : dureté des ombres, tr : trait en pixels pour un écran de 1080 */
const CEL={t:{value:1},ma:{value:1},tr:{value:2.8},vp:{value:new THREE.Vector2(1920,1080)}};window.CEL=CEL;
function modele(id){const D=donnees(id),K=DIEUX[id],U={fl:{value:C3(0)},br:{value:1},eT:{value:D.r},ec:{value:new THREE.Vector3(...K.em)},tt:T0,lag:{value:new THREE.Vector3()},vent:{value:1},c2T:{value:D.c},cT_:CEL.t,cM_:CEL.ma},m=new THREE.MeshStandardMaterial({map:D.c,normalMap:D.n,roughnessMap:D.r,metalnessMap:D.r,roughness:.92,metalness:1,side:THREE.DoubleSide,envMap:envT,envMapIntensity:.9});if(D.v2)m.color.setScalar(1.10);else m.color.setRGB(...LUMI[id]);m.normalScale.set(.95,.95);if(D.ch){m.alphaTest=.38;m.alphaToCoverage=false}
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);soleil(s);{const h=D.os.find(b=>b[0]==='tete')[2][1];s.vertexShader='varying float vHy;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHy=position.y/'+h.toFixed(3)+';')}if(D.sou)s.vertexShader='attribute vec4 sou;uniform vec3 lag;uniform float tt,vent;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat so=sou.x*sou.x;transformed+=lag*so;transformed.x+=so*vent*(.045*sin(tt*2.1+position.y*4.+position.z*3.)+.02*sin(tt*4.7+position.y*9.));transformed.z+=so*vent*.05*sin(tt*1.7+position.x*5.+position.y*3.);');
    s.fragmentShader=(D.cel?'uniform sampler2D c2T;uniform float cT_,cM_;\n':'')+'varying float vHy;uniform vec3 fl,ec;uniform float br;uniform sampler2D eT;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 N_=normal,V_=normalize(vViewPosition),K_=normalize((viewMatrix*vec4(-.62,.60,.50,0.)).xyz),F_=normalize((viewMatrix*vec4(.75,.25,-.6,0.)).xyz);
    vec3 alb=diffuseColor.rgb;float me=metalnessFactor,hl=clamp(dot(N_,K_),0.,1.),wr=clamp(dot(N_,K_)*.5+.5,0.,1.);
    `+(D.v2?`outgoingLight=outgoingLight*.58+alb*(1.-me*.6)*(vec3(1.18,1.0,.78)*hl*.72+`+(D.prise||D.ch?`mix(vec3(.34,.42,.56),vec3(.52,.43,.37),smoothstep(.06,.34,(alb.r-alb.b)/max(alb.r,.02)))`:`vec3(.34,.42,.56)`)+`*wr*.75);`:`outgoingLight=outgoingLight*.62+alb*(1.-me*.75)*(vec3(1.25,1.02,.74)*hl*1.15+vec3(.20,.26,.36)*wr*.55);`)+`
    float ri=pow(1.-clamp(dot(N_,V_),0.,1.),3.)*smoothstep(-.1,.7,dot(N_,F_));outgoingLight+=(alb*1.6+vec3(.05))*vec3(.62,.82,1.15)*ri*`+(D.prise?'.45':'1.5')+`;
    float sp=pow(max(0.,dot(N_,normalize(K_+V_))),mix(60.,9.,roughnessFactor));outgoingLight+=mix(vec3(.10),alb*2.2,me)*sp*(1.-roughnessFactor*.72)*vec3(1.3,1.05,.75);
    {float l=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=mix(vec3(l),outgoingLight,`+(D.v2?'1.16-.44*me':'1.16')+`);`+(D.v2?'outgoingLight*=mix(vec3(1.),vec3(.96,.82,.80),me);':'')+`outgoingLight*=mix(`+(D.v2?'.86,1.08':'.62,1.18')+`,smoothstep(.0,.42,l));}
    /* peinture : clair en haut, sombre et froid en bas ; arêtes éclaircies, creux assombris */
    float hg=smoothstep(.02,1.05,vHy);`+(D.v2?`outgoingLight*=mix(vec3(.60,.63,.74),vec3(1.12,1.07,1.0),hg);`:`outgoingLight*=mix(vec3(.40,.44,.56),vec3(1.10,1.05,.98),hg);
    vec3 dx_=dFdx(normalize(vNormal)),dy_=dFdy(normalize(vNormal));float px=max(length(dFdx(vViewPosition)),1e-5),cv=clamp((dx_.x+dy_.y)/px*.035,-1.,1.);outgoingLight+=(alb*1.5+outgoingLight*.5)*max(cv,0.)*.75*mix(.5,1.,hg);outgoingLight*=1.-.45*max(-cv,0.);`)+`
    `+(D.prise?`{float l=dot(outgoingLight,vec3(.3,.55,.15)),w_=smoothstep(.55,.85,(alb.r-alb.b)/max(alb.r,.02));outgoingLight=mix(vec3(l),outgoingLight,mix(.86,.76,w_))*mix(vec3(1.28,1.26,1.24),vec3(.58,.545,.56),w_);}`:``)+`
    `+(D.cel?CELG:'')+`
    outgoingLight+=fl;float e_=smoothstep(.16,.95,texture2D(eT,vMapUv).r);e_*=e_;`+(D.v2?`outgoingLight*=1.-.8*e_;outgoingLight+=(ec*e_+vec3(.06)*e_*e_*e_)*1.7*br;`:`outgoingLight+=(ec*e_+vec3(.35)*e_*e_*e_)*2.1*br;`)+`
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'dieu'+id;
  const M=new THREE.SkinnedMesh(D.g,m),N={},T={},R={},par={},bones=D.os.map(([n,pa,h,t])=>{const b=new THREE.Bone();N[n]=b;T[n]=h;par[n]=pa;R[n]=new THREE.Vector3(t[0]-h[0],t[1]-h[1],t[2]-h[2]).normalize();const o=pa?T[pa]:[0,0,0];b.position.set(h[0]-o[0],h[1]-o[1],h[2]-o[2]);(pa?N[pa]:M).add(b);return b});
  M.updateMatrixWorld(true);M.bind(new THREE.Skeleton(bones));M.castShadow=M.receiveShadow=true;M.frustumCulled=false;
  if(D.cel){const mc=new THREE.MeshBasicMaterial({color:0x08060a,side:THREE.BackSide,fog:false});mc.onBeforeCompile=s=>{Object.assign(s.uniforms,{lag:U.lag,vent:U.vent,tt:T0,cTr:CEL.tr,cVp:CEL.vp,cT_:CEL.t});
    s.vertexShader='uniform float cTr,cT_,tt,vent;uniform vec2 cVp;uniform vec3 lag;attribute vec4 sou;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat so=sou.x*sou.x;transformed+=lag*so;transformed.x+=so*vent*(.045*sin(tt*2.1+position.y*4.+position.z*3.)+.02*sin(tt*4.7+position.y*9.));transformed.z+=so*vent*.05*sin(tt*1.7+position.x*5.+position.y*3.);')
     .replace('#include <project_vertex>',`#include <project_vertex>
     {vec3 nO=normal;mat4 bm=bindMatrixInverse*(skinWeight.x*getBoneMatrix(skinIndex.x)+skinWeight.y*getBoneMatrix(skinIndex.y)+skinWeight.z*getBoneMatrix(skinIndex.z)+skinWeight.w*getBoneMatrix(skinIndex.w))*bindMatrix;
     vec3 nV=normalize(normalMatrix*mat3(bm)*nO);vec2 nC=(projectionMatrix*vec4(nV,0.)).xy*vec2(cVp.x/cVp.y,1.);nC=nC/max(length(nC),1e-4)*smoothstep(0.,.35,length(nV.xy));
     gl_Position.xy+=nC*vec2(cVp.y/cVp.x,1.)*cTr*2./1080.*gl_Position.w;gl_Position.z+=.0014*gl_Position.w;if(cT_<.01)gl_Position=vec4(2.,2.,2.,1.);}`)};mc.customProgramCacheKey=()=>'trait';
   const C=new THREE.SkinnedMesh(D.g,mc);C.bind(M.skeleton,M.bindMatrix);C.frustumCulled=false;C.castShadow=C.receiveShadow=false;C.onBeforeRender=r=>r.getDrawingBufferSize(CEL.vp.value);M.add(C)}
  const a3=n=>R[n].toArray(),base={U:a3('bras.D'),F:a3('avantbras.D'),W:a3('arme'),u:a3('bras.G'),f:a3('avantbras.G'),w2:N.arme2?a3('arme2'):[0,0,1],lean:.05,twist:0,roll:0,head:0,yaw:0,bas:.03,hy:0,hr:0,ht:0,px:0,pz:0,g:[.03,.05],d:[-.03,-.05],m:[-.8,-.7,.6],p:0,q:0,s:1.3,sol:0,dx:0,ec:.6,po:0};
  const PO={};for(const k in POSES[id])PO[k]={...base,...POSES[id][k]};Object.assign(base,PO.repos||{});PO.repos=base;for(const k in PO)if(k!=='repos'&&k!=='repos2')for(const n of['hr','ht','roll'])if(!(n in(POSES[id][k]||{})))PO[k][n]=0;
  const cur=JSON.parse(JSON.stringify(base)),st={ph:Math.random()*6,yaw:0,sg:1,amp:0,temps:Math.random()*15,br:1},W={},Q=()=>new THREE.Quaternion(),E=new THREE.Euler(),A=new THREE.Vector3(),q1=Q();for(const n in N)W[n]=Q();
  const eul=(n,x,y,z)=>{q1.setFromEuler(E.set(x,y,z,'YXZ'));N[n].quaternion.copy(q1);W[n].copy(par[n]?W[par[n]]:q1.set(0,0,0,1)).multiply(N[n].quaternion)};
  const ori=(n,v,ref)=>{A.set(v[0],v[1],v[2]).normalize();W[n].copy(W.torse).multiply(q1.setFromUnitVectors(ref||R[n],A));N[n].quaternion.copy(W[par[n]]).invert().multiply(W[n])};
  /* jambe : le pied va à sa place, le genou suit */
  const L1=N['tibia.G'].position.length(),L2=N['pied.G'].position.length(),vA=new THREE.Vector3(),vB=new THREE.Vector3(),vC=new THREE.Vector3(),vP=new THREE.Vector3(),vH=new THREE.Vector3(),qY=Q(),qF=Q();
  const os2=(n,v,q)=>{vC.copy(R[n]).applyQuaternion(q);W[n].setFromUnitVectors(vC,v).multiply(q);N[n].quaternion.copy(W[par[n]]).invert().multiply(W[n])};
  const hancheEn=n=>vH.set(T['cuisse.'+n][0]-T.bassin[0],T['cuisse.'+n][1]-T.bassin[1],T['cuisse.'+n][2]-T.bassin[2]).applyQuaternion(W.bassin).add(N.bassin.position);
  const pose=(n,x,y,z,ye,pi)=>{const k=n==='G'?1:-1;hancheEn(n);vA.set(x,y,z).sub(vH);const d=clamp(vA.length(),.25*(L1+L2),(L1+L2)*.998);vA.normalize();qY.setFromAxisAngle(vC.set(0,1,0),ye);vP.set(k*.16,.0,id==='moissons'?-1:1).applyQuaternion(qY);vP.addScaledVector(vA,-vP.dot(vA)).normalize();const c=clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1),s_=Math.sqrt(1-c*c);vB.copy(vA).multiplyScalar(c).addScaledVector(vP,s_).normalize();const kx=vB.x*L1,ky=vB.y*L1,kz=vB.z*L1;vP.set(vA.x*d-kx,vA.y*d-ky,vA.z*d-kz).normalize();os2('cuisse.'+n,vB,qY);os2('tibia.'+n,vP,qY);qF.setFromEuler(E.set(pi,ye,0,'YXZ'));N['pied.'+n].quaternion.copy(W['tibia.'+n]).invert().multiply(qF)};
  const leg=Math.max(.7,T['cuisse.G'][1]-T['pied.G'][1]),gl=K.glisse||id==='foyer',cyc=gl?2.7:3.1,PT=id==='foyer'?.5:1; /* petits pas sous la robe */
  const vit={};for(const k in cur)vit[k]=typeof cur[k]==='number'?0:cur[k].map(()=>0);const L_={lx:0,lz:0,ly:0,vx:0,vz:0,vy:0,fa:null,vr:0,ac:0,fw:0,rx:0,rz:0,rvx:0,rvz:0,pas:0,tr:0},MM=new THREE.Matrix4(),pa=new THREE.Vector3(),pb=new THREE.Vector3(),LG={colosse:1.12,reine:1.12,moissons:.88,chemins:1.32,foyer:1.0,couchant:1.02,dandy:.50}[id];let lames=null;
  const res=(x,v,t,k,z,h)=>{v+=((t-x)*k-v*2*z*Math.sqrt(k))*h;return[x+v*h,v]};
  const PRI=D.prise,V3=()=>new THREE.Vector3(),pW=V3(),fD=V3(),dM=V3(),hM=V3(),gM=V3(),gD=V3(),gP=V3(),sD=V3(),sG=V3(),sH=V3(),eL=V3(),qM=Q(),qV=Q(),qH=Q(),PG_=N.arme.position.clone(),MA={};
  if(PRI)for(const n of['D','G']){const h=R['main.'+n].clone(),g=new THREE.Vector3(0,0,-1),pg=PG_.clone();h.addScaledVector(g,-h.dot(g)).normalize();if(n==='G')pg.x=-pg.x;MA[n]={qB:Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(h,g,new THREE.Vector3().crossVectors(h,g))).invert(),pg,a1:N['avantbras.'+n].position.length(),a2:N['main.'+n].position.length(),co:[n==='D'?-.62:.62,-.75,-.30],r:Q(),sg:1,vu:0}}
  function anime(o,dt){const s=st,c=calm.matches,h=o.gT;s.temps+=dt;
    const v=hyp(o.vx,o.vz),sf=Math.sin(o.face),cf=Math.cos(o.face),fw=o.vx*sf+o.vz*cf,sd=o.vx*cf-o.vz*sf,mv_=Math.min(1,v/Math.max(1,cfg.speed)),long=o.geste==='glas'||o.geste==='juge2'||o.geste==='tourne2'?.62:.40;
    /* état -> posture, raideur du ressort, amortissement (moins de 1 : l'arme dépasse puis revient) */
    let nom='repos',K_=95,Z=.85;const fin_=PO[o.geste+'S']&&h>=.13?o.geste+'S':o.geste;if(o.dead){nom='mort';K_=60;Z=.7}else if(o.stun>0){nom='sonne';K_=130;Z=.55}else if(o.saut){nom='saut';K_=240;Z=.8}else if(o.dash){nom=o.geste;K_=520;Z=.8}else if(o.cast){nom=o.geste;K_=210;Z=.7}else if(h<long){nom=fin_;K_=h<.13?1150:h<.24?300:120;Z=h<.13?.62:.9}else if(o.charge>=0){nom='arme';K_=150;Z=.72}else if(phase==='fin'&&vivants(1-o.eq).length===0){nom='gagne';K_=70;Z=.6}else if(mv_>.12){nom='marche';K_=120}
    /* au repos, le poids passe lentement d'une jambe à l'autre */
    if(PO.jetteG){if(o.cast&&o.cast!==s.c0){s.c0=o.cast;if(o.geste==='vise')s.alt=!s.alt}if(s.alt&&PO[nom.replace('S','')+'G'])nom=nom==='jetteS'?'jetteGS':nom+'G';if(o.eclipse>0&&nom==='repos')nom='ombre'}
    let P_=PO[nom]||PO.repos;if(nom==='repos'&&PO.repos2&&!c){const k=clamp(Math.sin(s.temps*.42)*2.2+.5,0,1),q=k*k*(3-2*k);P_={};for(const n in base){const x=PO.repos[n],y=PO.repos2[n];P_[n]=typeof x==='number'?x+(y-x)*q:x.map((v,i)=>v+(y[i]-v)*q)}K_=22;Z=1}
    const w0=0,w=nom==='marche'?mv_:1,ns=Math.max(1,Math.ceil(dt/.012)),hh=Math.min(dt,.1)/ns;
    for(const k in cur){const b=P_[k]||base[k],r=base[k];if(typeof cur[k]==='number'){let x=cur[k],y=vit[k];const t=r+(b-r)*w;for(let q=0;q<ns;q++)[x,y]=res(x,y,t,K_,Z,hh);cur[k]=x;vit[k]=y}else for(let i=0;i<cur[k].length;i++){let x=cur[k][i],y=vit[k][i];const t=r[i]+(b[i]-r[i])*w;for(let q=0;q<ns;q++)[x,y]=res(x,y,t,K_,Z,hh);cur[k][i]=x;vit[k][i]=y}}
    /* inertie : le corps penche en accélérant, les tissus traînent puis se balancent */
    const L=L_;if(L.fa===null)L.fa=o.face;const vr=dt>0?clamp(dA(o.face,L.fa)/Math.max(dt,.004),-14,14):0;L.fa=o.face;const vy=o.saut?Math.cos(o.saut.t/o.saut.T*Math.PI)*9:0;
    for(let q=0;q<ns;q++){[L.lx,L.vx]=res(L.lx,L.vx,clamp(-sd*.062-vr*.022,-.5,.5),70,.30,hh);[L.lz,L.vz]=res(L.lz,L.vz,clamp(-fw*.062,-.55,.5),70,.30,hh);[L.ly,L.vy]=res(L.ly,L.vy,clamp(-vy*.05,-.4,.5),80,.35,hh);[L.rx,L.rvx]=res(L.rx,L.rvx,fw,55,.6,hh);[L.rz,L.rvz]=res(L.rz,L.rvz,sd,55,.6,hh)}
    U.lag.value.set(L.lx,L.ly,L.lz);U.vent.value=c?0:1+mv_*1.6;const inA=clamp((fw-L.rx)*.05,-.28,.28),inR=clamp((sd-L.rz)*.045,-.22,.22);
    const am=(o.dead||o.stun>0||o.saut?0:mv_)*1;s.amp+=(am-s.amp)*(1-Math.exp(-dt*12));if(v>.4&&!o.dead){const rec=fw<-.25*v,t=Math.atan2(rec?-sd:sd,rec?-fw:fw);s.yaw+=dA(t,s.yaw)*(1-Math.exp(-dt*12));s.sg=rec?-1:1}else s.yaw*=Math.exp(-dt*6);s.yaw=clamp(s.yaw,-1.5,1.5);
    const p0=s.ph;s.ph+=s.sg*v*dt/K.taille*TAU/(cyc*leg);const ph=s.ph,a=s.amp,sn=Math.sin(ph),cs=Math.cos(ph),br=c?0:Math.sin(s.temps*1.7),b2=c?0:Math.sin(s.temps*.83+1.),ch=o.choc*o.choc,cf_=(o.cf||0)*ch,cl_=(o.cl||0)*ch,tr=o.charge>.55&&!c?Math.sin(s.temps*70)*.014:0;
    if(o.vis&&a>.6&&Math.floor(p0/Math.PI)!==Math.floor(ph/Math.PI)&&o.m){fum.add(o.x,o.y+.12,o.z,rn(-.6,.6),.4,rn(-.6,.6),.6,id==='colosse'?1.5:.9,co(0x5c534a),-.2,2,1.3);if(id==='colosse'&&o===P){shake=Math.max(shake,.05);tone(58,.09,.035)}}
    const yb=s.yaw*(gl?.5:.72)+cur.hy*(1-a*.7);let bas=cur.bas*leg+a*.03*leg+a*.055*leg*Math.cos(ph*2)+(1-a)*(br*.008+.004)*leg;N.bassin.position.x=T.bassin[0]+cur.px*leg+sn*.030*a+b2*.014*(1-a);N.bassin.position.z=T.bassin[2]+cur.pz*leg;eul('racine',0,0,0);
    N.bassin.position.y=T.bassin[1]-bas;eul('bassin',cur.lean*.25+inA*.4,yb+sn*.20*a+b2*.02*(1-a),cur.hr*(1-a)+sn*.055*a-inR*.5-(gl?sd*.012:0));eul('taille',cur.lean*.35-ch*.05-cf_*.22+inA*.3,-yb*.45+cur.twist*.4-sn*.15*a+cl_*.25,cur.roll*.5-cur.hr*.5*(1-a)-inR*.3-cl_*.14);eul('torse',cur.lean*.40+br*.016-cf_*.30+tr+inA*.3+a*.04*Math.cos(ph*2),-yb*.55+cur.twist*.6-sn*.20*a+cl_*.3,cur.roll*.5-sn*.05*a-cl_*.18);
    eul('tete',cur.head+cf_*.4-br*.014-inA*.5-a*.03*Math.cos(ph*2),cur.yaw+b2*.05*(1-a),cur.ht+(c?0:Math.sin(s.temps*.6)*.035)*(1-a)+(o.stun>0&&!c?Math.sin(s.temps*5)*.2:0)+cl_*.3);if(N.lame1)rayons(o,dt);eul('aureole',br*.016-inA*.2,0,id==='chemins'&&!c?Math.sin(s.temps*.5)*.12:sn*.03*a);if(N.balle1)barillet(o,dt);
    for(const n of['clavicule.D','clavicule.G']){N[n].quaternion.identity();W[n].copy(W.torse)}
    const bz=sn*.34*a*(nom==='marche'?1:.12),u=cur.u.slice(),f=cur.f.slice(),U_=cur.U.slice(),F=cur.F.slice();u[2]-=bz*2;f[2]-=bz*1.3;f[1]+=Math.abs(bz)*.5;U_[2]+=bz*.6;F[2]+=bz*.5;U_[1]+=br*.018;u[1]+=br*.018;u[0]+=.10*a;f[0]+=b2*.04*(1-a);
    if(PRI)masse(dt,u,f,o.dead);else{ori('bras.D',U_);ori('avantbras.D',F);ori('main.D',cur.W,R.arme);N.arme.quaternion.identity();ori('bras.G',u);ori('avantbras.G',f)}if(PRI);else if(N.arme2){ori('main.G',cur.w2,R.arme2);N.arme2.quaternion.identity()}else ori('main.G',f);
    /* appuis : au repos chaque pied tient sa place ; en course il recule posé au sol, puis revient levé */
    const pas=(p,A)=>{p=((p+Math.PI/2)%TAU+TAU)%TAU;const t=p/Math.PI;return t<1?[-A*Math.cos(Math.PI*t),Math.sin(Math.PI*t),t]:[A*(3-2*t),0,t]},sY=Math.sin(s.yaw),cY=Math.cos(s.yaw),FT={};let trop=0;const vole=o.saut?1:0,mort=o.dead?1:0;
    for(const[n,g_,c_]of[['G',ph,cur.g.map(x=>x*PT)],['D',ph+Math.PI,cur.d.map(x=>x*PT)]]){const k=n==='G'?1:-1,[az,le,t]=pas(g_*1,cyc*.25*leg*PT),r_=T['pied.'+n],x0=r_[0]+c_[0]*leg,z0=r_[2]+c_[1]*leg,x1=r_[0]*.75+az*sY,z1=r_[2]+az*cY,x=x0+(x1-x0)*a,z=z0+(z1-z0)*a,y=r_[1]+le*a*.30*leg+vole*(.42+k*.10)*leg,der=clamp(-(c_[1])*1.6,-.2,.8)*(1-a),pi=a*(t<1?.95*(1-t)*(1-t)-.30*t*t:Math.max(0,(t-1.72)/.28)*.75)+der*.35+vole*.6+mort*.8;FT[n]=[x,y+(der>0?der*.05*leg:0),z,k*(.16+der*.45)*(1-a)+s.yaw*a*.8,pi];hancheEn(n);const hx=x-vH.x,hz=z-vH.z,mx_=(L1+L2)*.985;trop=Math.max(trop,vH.y-y-Math.sqrt(Math.max(.05,mx_*mx_-hx*hx-hz*hz)))}
    if(trop>0&&!vole){N.bassin.position.y-=trop}L_.tr=vole?0:Math.max(0,trop);
    for(const n of['G','D'])pose(n,...FT[n]);if(!o.dead&&!PRI){solArme('arme','main.D');if(N.arme2)solArme('arme2','main.G')}if(N.pend1){qV.copy(W['main.D']).invert();for(const n of['pend1','pend2'])N[n].quaternion.copy(qV).multiply(q1.setFromEuler(E.set(-L.lz*1.3+(c?0:Math.sin(s.temps*1.9+(n==='pend1'?0:1.4))*.05),0,L.lx*1.3)))}if(N.lien1)liens(o,dt);const plie=clamp(bas/leg+trop,0,.6);
    if(N.traine)eul('traine',o.dead?-1.4*Math.min(1,o.morT/.6):0,clamp(-L.lx*1.2,-.5,.5),0);
    eul('tablier',PRI&&o.dead?-cur.lean*.25:-cur.lean*.5-L.lz*.9-Math.abs(sn)*.22*a-plie*.35,0,cs*.07*a+L.lx*.6);
    /* mouvements de tout le corps : tour complet, bond du glas, apparition, chute */
    let ty=0,ry=0,rx=0,sy=1,sx=1;if(!o.dead){if(o.geste==='tourne2'&&h<.5){const k=1-Math.pow(1-h/.5,3);ry=k*TAU}else if(o.geste==='balaie'&&h<.42){const k=1-Math.pow(1-h/.42,3);ry=(k-1)*TAU*(h>0?1:0)}if(o.cast&&(o.geste==='leve')&&id!=='chemins'){const k=1-o.cast.t/o.cast.T;ty=Math.sin(Math.min(1,k*1.15)*Math.PI*.62)*.85}else if(o.geste==='glas'&&h<.07)ty=.8*(1-h/.07);if(id==='chemins'&&o.geste==='charge'&&h<.24){const k=h/.24;sy=1+(1-k)*(1-k)*1.1;sx=.35+.65*k}if(o.geste==='glas'&&h>.05&&h<.22){sy=1-.10*Math.sin((h-.05)/.17*Math.PI);sx=1+.06*Math.sin((h-.05)/.17*Math.PI)}}
    else{const k=Math.min(1,o.morT/.75);if(id==='reine'||id==='chemins'){sy=Math.max(.02,1-k*k*.9);sx=1+k*.25;if(o.vis&&o.morT<1&&Math.random()<.8)lum.add(o.x+rn(-.6,.6),rn(.2,2.2)*sy,o.z+rn(-.6,.6),rn(-.6,.6),rn(1.5,4),rn(-.6,.6),rn(.5,1.2),.3,co(K.hx),-1,1)}else{const b=k<.8?k/.8*(k/.8):1-.06*Math.sin((k-.8)/.2*Math.PI);rx=1.42*b;ty={colosse:.62,moissons:.5,foyer:.42,couchant:.40,dandy:.42}[id]*b;if(!o.tomb&&k>.78){o.tomb=1;if(o.vis){poussiere(o.x+sf*1.3,o.z+cf*1.3,16,4);shake=Math.max(shake,.22);tone(52,.4,.16,'triangle')}}}}
    M.position.y=ty;M.rotation.set(rx,ry,0);M.scale.set(K.taille*sx,K.taille*sy,K.taille*sx);
    eul_fin(o,dt,h);
    const pr=o.cast?1-o.cast.t/o.cast.T:o.charge>=0?o.charge/.7:h<.3?1.2:0;s.br+=((1+pr*1.2+(c?0:.16*Math.sin(s.temps*2.3)+.08*Math.sin(s.temps*7.1)))*(o.dead?Math.max(.0,1-o.morT):1)-s.br)*(1-Math.exp(-dt*10));U.br.value=s.br;
    if(o.flash>0){const k=o.flash/.13;U.fl.value.setRGB(.16*k,.07*k,.045*k)}else if(o.stun>0)U.fl.value.setRGB(.08,.05,.01).multiplyScalar(PRI?.3:1);else if(o.bleed)U.fl.value.setRGB(.03*o.bleed.n,0,0);else if(o.slow>0)U.fl.value.setRGB(0,.03,.03);else U.fl.value.setScalar(0);
    const tp=o.inv>0;if(m.transparent!==tp){m.transparent=tp;m.opacity=tp?.32:1;m.needsUpdate=true}}
  /* chaîne de la Cendreuse : elle pend et se balance ; pendant un coup, elle se tend dans l'axe du geste */
  let tend=0;function liens(o,dt){const actif=!o.dead&&(o.cast||o.gT<.26)&&!['glisse','appelle','pose'].includes(o.geste)?1:0,c=calm.matches;tend+=(actif-tend)*(1-Math.exp(-dt*(actif?14:6)));vA.copy(R.arme).applyQuaternion(W['main.D']);qV.copy(W['main.D']);
    for(let i=1;i<=6;i++){const n='lien'+i,k=i/6,b=c?0:Math.sin(st.temps*1.8-i*.55)*.10;vB.set(L_.lx*(1+k*1.6)-.22*(1-k)+b,-1,L_.lz*(1+k*1.6)+.10+b*.5).normalize().multiplyScalar(1-tend).addScaledVector(vA,tend);if(vB.lengthSq()<1e-3)vB.set(0,-1,0);vB.normalize();q1.setFromUnitVectors(R[n],vB);N[n].quaternion.copy(qV.invert()).multiply(q1);qV.copy(q1)}}
  /* barillet de Dandy : o.balles = balles restantes (6 à 1) ; il tourne d'un cran par tir, la sixième balle grossit */
  const BA=[1,1,1,1,1,1],Ba={a:0,n:6},axB=new THREE.Vector3();
  function barillet(o,dt){const n=o.balles??6;if(n!==Ba.n){Ba.c=(Ba.c||0)+((Ba.n-n+6)%6||6);Ba.n=n}const k=1-Math.exp(-dt*16);Ba.a+=((Ba.c||0)*TAU/6-Ba.a)*k;axB.copy(R.balle1);N.aureole.quaternion.multiply(q1.setFromAxisAngle(axB,Ba.a));
    for(let i=0;i<6;i++){const v=o.dead?clamp(1.6-o.morT*1.5-i*.12,0,1):i<6-n?0:n===1?1.45:1;BA[i]+=(v-BA[i])*(1-Math.exp(-dt*(v?10:40)));N['balle'+(i+1)].scale.setScalar(Math.max(.001,BA[i]))}}
  /* disque du Couchant : o.rayons = lames encore accrochées (0 à 5) ; fermé pendant l'éclipse, levé au zénith, éteint en dernier à la mort */
  const LA=[1,1,1,1,1],D_={h:0,f:0};
  function rayons(o,dt){const n=o.rayons??5,k=1-Math.exp(-dt*(o.eclipse>0?14:9)),ferme=o.eclipse>0?1:0;D_.f+=(ferme-D_.f)*k;const haut=o.cast&&o.geste==='zenith'?Math.sin(Math.min(1,(1-o.cast.t/o.cast.T)*1.3)*Math.PI/2)*.55:0;D_.h+=(haut-D_.h)*(1-Math.exp(-dt*(haut?16:22)));
    for(let i=0;i<5;i++){const c=[4,2,1,3,5].indexOf(i+1),v=(n>c?1:0)*(1-D_.f*.8)*(o.dead?clamp(1.9-o.morT*1.6-i*.12,0,1):1);LA[i]+=(v-LA[i])*k;N['lame'+(i+1)].scale.setScalar(Math.max(.001,LA[i]))}
    N.aureole.position.y=T.aureole[1]-T.torse[1]+D_.h;N.aureole.scale.setScalar(1-D_.f*.22)}
  /* masse du Colosse : la masse suit son arc, chaque main la saisit, et les coudes en découlent */
  function ouEst(n,v){v.set(0,0,0);for(let k=n;k;k=par[k]){vC.copy(N[k].position);if(par[k])vC.applyQuaternion(W[par[k]]);v.add(vC)}return v}
  function manche(p,q,ya){qM.setFromAxisAngle(vC.set(0,1,0),ya+q).multiply(q1.setFromAxisAngle(vB.set(1,0,0),-(p+Math.PI/2)));return dM.set(0,0,-1).applyQuaternion(qM)}
  /* bras n vers le point P du manche : poignet dans l'axe de l'avant-bras autant que possible ; w = part de la prise */
  function tenir(n,P,w,u,f,dt){const H=MA[n],a1=H.a1,a2=H.a2;ouEst('bras.'+n,sH);hM.copy(P).sub(sH).normalize();gM.copy(dM).multiplyScalar(H.sg);
    for(let i=0;i<5;i++){let c=hM.dot(dM);vP.copy(hM).addScaledVector(dM,-c);if(vP.lengthSq()<1e-3)vP.set(0,0,1).addScaledVector(dM,-dM.z);vP.normalize();c=clamp(c,-.42,.42);hM.copy(vP).multiplyScalar(Math.sqrt(1-c*c)).addScaledVector(dM,c);
      vA.copy(gM).addScaledVector(hM,-gM.dot(hM)).normalize();MM.makeBasis(hM,vA,vC.crossVectors(hM,vA));qH.setFromRotationMatrix(MM).multiply(H.qB);
      pW.copy(H.pg).applyQuaternion(qH);vA.copy(P).sub(pW).sub(sH);const d=clamp(vA.length(),.45,(a1+a2)*.997);vA.normalize();vP.set(...H.co).applyQuaternion(W.torse);vP.addScaledVector(vA,-vP.dot(vA)).normalize();const k=clamp((a1*a1+d*d-a2*a2)/(2*a1*d),-1,1);
      eL.copy(vA).multiplyScalar(k).addScaledVector(vP,Math.sqrt(1-k*k));fD.copy(vA).multiplyScalar(d).addScaledVector(eL,-a1).normalize();hM.copy(fD)}
    q1.copy(W.torse).invert();eL.applyQuaternion(q1);fD.applyQuaternion(q1);const mel=(t,v)=>{const l=Math.hypot(...t)||1;return[t[0]/l+(v.x-t[0]/l)*w,t[1]/l+(v.y-t[1]/l)*w,t[2]/l+(v.z-t[2]/l)*w]},U1=mel(u,eL),F1=mel(f,fD);ori('bras.'+n,U1);ori('avantbras.'+n,F1);
    const fa='avantbras.'+n,ma='main.'+n;qV.copy(W[fa]).invert().multiply(qH);if(w<1){q1.identity();qV.slerp(q1,1-w)}if(!H.vu){H.vu=1;H.r.copy(qV)}else H.r.slerp(qV,1-Math.exp(-dt*30));N[ma].quaternion.copy(H.r);W[ma].copy(W[fa]).multiply(H.r)}
  function masse(dt,u,f,o_mort){vA.set(0,0,1).applyQuaternion(W.torse);const ya=Math.atan2(vA.x,vA.z);let p=cur.p;ouEst('bras.D',sD);ouEst('bras.G',sG);
    gD.set(...cur.m).applyAxisAngle(vC.set(0,1,0),ya).add(vA.copy(sD).add(sG).multiplyScalar(.5));vA.copy(gD).sub(sD);const lm=(MA.D.a1+MA.D.a2)*.97+.30,l0=vA.length();if(l0>lm)gD.copy(sD).addScaledVector(vA,lm/l0);
    const basse=p_=>{manche(p_,cur.q,ya);return gD.y-L_.tr+dM.y*(cur.s-.262)-(.262*Math.abs(Math.cos(p_))+.47*Math.abs(Math.sin(p_)))};
const auSol=()=>{if(cur.sol<.5&&basse(p)<0&&Math.cos(p)>-.35){let a=p,b=Math.sin(p)<0?-1.95:1.95;for(let i=0;i<10;i++){const m=(a+b)/2;if(basse(m)<0)a=m;else b=m}p=b;return 1}return 0};auSol();
    manche(p,cur.q,ya);let g=cur.s;if(cur.sol>.01)g+=(clamp((gD.y-L_.tr)/Math.max(.35,-dM.y),.5,2.7)-g)*Math.min(1,cur.sol);
    MA.D.sg=MA.G.sg=cur.po>.5?-1:1;tenir('D',gD,1,[0,-1,0],[0,-1,0],dt);
    /* si le bras n'a pas pu aller jusque-là, on repart de la vraie place de la main pour que la tête touche le sol sans s'y enfoncer */
    if(!o_mort&&cur.sol<.5)for(let i=0;i<2;i++){vH.copy(PG_).applyQuaternion(W['main.D']).add(ouEst('main.D',pW));gD.y=vH.y;gD.x=vH.x;gD.z=vH.z;if(!auSol())break;manche(p,cur.q,ya);tenir('D',gD,1,[0,-1,0],[0,-1,0],dt)}
    vH.copy(PG_).applyQuaternion(W['main.D']).add(ouEst('main.D',pW));qV.copy(W['main.D']).invert();N.arme.quaternion.copy(qV).multiply(qM);N.arme.position.copy(dM).multiplyScalar(g-1.22).applyQuaternion(qV).add(PG_);gD.copy(vH);
    /* main gauche : plus près de la droite si le bout du manche est trop loin */
    const w=clamp(cur.dx,0,1),mx=(MA.G.a1+MA.G.a2)*.97+.30;let e=cur.ec;for(;e>.30;e-=.04){gP.copy(gD).addScaledVector(dM,-e);if(gP.distanceTo(sG)<mx)break}gP.copy(gD).addScaledVector(dM,-e);
    tenir('G',gP,w,u,f,dt);if(N['doigts.G']){eul('doigts.G',0,0,-1.0*w);eul('bouts.G',0,0,-1.25*w)}}
  /* l'arme ne traverse jamais le sol : si sa pointe descend trop bas, le poignet la relève */
  function solArme(n,ma){vH.set(0,0,0);for(let k=ma;k;k=par[k]){vC.copy(N[k].position);if(par[k])vC.applyQuaternion(W[par[k]]);vH.add(vC)}const lg=N.lien1?.22:LG,mi=id==='colosse'?.30:.07;vA.copy(R[n]).applyQuaternion(W[ma]).normalize();if(vH.y+vA.y*lg>=mi)return;const y=clamp((mi-vH.y)/lg,-.98,.6),h=Math.hypot(vA.x,vA.z);if(h<.02){vA.x=0;vA.z=1}const k=Math.sqrt(1-y*y)/Math.hypot(vA.x,vA.z);vC.copy(R[n]).applyQuaternion(W[ma]).normalize();vB.set(vA.x*k,y,vA.z*k);W[ma].premultiply(q1.setFromUnitVectors(vC,vB));N[ma].quaternion.copy(W[par[ma]]).invert().multiply(W[ma])}
  /* pointe de l'arme dans le monde : dessine la lame de lumière pendant les coups */
  function eul_fin(o,dt,h){if(!o.m)return;if(!lames)lames=(N.arme2?['arme','arme2']:['arme']).map(n=>({n,l:new Lame(K.hx)}));M.updateMatrixWorld(true);const coup=!N.balle1&&!o.dead&&o.vis&&(h<.24&&['fauche','fauche2','frappe','tourne2','balaie','glas','arme'].includes(o.geste)||o.saut||(o.cast&&o.cast.i===4&&o.cast.t<.12));for(const q of lames){const b=N[q.n];pa.copy(R[q.n]).multiplyScalar(LG*.25).applyMatrix4(b.matrixWorld);pb.copy(R[q.n]).multiplyScalar(LG).applyMatrix4(b.matrixWorld);q.l.maj(pa,pb,!!coup,dt)}}
  return{M,anime,N,st,cur,libere(){m.dispose();M.skeleton.dispose();if(lames)for(const q of lames)q.l.fin()}}}
