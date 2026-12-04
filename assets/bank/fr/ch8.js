/* Physique des composants semi-conducteurs — banque de questions, chapitre 8 : Le transistor bipolaire à jonctions.
 * Version française de assets/bank/ch8.js (mêmes identifiants). Transistor de référence : NE = 1e18, NB = 1e16, NC = 1e15 cm-3, WB = 1 µm,
 * IS = 5,6e-14 A, betaF = 121, VA = 44 V, VBE = 0,611 V à IC = 1 mA. */
(function(){
  var F = SDP.fix, R = SDP.R, L = SDP.LF(8);
  var VT = 0.0259;
  var S1 = L('technology-and-design-constraints'), S2 = L('the-transistor-at-equilibrium-two-junctions-sharing-a-base'),
      S3 = L('how-the-two-junctions-work-together-the-physical-picture'), S5 = L('forward-active-bias-barriers-scrs-and-fields'),
      S6 = L('long-base-and-short-base-side-by-side'), S10 = L('the-currents-in-forward-active-operation'),
      S11 = L('both-junctions-at-once-the-ebersmoll-equations'), S12 = L('i_c-against-v_cb-the-plateau'),
      S13 = L('the-bc-junction-forward-biased-the-knee'), S14 = L('i_c-against-v_ce-a-change-of-axis'),
      S16 = L('base-width-modulation'), S17 = L('the-early-voltage-and-the-output-resistance'), S18 = L('the-two-capacitances-of-the-transistor');

  var items = [

  F({ id:'8-01', t:'E', l:[S2],
    q:'Quelle est l’image la plus simple d’un transistor NPN ?',
    o:[['Deux diodes tête-bêche qui partagent la base : trois zones neutres, deux zones de charge d’espace, deux champs.',1,'L’effet transistor apparaît quand la base partagée est courte.'],
       ['Une seule diode avec un troisième contact.',0,'Il a deux jonctions, émetteur–base et base–collecteur.'],
       ['Une résistance dont la valeur est fixée par la base.',0,'Une idée utile en circuit, mais pas la structure physique.'],
       ['Un condensateur muni d’une grille.',0,'Cela évoque la structure MOS, pas le transistor bipolaire.']] }),

  F({ id:'8-02', t:'E', l:[S3],
    q:'Avec seulement la jonction base–collecteur polarisée en inverse, le courant de collecteur est faible. Pourquoi ?',
    o:[['Le collecteur est prêt à collecter, mais n’a presque rien à collecter : seuls les rares minoritaires de la base l’atteignent.',1,'La jonction polarisée en inverse emporte tous les minoritaires qui arrivent.'],
       ['Parce que la jonction polarisée en inverse bloque tous les porteurs.',0,'Elle bloque les majoritaires mais emporte les minoritaires.'],
       ['Parce que le collecteur est faiblement dopé.',0,'Le dopage n’est pas la raison ; c’est le manque de porteurs à collecter.'],
       ['Parce que la base est trop longue.',0,'Même avec une base courte, sans injection il y a peu à collecter.']] }),

  F({ id:'8-03', t:'E', l:[S3],
    q:'On polarise maintenant la jonction base–émetteur en direct. Qu’est-ce que l’effet transistor ?',
    o:[['L’émetteur injecte beaucoup d’électrons dans la base ; s’ils atteignent la jonction base–collecteur, son champ les emporte dans le collecteur, et le courant de collecteur augmente.',1,'La tension base–émetteur commande le courant collecté par la jonction polarisée en inverse.'],
       ['Le courant de base est amplifié par une résistance dans la base.',0,'Il n’y a pas de résistance : l’émetteur injecte, le collecteur collecte.'],
       ['Le collecteur injecte des trous dans l’émetteur.',0,'En régime actif direct, c’est l’émetteur qui injecte ; le collecteur collecte.'],
       ['Les deux jonctions se court-circuitent.',0,'Elles gardent leurs rôles : injecteur et collecteur.']] }),

  F({ id:'8-04', t:'E', l:[S10],
    q:'Qu’est-ce que le courant de base d’un transistor en régime actif direct ?',
    o:[['Surtout les trous que la base perd, par recombinaison et par injection dans l’émetteur ; il accompagne le courant de collecteur, il ne le cause pas.',1,'Cela corrige une idée répandue : la grandeur de commande est $V_{BE}$.'],
       ['La cause du courant de collecteur, amplifiée par $\\beta$.',0,'Une idée répandue. Physiquement, $I_C$ est fixé par $V_{BE}$ ; $I_B$ suit.'],
       ['Le courant des électrons qui traversent la base.',0,'Ces électrons forment le courant de collecteur.'],
       ['Zéro.',0,'Il est petit, $I_C/\\beta$, mais pas nul.']] }),

  F({ id:'8-05', t:'E', l:[S6],
    q:'Pourquoi la base doit-elle être courte ?',
    o:[['Si elle est longue, les électrons injectés se recombinent avant d’atteindre la jonction base–collecteur : le courant reste dans la boucle base–émetteur, et le composant n’est que deux diodes tête-bêche.',1,'Une base courte, c’est la diode courte du chapitre 6 mise au travail.'],
       ['Pour rendre le transistor plus petit et moins cher.',0,'La taille aide, mais la raison physique est que les électrons doivent traverser avant de se recombiner.'],
       ['Pour augmenter la capacité.',0,'Une base courte réduit la charge stockée et rend le transistor plus rapide.'],
       ['Cela n’a pas d’importance.',0,'C’est la contrainte de conception essentielle.']] }),

  F({ id:'8-06', t:'E', l:[S1],
    q:'Quels choix de dopage font un bon transistor NPN ?',
    o:[['Un émetteur fortement dopé et une base faiblement dopée et courte.',1,'L’émetteur injecte alors bien plus d’électrons dans la base que la base n’injecte de trous en retour.'],
       ['Un émetteur faiblement dopé et une base fortement dopée.',0,'La base injecterait alors des trous dans l’émetteur, gaspillant le courant.'],
       ['Des dopages égaux partout.',0,'C’est la dissymétrie qui rend l’émetteur efficace.'],
       ['Une base longue et fortement dopée.',0,'Une base longue laisse les électrons se recombiner ; un fort dopage de base réduit l’injection.']] }),

  F({ id:'8-07', t:'E', l:[S6, S10],
    q:'Dans une base courte, à quoi ressemble la densité d’électrons, et que donne-t-elle ?',
    o:[['Une droite, de $n(0) = n_{B0}e^{V_{BE}/V_T}$ côté émetteur à presque zéro côté collecteur ; sa pente donne le courant de collecteur.',1,'$I_C = qSD_n n(0)/W_B = I_S e^{V_{BE}/V_T}$.'],
       ['Une densité constante à travers la base.',0,'Une densité constante n’a pas de pente, donc pas de courant de diffusion.'],
       ['Une décroissance exponentielle sur plusieurs longueurs de diffusion.',0,'C’est la base longue ; la base courte donne une droite.'],
       ['Un pic au milieu de la base.',0,'La densité est maximale côté émetteur.']] }),

  F({ id:'8-08', t:'E', l:[S11],
    q:'Que décrivent les équations d’Ebers–Moll ?',
    o:[['Les courants du transistor en fonction des deux tensions de jonction, $V_{BE}$ et $V_{CB}$, pour les deux jonctions à la fois ; toute la physique du composant y est.',1,'On les obtient par la même technique que la diode courte, appliquée aux deux jonctions.'],
       ['Le claquage du transistor.',0,'Le claquage est hors du modèle.'],
       ['Les étapes de fabrication.',0,'Elles décrivent des courants, pas la fabrication.'],
       ['Seulement le régime actif direct.',0,'Elles couvrent tous les régimes de fonctionnement.']] }),

  F({ id:'8-09', t:'E', l:[S12],
    q:'En fonction de $V_{CB}$ (inverse), pourquoi le courant de collecteur forme-t-il un plateau ?',
    o:[['Parce que le collecteur ne collecte que ce que l’émetteur envoie : le courant est fixé par $V_{BE}$, qui fixe la hauteur du plateau.',1,'La tension base–collecteur doit seulement maintenir cette jonction en collecte.'],
       ['Parce que la résistance de collecteur est infinie.',0,'Il n’y a pas de résistance ; le plateau vient de la physique de la collecte.'],
       ['Parce que $V_{CB}$ chauffe le transistor.',0,'L’échauffement n’est pas la raison.'],
       ['Il n’est pas plat ; il croît exponentiellement avec $V_{CB}$.',0,'Il est presque plat ; seul l’effet Early l’incline légèrement.']] }),

  F({ id:'8-10', t:'E', l:[S13],
    q:'Que se passe-t-il quand la jonction base–collecteur devient polarisée en direct ?',
    o:[['Le collecteur se met à injecter en retour dans la base ; la droite des électrons s’aplatit, et le courant de collecteur est freiné et tombe du plateau jusqu’à zéro : c’est le coude.',1,'C’est le régime de saturation du cours d’électronique.'],
       ['Le courant augmente brusquement.',0,'Il diminue, parce que le collecteur cesse de collecter.'],
       ['Rien ne change.',0,'La collecte est perdue ; le coude apparaît.'],
       ['Le transistor claque.',0,'Le claquage est un effet de polarisation inverse, pas le coude.']] }),

  F({ id:'8-11', t:'A', l:[S14],
    q:'La physique se lit le mieux avec $I_C$ en fonction de $V_{CB}$, mais le cours d’électronique trace $I_C$ en fonction de $V_{CE}$. Quel lien entre les deux ?',
    o:[['Un changement d’axe : $V_{CE} = V_{CB} + V_{BE}$, donc ce sont les mêmes courbes, décalées.',1,'Rien de nouveau ne se passe ; seule la variable de l’axe horizontal change.'],
       ['Elles décrivent des composants différents.',0,'Elles décrivent le même transistor.'],
       ['Les courbes en $V_{CE}$ demandent l’effet Early, pas les autres.',0,'Les deux montrent l’effet Early de la même façon.'],
       ['$V_{CE}$ est toujours nulle.',0,'Elle vaut typiquement plusieurs volts.']] }),

  F({ id:'8-12', t:'E', l:[S16, S17],
    q:'Quelle est la cause de l’effet Early ?',
    o:[['La zone de charge d’espace base–collecteur s’élargit avec la polarisation inverse et mord sur la base : la base raccourcit et le courant augmente, le plateau s’incline.',1,'Un effet réel avec un mécanisme réel, pas une approximation. Tous les plateaux se rejoignent en $-V_A$, ce qui donne la résistance de sortie $r_o = V_A/I_C$.'],
       ['L’échauffement de la base par le courant.',0,'La cause est l’élargissement de la zone de charge d’espace.'],
       ['Le claquage de la jonction de collecteur.',0,'Le claquage se produit à des tensions bien plus élevées.'],
       ['Un artefact numérique du modèle.',0,'C’est un mécanisme physique.']] }),

  F({ id:'8-13', t:'E', l:[S18],
    q:'Qu’est-ce qui gouverne le comportement haute fréquence d’un transistor bipolaire ?',
    o:[['Les deux capacités du chapitre 7, de diffusion et de transition ; avec les pentes des caractéristiques, elles forment le modèle haute fréquence usuel, le modèle de Giacoletto.',1,'Son emploi dans les étages amplificateurs relève du cours d’électronique analogique.'],
       ['La fréquence plasma des électrons.',0,'Elle est bien au-delà de toute fréquence de circuit.'],
       ['La tension d’Early seule.',0,'$V_A$ fixe la résistance de sortie, pas le comportement en fréquence.'],
       ['Les contacts métalliques.',0,'Ce sont les capacités des jonctions qui dominent.']] }),

  F({ id:'8-14', t:'A', l:[S18],
    q:'Pourquoi une base courte rend-elle aussi le transistor rapide ?',
    o:[['Moins de charge est stockée dans une base courte, et les électrons la traversent en un temps de transit court, $W_B^2/2D_n$.',1,'La capacité de diffusion de la jonction d’émetteur est fixée par cette charge stockée.'],
       ['Parce que le courant de base est plus grand.',0,'Le courant de base est plus petit avec une base courte.'],
       ['Parce que l’effet Early disparaît.',0,'Une base courte rend l’effet Early relativement plus fort.'],
       ['Elle n’influe pas sur la vitesse.',0,'C’est l’un des principaux facteurs de vitesse.']] }),

  F({ id:'8-15', t:'A', l:[S5],
    q:'Dans l’image en bandes du régime actif direct, que se passe-t-il à chaque jonction ?',
    o:[['À la jonction émetteur–base, la barrière est abaissée et les électrons passent dans la base ; à la jonction base–collecteur, elle est relevée, ce qui tue la diffusion : seule la dérive reste, qui collecte tout ce qui arrive.',1,'La même histoire que l’image physique, racontée avec les bandes.'],
       ['Les deux barrières sont abaissées.',0,'C’est la saturation, où les deux jonctions sont en direct.'],
       ['Les deux barrières sont relevées.',0,'C’est le blocage : pas d’injection, pas de courant.'],
       ['Les bandes de la base disparaissent.',0,'Les bandes restent ; seules les barrières bougent.']] }),

  /* ---------- valeurs aléatoires ---------- */
  { id:'8-g1', t:'E', l:[S10],
    gen:function(R){
      var IC = R.pick([0.1,0.5,1,2,5]), IS = 5.6e-14, V = VT*Math.log(IC*1e-3/IS);
      return { q:'Un transistor a $I_S = 5,6\\times10^{-14}$ A. Quelle tension $V_{BE}$ donne $I_C = '+R.dec(IC)+'$ mA ($V_T = 25,9$ mV) ?',
        o:[[R.dec(+V.toFixed(3))+' V',1,'$I_C = I_S e^{V_{BE}/V_T}$, donc $V_{BE} = V_T\\ln(I_C/I_S)$.'],
           ['0,7 V',0,'Une règle empirique, pas la valeur donnée par $I_S$ et $I_C$.'],
           [R.dec(+(VT*Math.log(IC/IS)).toFixed(3))+' V',0,'Ceci laisse $I_C$ en mA alors que $I_S$ est en A.'],
           [R.dec(+(VT*Math.log10(IC*1e-3/IS)).toFixed(3))+' V',0,'Ceci utilise un logarithme décimal.']] }; } },

  { id:'8-g2', t:'A', l:[S17],
    gen:function(R){
      var VA = R.pick([44,50,100,150]), IC = R.pick([0.5,1,2,5]), ro = VA/(IC*1e-3);
      var kohm = function(x){ return R.dec(+(x/1000).toPrecision(3)) + ' kΩ'; };
      return { q:'Un transistor a une tension d’Early $V_A = '+VA+'$ V et fonctionne à $I_C = '+R.dec(IC)+'$ mA. Quelle est sa résistance de sortie $r_o$ ?',
        o:[[kohm(ro),1,'$r_o \\approx V_A/I_C$.'],
           [kohm(IC*1e-3/VA*1e6),0,'Ceci inverse le rapport.'],
           [kohm(VA/IC),0,'Ceci laisse $I_C$ en mA.'],
           [kohm(ro/121),0,'Ceci divise par $\\beta$ ; $r_o$ ne fait pas intervenir le gain.']] }; } }
  ];

  SDP.bank(8, {
    title:'Le transistor bipolaire à jonctions',
    idea:'Deux jonctions qui partagent une base courte. Le collecteur polarisé en inverse est prêt à collecter mais n’a rien à collecter ; l’émetteur polarisé en direct injecte des électrons ; une base courte les laisse traverser avant qu’ils ne se recombinent. Le courant de base accompagne le courant de collecteur, il ne le cause pas. Les équations d’Ebers–Moll contiennent toute la physique ; le plateau, le coude et l’effet Early en découlent, et les deux capacités du chapitre 7 fixent le comportement haute fréquence.',
    minutes:20, draw:10, items:items });
})();
