/* Physique des composants semi-conducteurs — banque de questions, chapitre 3 : Bandes d’énergie et niveau de Fermi.
 * Version française de assets/bank/ch3.js (mêmes identifiants). Silicium à 300 K : kT = 25,9 meV, Eg = 1,12 eV,
 * NC = 2,8e19, NV = 1,04e19 cm-3, ni = 1e10 cm-3. */
(function(){
  var F = SDP.fix, R = SDP.R, L = SDP.LF(3);
  var kT = 0.02585, NC = 2.8e19, NV = 1.04e19, ni = 1e10;
  function pw(x){ return '$10^{' + Math.round(Math.log10(x)) + '}$'; }
  function mev(x){ return Math.round(x*1000) + ' meV'; }
  var S3 = L('a-periodic-potential-bands-and-gaps'), S4 = L('metal-insulator-semiconductor'), S5 = L('fermidirac-statistics-and-the-fermi-level'),
      S6 = L('effective-mass-and-density-of-states'), S7 = L('from-bands-to-densities-n-and-p'), S8 = L('the-pure-semiconductor-the-mass-action-law-n_i-and-e_i'),
      S9 = L('intrinsic-density-and-temperature'), S10 = L('where-is-the-fermi-level-of-a-pure-semiconductor-and-how-does-it-move-with-temperature'),
      S11 = L('donor-and-acceptor-levels-the-ionised-donors-n_d'), S12 = L('doping-leaves-the-bands-unchanged-only-e_f-moves'),
      S13 = L('neutrality-n_d-n-and-p-the-doped-sample-at-any-temperature'), S14 = L('the-position-of-the-fermi-level-in-doped-material');

  var items = [

  F({ id:'3-01', t:'E', l:[S3],
    q:'Les électrons libres d’un fil peuvent avoir n’importe quelle énergie positive. Qu’est-ce qui change quand ils ressentent le potentiel périodique des atomes ?',
    o:[['Les énergies permises se regroupent en bandes séparées par des bandes interdites (gaps).',1,'Le potentiel périodique ouvre des gaps aux bords de chaque zone : c’est la structure de bandes.'],
       ['Chaque électron se lie à un atome, avec un seul niveau bien défini.',0,'Les atomes isolés ont des niveaux fins ; dans un cristal, ils s’élargissent en bandes.'],
       ['Rien : le potentiel se moyenne.',0,'Il ne se moyenne pas : il ouvre les gaps.'],
       ['Toutes les énergies deviennent interdites.',0,'Seuls les gaps sont interdits ; les bandes restent permises.']] }),

  F({ id:'3-02', t:'E', l:[S3, S4],
    q:'Pourquoi une bande complètement pleine ne porte-t-elle aucun courant ?',
    o:[['Pour chaque état occupé $k$, l’état $-k$ est occupé aussi ; leurs contributions s’annulent, et il ne reste aucun état vide où aller.',1,'Une bande vide n’en porte pas non plus : pas d’électrons. La conduction demande une bande partiellement remplie.'],
       ['Parce que les électrons d’une bande pleine sont trop lourds.',0,'Leur masse n’est pas en cause ; leurs contributions s’annulent deux à deux.'],
       ['Parce qu’une bande pleine n’a pas d’électrons.',0,'Une bande pleine a le nombre maximal d’électrons, deux par état.'],
       ['Une bande pleine porte bien un courant.',0,'Dans son ensemble, elle ne le peut pas.']] }),

  F({ id:'3-03', t:'E', l:[S4],
    q:'Le silicium a huit électrons de valence par maille, et chaque bande contient 2N états. Qu’en déduire à 0 K ?',
    o:[['Les électrons remplissent exactement quatre bandes : la bande de valence est pleine, la bande de conduction vide, et le silicium est un isolant à petit gap.',1,'C’est la liaison rompue du chapitre 2 vue en bandes : le gap est l’énergie de rupture d’une liaison.'],
       ['Le silicium est un métal : sa dernière bande est à moitié remplie.',0,'Sa dernière bande occupée est complètement pleine.'],
       ['Les bandes sont toutes vides.',0,'Quatre d’entre elles sont pleines.'],
       ['Le silicium n’a pas de gap.',0,'Il en a un, de 1,12 eV.']] }),

  F({ id:'3-04', t:'E', l:[S4],
    q:'Dans ce cours, qu’est-ce qui sépare un semi-conducteur d’un isolant ?',
    o:[['Seulement la largeur du gap comparée à $kT$ : en dessous d’environ $100\\,kT$ (2,6 eV à 300 K), un semi-conducteur ; au-dessus d’environ $200\\,kT$, un isolant.',1,'Tous deux ont, à 0 K, une bande de valence pleine et une bande de conduction vide. Le gap décide combien de liaisons la chaleur peut rompre.'],
       ['Un semi-conducteur a une bande à moitié remplie.',0,'Cela en ferait un métal.'],
       ['Un isolant n’a pas d’électrons.',0,'Il en a beaucoup, tous dans des bandes pleines.'],
       ['Seulement la couleur du cristal.',0,'La couleur est une conséquence du gap, pas sa définition.']] }),

  F({ id:'3-05', t:'E', l:[S5],
    q:'Qu’est-ce que le niveau de Fermi $E_F$ ?',
    o:[['Un niveau statistique : l’énergie à laquelle la probabilité d’occupation vaut 1/2. Aucun électron n’a besoin de s’y trouver.',1,'Dans un semi-conducteur, $E_F$ est en général dans le gap, là où il n’y a aucun état.'],
       ['L’énergie de l’électron le plus énergétique.',0,'Ce n’est vrai qu’à 0 K pour un métal. En général, c’est un paramètre de la distribution.'],
       ['Le niveau où se trouvent la plupart des électrons.',0,'Dans un semi-conducteur, il est souvent dans le gap, où aucun électron ne peut se trouver.'],
       ['Le bas de la bande de conduction.',0,'C’est $E_C$.']] }),

  F({ id:'3-06', t:'A', l:[S5],
    q:'Quand peut-on remplacer la fonction de Fermi–Dirac par le facteur de Boltzmann $e^{-(E-E_F)/kT}$ ?',
    o:[['Quand $E$ est à plus d’environ $3kT$ de $E_F$ : la limite non dégénérée, avec une erreur inférieure à environ 5 %.',1,'Dans le silicium, cela correspond à un dopage inférieur à environ $10^{18}$ cm⁻³.'],
       ['Toujours.',0,'Près de $E_F$, les deux fonctions diffèrent fortement.'],
       ['Seulement à 0 K.',0,'À 0 K, la fonction de Fermi–Dirac est une marche ; Boltzmann ne la décrit pas.'],
       ['Seulement pour les trous.',0,'Elle vaut pour les deux porteurs dans le domaine non dégénéré.']] }),

  F({ id:'3-07', t:'A', l:[S6],
    q:'Dans le silicium, les trous ont une masse effective d’environ $0,37\\,m_0$, contre $0,26\\,m_0$ pour les électrons. Qu’est-ce que cela explique ?',
    o:[['Pourquoi les trous sont moins mobiles que les électrons ($\\mu = q\\tau_c/m^*$).',1,'La masse effective, fixée par la courbure de la bande, remplace la masse libre dans la mobilité de Drude.'],
       ['Pourquoi les trous sont positifs.',0,'Le signe vient de l’électron manquant, pas de la masse.'],
       ['Pourquoi le silicium a un gap.',0,'Le gap vient du potentiel périodique.'],
       ['Pourquoi $n_i$ vaut $10^{10}$ cm⁻³.',0,'Les masses entrent dans $N_C$ et $N_V$, mais c’est le gap qui domine $n_i$.']] }),

  F({ id:'3-08', t:'E', l:[S7],
    q:'La formule $n = N_C\\,e^{-(E_C - E_F)/kT}$ se lit simplement. Comment ?',
    o:[['La bande de conduction se comporte comme un seul niveau de $N_C$ états situé en $E_C$, chacun occupé avec la probabilité de Boltzmann.',1,'$N_C$ est la densité effective d’états : la densité d’états multipliée par la probabilité, sommée sur la bande.'],
       ['Tous les états de conduction sont occupés.',0,'Seule une infime fraction est occupée.'],
       ['$N_C$ est le nombre d’électrons de la bande.',0,'$N_C$ compte des états, pas des électrons.'],
       ['La formule ne vaut que pour le silicium pur.',0,'Elle vaut pour tout échantillon non dégénéré, pur ou dopé.']] }),

  F({ id:'3-09', t:'E', l:[S8],
    q:'Multiplions $n = N_C e^{-(E_C-E_F)/kT}$ par $p = N_V e^{-(E_F-E_V)/kT}$. Que trouve-t-on ?',
    o:[['$np = N_C N_V e^{-E_g/kT}$ : le niveau de Fermi s’élimine ; c’est la loi d’action de masse, cette fois avec sa valeur.',1,'La même loi qu’au chapitre 2, par une autre voie ; elle ne demande qu’un seul niveau de Fermi pour les deux bandes et une statistique non dégénérée.'],
       ['$np = 0$.',0,'Les deux densités sont positives.'],
       ['$np$ dépend du dopage par $E_F$.',0,'$E_F$ s’élimine : le produit ne dépend pas du dopage.'],
       ['$np = N_C + N_V$.',0,'Les exponentielles se multiplient ; elles ne s’ajoutent pas.']] }),

  F({ id:'3-10', t:'E', l:[S9],
    q:'Pourquoi $n_i = \\sqrt{N_C N_V}\\,e^{-E_g/2kT}$ contient-il $E_g/2$ et non $E_g$ ?',
    o:[['Parce que $n_i^2 = N_C N_V e^{-E_g/kT}$ : une liaison rompue donne deux particules, un électron et un trou.',1,'Cela explique aussi la forte croissance de $n_i$, et la chute de la résistivité, avec la température.'],
       ['Parce que seule la moitié du gap est utilisée.',0,'Le gap entier est franchi ; le facteur 1/2 vient de la racine carrée.'],
       ['Parce que les trous ont la moitié de l’énergie des électrons.',0,'Le facteur 1/2 n’a rien à voir avec l’énergie des trous.'],
       ['C’est un arrondi de $E_g$.',0,'C’est exact, à cause de la racine carrée.']] }),

  F({ id:'3-11', t:'A', l:[S10],
    q:'Où est le niveau de Fermi d’un semi-conducteur pur, le niveau intrinsèque $E_i$ ?',
    o:[['Très près du milieu du gap : exactement au milieu à 0 K, puis légèrement décalé, proportionnellement à $T$, parce que les deux masses effectives diffèrent.',1,'Dans le silicium, le décalage reste inférieur à $kT$.'],
       ['Au bas de la bande de conduction.',0,'Il faudrait pour cela beaucoup plus d’électrons que de trous.'],
       ['Au sommet de la bande de valence.',0,'Il faudrait pour cela beaucoup plus de trous que d’électrons.'],
       ['Exactement au milieu du gap à toute température.',0,'Seulement à 0 K ; il se décale avec $T$ quand $m_p^*\\neq m_n^*$.']] }),

  F({ id:'3-12', t:'E', l:[S11],
    q:'Où se trouve le niveau donneur du phosphore dans le silicium ?',
    o:[['Juste sous la bande de conduction, environ 45 meV sous $E_C$.',1,'Libérer l’électron, c’est le faire monter dans la bande de conduction, ce qui coûte $E_C - E_D$.'],
       ['Au milieu du gap.',0,'Un niveau profond ne serait pas ionisé à température ambiante.'],
       ['Juste au-dessus de la bande de valence.',0,'C’est là que se trouvent les niveaux accepteurs.'],
       ['Dans la bande de conduction.',0,'C’est un niveau lié, juste sous la bande.']] }),

  F({ id:'3-13', t:'E', l:[S12],
    q:'Que change le dopage dans le diagramme de bandes ?',
    o:[['Seulement la position du niveau de Fermi : les bandes, le gap, $N_C$ et $N_V$ restent les mêmes.',1,'C’est pourquoi les expressions de $n$ et de $p$ valent aussi pour le matériau dopé.'],
       ['La largeur du gap.',0,'Aux dopages ordinaires, le gap est inchangé.'],
       ['La forme des bandes.',0,'Les dopants sont trop peu nombreux pour changer la structure de bandes.'],
       ['$N_C$ et $N_V$.',0,'Ils dépendent des masses effectives et de $T$, pas du dopage.']] }),

  F({ id:'3-14', t:'E', l:[S13],
    q:'Un échantillon de type n est refroidi de l’ambiante vers 0 K, puis chauffé bien au-dessus. Par quelle suite de régimes passe-t-il, en partant du côté froid ?',
    o:[['Le gel des porteurs (donneurs non ionisés), puis le plateau extrinsèque ($n = N_D$), puis le régime intrinsèque ($n_i$ dépasse le dopage).',1,'Les composants fonctionnent sur le plateau, où la densité des majoritaires égale le dopage.'],
       ['Intrinsèque, puis extrinsèque, puis gel.',0,'C’est l’ordre du chaud vers le froid.'],
       ['Toujours extrinsèque.',0,'À très basse $T$, les donneurs gardent leurs électrons ; à haute $T$, les paires issues des liaisons dominent.'],
       ['Gel, puis intrinsèque, puis extrinsèque.',0,'Le régime intrinsèque vient en dernier, aux plus hautes températures.']] }),

  F({ id:'3-15', t:'E', l:[S14],
    q:'Où est le niveau de Fermi d’un échantillon de type n sur le plateau extrinsèque ?',
    o:[['Entre le milieu du gap et la bande de conduction, d’autant plus près de $E_C$ que le dopage est grand.',1,'$E_C - E_F = kT\\ln(N_C/N_D)$ : chaque facteur 10 de dopage le déplace de $kT\\ln10 \\approx 60$ meV.'],
       ['Au milieu du gap, comme dans le silicium pur.',0,'Le dopage déplace le niveau de Fermi ; seul le matériau pur l’a près du milieu du gap.'],
       ['Près de la bande de valence.',0,'C’est le cas du type p.'],
       ['Toujours sur le niveau donneur.',0,'Sur le plateau, $E_F$ est bien en dessous du niveau donneur, et c’est pourquoi les donneurs sont ionisés. Il se place là où $n = N_D$ le met.']] }),

  F({ id:'3-16', t:'A', l:[S7],
    q:'Déplacer le niveau de Fermi de $kT\\ln10 \\approx 60$ meV change la densité d’électrons de quel facteur ?',
    o:[['Un facteur dix.',1,'Les densités dépendent exponentiellement de $E_F$ : elles sont extrêmement sensibles à sa position.'],
       ['Un facteur deux.',0,'L’exponentielle en fait dix.'],
       ['Un facteur 60.',0,'60 meV est l’énergie, pas le facteur.'],
       ['Aucun, puisque $N_C$ est fixe.',0,'$N_C$ est fixe, mais le facteur exponentiel change.']] }),

  /* ---------- valeurs aléatoires ---------- */
  { id:'3-g1', t:'E', l:[S14],
    gen:function(R){
      var e = R.pick([14,15,16,17]), Nd = Math.pow(10, e), d = kT*Math.log(NC/Nd), dEi = kT*Math.log(Nd/ni);
      return { q:'Du silicium à 300 K ($kT = 25,9$ meV, $N_C = 2,8\\times10^{19}$ cm⁻³) est dopé avec '+pw(Nd)+' donneurs par cm³, tous ionisés. À quelle distance sous la bande de conduction se trouve le niveau de Fermi ?',
        o:[[mev(d),1,'$n = N_D = N_C e^{-(E_C-E_F)/kT}$ donne $E_C - E_F = kT\\ln(N_C/N_D)$.'],
           [mev(dEi),0,'C’est $kT\\ln(N_D/n_i)$, la distance au-dessus du niveau intrinsèque, pas sous le bord de bande.'],
           [mev(kT*Math.log10(NC/Nd)),0,'Ceci utilise un logarithme décimal ; la formule contient le logarithme népérien.'],
           [mev(1.12 - d),0,'C’est la distance au-dessus de la bande de valence, $E_F - E_V = E_g - (E_C - E_F)$.']] }; } },

  { id:'3-g2', t:'A', l:[S7],
    gen:function(R){
      var x = R.pick([150,200,250,300,350]), n = NC*Math.exp(-x/1000/kT);
      return { q:'Dans du silicium à 300 K ($kT = 25,9$ meV, $N_C = 2,8\\times10^{19}$ cm⁻³), le niveau de Fermi est '+x+' meV sous $E_C$. Quelle est la densité d’électrons ?',
        o:[[R.sci(n,2)+' cm⁻³',1,'$n = N_C\\,e^{-(E_C-E_F)/kT}$.'],
           [R.sci(NC*Math.exp(-x/1000/(2*kT)),2)+' cm⁻³',0,'Ceci divise par $2kT$ ; ce facteur appartient à $n_i$, pas à $n$.'],
           [R.sci(1.04e19*Math.exp(-x/1000/kT),2)+' cm⁻³',0,'Ceci utilise $N_V$ ; les électrons demandent $N_C$.'],
           [R.sci(NC*Math.exp(-x/1000/0.0862),2)+' cm⁻³',0,'Ceci utilise $k$ en meV/K (0,0862) comme si c’était $kT$.']] }; } }
  ];

  SDP.bank(3, {
    title:'Bandes d’énergie et niveau de Fermi',
    idea:'Le même équilibre qu’au chapitre 2, maintenant calculé. La nature ondulatoire de l’électron dans un cristal périodique donne des bandes et des gaps ; la statistique de Fermi–Dirac les remplit. Ensemble, elles donnent $n$ et $p$ en fonction du niveau de Fermi, un niveau mathématique, pas un endroit où se trouvent des électrons. Leur produit retrouve la loi d’action de masse avec sa valeur, $n_i \\approx 10^{10}$ cm⁻³ dans le silicium. Le dopage laisse les bandes inchangées et ne fait que déplacer $E_F$ ; les composants fonctionnent sur le plateau extrinsèque.',
    minutes:20, draw:10, items:items });
})();
