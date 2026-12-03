/* Physique des composants semi-conducteurs — banque de questions, chapitre 7 : Effets capacitifs de la jonction.
 * Version française de assets/bank/ch7.js (mêmes identifiants). Diode de référence : CT0 = 3,15 pF, Vd = 0,835 V, CD = I x 0,330 nF/µA. */
(function(){
  var F = SDP.fix, R = SDP.R, L = SDP.LF(7);
  var S1 = L('why-a-junction-stores-charge'), S2 = L('the-scr-under-reverse-bias'), S3 = L('the-transition-capacitance-c_t'),
      S4 = L('measuring-a-junction-with-1c_t2'), S5 = L('engineering-cv-the-varicap'), S6 = L('the-stored-minority-charge'),
      S7 = L('the-diffusion-capacitance-c_d'), S8 = L('c_t-and-c_d-across-the-bias-range'), S9 = L('the-small-signal-diode'),
      S10 = L('switching-a-diode-off');

  var items = [

  F({ id:'7-01', t:'E', l:[S1],
    q:'Le chapitre 7 n’apporte aucune physique nouvelle. Où la jonction stocke-t-elle de la charge ?',
    o:[['À deux endroits : les dopants ionisés de la zone de charge d’espace, et les minoritaires injectés dans les régions neutres.',1,'Le premier donne la capacité de transition $C_T$, le second la capacité de diffusion $C_D$.'],
       ['Seulement dans les contacts métalliques.',0,'Les contacts sont ohmiques ; le stockage est dans le semi-conducteur.'],
       ['Seulement dans la couche d’oxyde.',0,'Une jonction PN n’a pas d’oxyde ; c’est la structure MOS.'],
       ['Nulle part : une diode n’est pas un condensateur.',0,'Elle stocke de la charge de deux façons, qui comptent en haute fréquence et à la commutation.']] }),

  F({ id:'7-02', t:'E', l:[S3],
    q:'Qu’est-ce que la « respiration » de la zone de charge d’espace ?',
    o:[['Quand la tension change, la zone s’élargit et se rétrécit, et de la charge entre ou sort par ses deux bords : c’est la capacité de transition.',1,'Rien ne change à l’intérieur de la zone ; la charge n’est ajoutée qu’à ses bords, distants de $W$, comme les armatures d’un condensateur.'],
       ['L’oscillation régulière des porteurs à la fréquence plasma.',0,'Elle appartient au chapitre 1 ; la « respiration » est un suivi lent de la tension.'],
       ['La recombinaison des porteurs injectés.',0,'Elle est liée à la capacité de diffusion, pas à la respiration de la zone.'],
       ['L’échauffement et le refroidissement de la jonction.',0,'L’image concerne la charge, pas la température.']] }),

  F({ id:'7-03', t:'E', l:[S3],
    q:'Pourquoi la capacité de transition $C_T = \\varepsilon S/W$ a-t-elle la formule d’un condensateur plan ?',
    o:[['Un petit pas de tension n’ajoute de la charge qu’aux deux bords de la zone de charge d’espace, distants de $W$ : deux armatures et un diélectrique entre elles.',1,'C’est une capacité différentielle, $dQ/dV$, et $W$ dépend de la tension.'],
       ['Parce qu’un vrai condensateur est construit dans la diode.',0,'Aucun condensateur séparé n’existe ; la zone de charge d’espace en joue le rôle.'],
       ['Parce que la jonction est faite d’armatures métalliques.',0,'Tout est en semi-conducteur.'],
       ['C’est une coïncidence.',0,'Cela découle de l’endroit où la charge est ajoutée.']] }),

  F({ id:'7-04', t:'E', l:[S2, S3],
    q:'Que devient $C_T$ quand la polarisation inverse augmente ?',
    o:[['Elle diminue : la zone de charge d’espace s’élargit, les armatures s’éloignent.',1,'Pour une jonction abrupte dissymétrique, $C_T = C_{T0}/\\sqrt{1 - V/V_d}$.'],
       ['Elle augmente.',0,'Une zone plus large donne une capacité plus petite.'],
       ['Elle reste constante.',0,'La largeur, et donc $C_T$, suivent la tension.'],
       ['Elle devient négative.',0,'Une capacité reste positive.']] }),

  F({ id:'7-05', t:'A', l:[S4],
    q:'Comment une mesure de capacité peut-elle donner le dopage et la barrière de potentiel d’une jonction ?',
    o:[['Pour une jonction abrupte, $1/C_T^2$ est une droite en fonction de $V$ : sa pente donne le dopage du côté faiblement dopé, son intersection donne $V_d$.',1,'Une technique de caractérisation classique.'],
       ['Par le maximum de $C_T$.',0,'$C_T$ n’a pas de maximum en inverse ; on utilise la droite $1/C_T^2$.'],
       ['Par le courant à polarisation nulle.',0,'À polarisation nulle, le courant est nul.'],
       ['On ne peut pas : la capacité ne dit rien du dopage.',0,'La largeur, donc $C_T$, dépend du dopage.']] }),

  F({ id:'7-06', t:'E', l:[S5],
    q:'Qu’est-ce qu’une varicap ?',
    o:[['Une diode utilisée en inverse comme condensateur réglé par une tension, grâce à sa capacité de transition ; son profil de dopage peut être conçu, non abrupt, pour donner la loi $C(V)$ dont le circuit a besoin.',1,'Un composant fondamental des circuits haute fréquence, comme les tuners et les oscillateurs commandés en tension.'],
       ['Une diode utilisée en direct pour stocker de la charge.',0,'En direct, la capacité de diffusion est dissipative et liée au courant ; l’accord utilise $C_T$ en inverse.'],
       ['Une résistance variable.',0,'C’est un condensateur variable.'],
       ['Une diode électroluminescente de couleur variable.',0,'Elle n’a rien à voir avec la lumière.']] }),

  F({ id:'7-07', t:'E', l:[S6, S7],
    q:'D’où vient la capacité de diffusion ?',
    o:[['La polarisation directe injecte des minoritaires dans les régions neutres ; cette charge stockée croît avec la tension, et elle disparaît quand on relâche la polarisation.',1,'$C_D = (q/kT)\\,\\bar\\tau\\,I$ : proportionnelle au courant.'],
       ['De la respiration de la zone de charge d’espace.',0,'C’est la capacité de transition.'],
       ['Des contacts métalliques.',0,'La charge est stockée dans les régions neutres.'],
       ['Des ions dopants des régions neutres.',0,'Ils sont neutralisés par les majoritaires ; la charge stockée, ce sont les minoritaires injectés.']] }),

  F({ id:'7-08', t:'E', l:[S8],
    q:'Quelle capacité domine dans chaque domaine de polarisation ?',
    o:[['$C_T$ en inverse ; $C_D$ en direct, où elle croît avec le courant et atteint des nanofarads contre des picofarads.',1,'Elles se croisent à une faible tension directe.'],
       ['$C_D$ en inverse, $C_T$ en direct.',0,'En inverse, presque aucun porteur n’est injecté : $C_D$ s’annule.'],
       ['Toujours $C_T$.',0,'En direct, la charge des minoritaires stockés domine.'],
       ['Elles sont toujours égales.',0,'Elles suivent des lois différentes et diffèrent de plusieurs ordres de grandeur.']] }),

  F({ id:'7-09', t:'E', l:[S10],
    q:'Pourquoi une diode ne se bloque-t-elle pas aussitôt quand on inverse sa polarisation directe ?',
    o:[['La charge des minoritaires stockés doit d’abord partir : un courant inverse circule pendant un temps de stockage, fixé par la durée de vie des porteurs.',1,'Les diodes rapides ont des durées de vie courtes ou des régions neutres courtes.'],
       ['Parce que les contacts métalliques sont lents.',0,'Le retard vient de la charge stockée dans le semi-conducteur.'],
       ['Parce que la zone de charge d’espace doit chauffer.',0,'C’est un effet de charge, pas un effet thermique.'],
       ['Elle se bloque aussitôt.',0,'La charge stockée doit d’abord être évacuée.']] }),

  F({ id:'7-10', t:'A', l:[S9],
    q:'Quel est le modèle petit signal d’une diode polarisée en direct ?',
    o:[['Une résistance dynamique $r_d$ en parallèle avec $C_T + C_D$.',1,'La résistance vient de la pente de la caractéristique ; les capacités, des deux réserves de charge.'],
       ['Une pile de 0,7 V.',0,'C’est une approximation grand signal ; les petits signaux voient $r_d$ et les capacités.'],
       ['Un circuit ouvert.',0,'Ce n’est qu’en inverse que la diode approche un circuit ouvert, avec encore $C_T$.'],
       ['Une capacité $C_T$ seule.',0,'En direct, $r_d$ et $C_D$ dominent.']] }),

  F({ id:'7-11', t:'A', l:[S7],
    q:'Pourquoi n’utilise-t-on pas la capacité de diffusion pour accorder des circuits ?',
    o:[['Elle est liée au courant direct, elle s’accompagne donc d’une conductance qui dissipe, et sa valeur ne peut pas être réglée indépendamment du courant.',1,'L’accord utilise $C_T$ en inverse, où presque aucun courant ne circule.'],
       ['Parce qu’elle est trop petite.',0,'Elle est en fait grande, des nanofarads.'],
       ['Parce qu’elle ne dépend pas de la tension.',0,'Elle en dépend, fortement, par le courant.'],
       ['Parce qu’elle n’existe qu’en inverse.',0,'Elle n’existe qu’en direct.']] }),

  F({ id:'7-12', t:'A', l:[S2, S3],
    q:'Dans une jonction dissymétrique ($N_A \\gg N_D$), quel dopage fixe la capacité de transition ?',
    o:[['Le dopage du côté faiblement dopé : toute la zone de charge d’espace s’y trouve, donc sa largeur, et $C_T$, ne dépendent que de $N_D$.',1,'$C_{T0} = S\\sqrt{\\varepsilon q N_D/2V_d}$ pour la diode de référence.'],
       ['Le dopage du côté fortement dopé.',0,'Ce côté ne porte qu’une couche mince de la zone.'],
       ['Les deux dopages à parts égales.',0,'Seulement pour une jonction symétrique.'],
       ['Aucun : $C_T$ ne dépend que de la surface.',0,'La largeur dépend du dopage du côté faiblement dopé.']] }),

  F({ id:'7-13', t:'E', l:[S10],
    q:'Comment fabrique-t-on des diodes à commutation rapide ?',
    o:[['Avec un temps de stockage plus court : une durée de vie plus courte, ou une région neutre courte où le temps de transit remplace la durée de vie.',1,'La même idée rend rapide la base courte du transistor (chapitre 8).'],
       ['Avec une plus grande surface de jonction.',0,'Une plus grande surface stocke plus de charge et rend la diode plus lente.'],
       ['Avec un courant direct plus fort.',0,'Plus de courant direct stocke plus de charge, donc le blocage est plus long.'],
       ['Avec une région neutre plus longue.',0,'Une région plus longue stocke plus de charge.']] }),

  /* ---------- valeurs aléatoires ---------- */
  { id:'7-g1', t:'E', l:[S3],
    gen:function(R){
      var V = R.pick([-1,-2,-3,-5,-10]), CT0 = 3.15, Vd = 0.835, C = CT0/Math.sqrt(1 - V/Vd);
      var pf = function(x){ return R.dec(+x.toPrecision(3)) + ' pF'; };
      return { q:'Une jonction abrupte dissymétrique a $C_{T0} = 3,15$ pF à polarisation nulle et $V_d = 0,835$ V. Quelle est sa capacité de transition à $V = '+V+'$ V ?',
        o:[[pf(C),1,'$C_T = C_{T0}/\\sqrt{1 - V/V_d}$ : la zone de charge d’espace s’élargit comme la racine carrée de $V_d - V$.'],
           [pf(CT0/(1 - V/Vd)),0,'Ceci oublie la racine carrée.'],
           [pf(CT0*Math.sqrt(1 - V/Vd)),0,'Ceci multiplie au lieu de diviser : la polarisation inverse fait baisser $C_T$.'],
           [pf(CT0/Math.pow(1 - V/Vd, 1/3)),0,'Ceci utilise la puissance 1/3 d’une jonction graduelle linéaire ; une jonction abrupte a la racine carrée.']] }; } },

  { id:'7-g2', t:'A', l:[S7],
    gen:function(R){
      var I = R.pick([1,2,5,10,20,100]), C = I*0.330;
      var nf = function(x){ return x < 1 ? R.dec(+(x*1000).toPrecision(3)) + ' pF' : x < 1000 ? R.dec(+x.toPrecision(3)) + ' nF' : R.dec(+(x/1000).toPrecision(3)) + ' µF'; };
      return { q:'Pour la diode de référence, la capacité de diffusion vaut $C_D = I\\times0,330$ nF/µA. Que vaut $C_D$ pour un courant direct de '+I+' µA ?',
        o:[[nf(C),1,'$C_D$ est proportionnelle au courant.'],
           [nf(C*1000),0,'Ceci lit la constante comme 0,330 µF/µA au lieu de nF/µA.'],
           [nf(C/1000),0,'Ceci confond µA et mA.'],
           ['3,15 pF',0,'C’est $C_{T0}$, la capacité de transition à polarisation nulle, pas $C_D$.']] }; } }
  ];

  SDP.bank(7, {
    title:'Effets capacitifs de la jonction',
    idea:'Une jonction stocke de la charge à deux endroits ; elle a donc deux capacités. La zone de charge d’espace « respire » avec la tension : de la charge entre ou sort par ses bords, ce qui donne $C_T = \\varepsilon S/W(V)$, dominante en inverse et à la base de la varicap. Les minoritaires injectés donnent $C_D$, proportionnelle au courant, dominante en direct. À cause de la charge stockée, une diode ne se bloque pas instantanément.',
    minutes:20, draw:10, items:items });
})();
