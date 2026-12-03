/* Physique des composants semi-conducteurs — banque de questions, chapitre 4 : Les porteurs hors équilibre.
 * Version française de assets/bank/ch4.js (mêmes identifiants). Échantillon de référence : Si, ND = 1e16 cm-3, tau = 10 µs, Dp = 12 cm2/s. */
(function(){
  var F = SDP.fix, R = SDP.R, L = SDP.LF(4);
  function num(x){ return (Math.abs(x) >= 0.01 && Math.abs(x) < 1e4) ? R.dec(+x.toPrecision(3)) : R.sci(x, 3); }
  var S1 = L('three-situations-equilibrium-steady-state-transient'), S2 = L('the-return-to-equilibrium'),
      S3 = L('light-in-absorption-and-photoconductivity'), S4 = L('mechanisms-beyond-the-generic-model'),
      S5 = L('carriers-in-space-electrons-holes-and-the-continuity-equations'), S6 = L('case-studies-in-space-the-illuminated-surface');

  var items = [

  F({ id:'4-01', t:'E', l:[S1],
    q:'Quelles trois situations le chapitre 4 distingue-t-il ?',
    o:[['L’équilibre (rien n’agit), le régime permanent (une excitation agit et rien ne change dans le temps), le régime transitoire (les densités évoluent).',1,'Un régime permanent n’est pas l’équilibre : une excitation constante maintient les densités loin de leurs valeurs d’équilibre.'],
       ['Solide, liquide et gaz.',0,'Ce sont des états de la matière, pas des situations des porteurs.'],
       ['Pur, dopé et dégénéré.',0,'Cela décrit le matériau, pas son écart à l’équilibre.'],
       ['Polarisation directe, inverse et nulle.',0,'Ce sont des polarisations d’une jonction, chapitres 5 et 6.']] }),

  F({ id:'4-02', t:'E', l:[S1],
    q:'Un barreau semi-conducteur est éclairé par une lumière constante depuis longtemps ; les densités ne changent plus. Est-il à l’équilibre ?',
    o:[['Non : c’est un régime permanent. La lumière continue de générer des paires, donc $np > n_i^2$.',1,'L’équilibre demande l’absence de toute excitation ; ici, génération et recombinaison ne s’équilibrent que parce que la lumière continue d’agir.'],
       ['Oui, puisque rien ne change dans le temps.',0,'« Rien ne change » définit un régime permanent ; l’équilibre demande en plus l’absence d’excitation.'],
       ['Oui, la loi d’action de masse tient toujours.',0,'Sous lumière, $np$ dépasse $n_i^2$.'],
       ['Non, c’est un régime transitoire.',0,'Un transitoire change avec le temps ; ici, les densités sont constantes.']] }),

  F({ id:'4-03', t:'E', l:[S2],
    q:'Un excès $\\Delta n$ de paires est créé dans un échantillon uniforme de type n, puis laissé à lui-même (faible injection). Comment disparaît-il ?',
    o:[['Exponentiellement, $\\Delta n(t) = \\Delta n(0)\\,e^{-t/\\tau}$, avec $1/\\tau = \\alpha(n_0 + p_0)$.',1,'La génération reste à sa valeur d’équilibre, la recombinaison suit les densités réelles ; en négligeant le terme du second ordre, l’équation devient linéaire.'],
       ['Linéairement, à vitesse constante.',0,'Le taux est proportionnel à l’excès, donc la décroissance est exponentielle.'],
       ['Instantanément.',0,'Il faut quelques durées de vie, des microsecondes dans le silicium.'],
       ['Il ne disparaît jamais.',0,'L’échantillon revient à son équilibre, le seul possible.']] }),

  F({ id:'4-04', t:'E', l:[S2],
    q:'Dans du silicium de type n ($n_0 \\gg p_0$), qu’est-ce qui fixe la durée de vie $\\tau = 1/[\\alpha(n_0+p_0)]$ ?',
    o:[['La densité des majoritaires : $\\tau \\approx 1/(\\alpha n_0)$. C’est la durée de vie des minoritaires, qui trouvent des partenaires en abondance.',1,'Un trou en excès rencontre des électrons sans cesse ; c’est pourquoi on parle de durée de vie des porteurs minoritaires.'],
       ['La densité des minoritaires $p_0$.',0,'$p_0$ est négligeable dans la somme.'],
       ['L’excès $\\Delta n$.',0,'En faible injection, l’excès est trop petit pour compter.'],
       ['Rien : $\\tau$ est une constante universelle.',0,'Elle dépend du matériau, de sa pureté et de son dopage.']] }),

  F({ id:'4-05', t:'E', l:[S3],
    q:'Pourquoi le silicium absorbe-t-il la lumière visible mais laisse-t-il passer l’infrarouge au-delà d’environ 1,1 µm ?',
    o:[['Un photon ne peut faire franchir le gap à un électron que si $h\\nu \\geq E_g$ : la longueur d’onde de seuil vaut $\\lambda_g \\approx 1240/E_g$ nm, soit 1,1 µm pour le silicium.',1,'L’absorption a un seuil, contrairement aux raies fines d’un atome d’hydrogène.'],
       ['Parce que la lumière infrarouge est trop intense.',0,'L’intensité ne compte pas ; c’est l’énergie de chaque photon qui compte.'],
       ['Parce que le silicium réfléchit l’infrarouge.',0,'Il le transmet : le silicium est transparent au-delà de 1,1 µm.'],
       ['Parce que seul l’infrarouge a assez d’énergie.',0,'Les photons infrarouges ont moins d’énergie que les photons visibles.']] }),

  F({ id:'4-06', t:'E', l:[S3],
    q:'Qu’est-ce que la photoconductivité ?',
    o:[['Une lumière au-dessus du gap crée des paires, donc les densités de porteurs, et avec elles la conductivité, augmentent.',1,'L’excès permanent sous lumière est fixé par le taux de génération et la durée de vie.'],
       ['La lumière chauffe l’échantillon, qui conduit mieux.',0,'L’effet est la création directe de paires, pas l’échauffement.'],
       ['La lumière rend les porteurs plus rapides.',0,'La mobilité est inchangée ; c’est le nombre de porteurs qui change.'],
       ['La lumière ionise les dopants.',0,'À température ambiante, les dopants sont déjà ionisés ; la lumière rompt des liaisons.']] }),

  F({ id:'4-07', t:'A', l:[S4],
    q:'Quel mécanisme de recombinaison domine dans le silicium ordinaire ?',
    o:[['La recombinaison SRH, par des niveaux de défauts : l’énergie de la paire finit en chaleur.',1,'La recombinaison radiative est très faible dans un matériau à gap indirect ; l’Auger ne prend le relais qu’à très fort dopage.'],
       ['La recombinaison radiative : le silicium brille quand les porteurs se recombinent.',0,'Dans un gap indirect, un photon ne peut pas porter la différence de quantité de mouvement ; l’émission est très faible.'],
       ['La recombinaison Auger, à tout dopage.',0,'L’Auger ne l’emporte qu’au-delà de quelques $10^{17}$ cm⁻³ dans l’exemple du cours.'],
       ['Aucun : les porteurs ne se recombinent jamais dans le silicium.',0,'Ils se recombinent, avec des durées de vie de l’ordre de la microseconde.']] }),

  F({ id:'4-08', t:'E', l:[S4],
    q:'Pourquoi ne fait-on pas de LED en silicium ?',
    o:[['Le silicium a un gap indirect : les extrema des bandes sont à des $k$ différents, un photon ne peut pas fournir la quantité de mouvement, et l’émission est très faible.',1,'Les LED utilisent des matériaux à gap direct, où le photon emporte $h\\nu \\approx E_g$ et le gap fixe la couleur.'],
       ['Le silicium est trop cher.',0,'C’est le semi-conducteur le moins cher ; l’obstacle est physique.'],
       ['Le gap du silicium est trop grand.',0,'Il est en fait petit (1,12 eV, infrarouge) ; l’obstacle est qu’il est indirect.'],
       ['Le silicium ne peut pas être dopé p.',0,'Il se dope facilement dans les deux sens.']] }),

  F({ id:'4-09', t:'A', l:[S4],
    q:'Plusieurs mécanismes de recombinaison agissent en même temps. Comment se combinent-ils ?',
    o:[['Leurs taux s’ajoutent : $1/\\tau = 1/\\tau_{rad} + 1/\\tau_{SRH} + 1/\\tau_{Auger}$, donc le plus rapide fixe la durée de vie.',1,'Comme des résistances en parallèle : la plus petite durée de vie domine.'],
       ['Les durées de vie s’ajoutent.',0,'Ce sont les taux qui s’ajoutent, donc les inverses des durées de vie.'],
       ['Seul le plus lent compte.',0,'C’est le plus rapide qui domine.'],
       ['Ils s’annulent les uns les autres.',0,'Tous retirent des paires ; ils ne peuvent pas s’annuler.']] }),

  F({ id:'4-10', t:'E', l:[S5],
    q:'Quand les porteurs se déplacent dans l’espace, que gagne l’équation de continuité du chapitre 1 ?',
    o:[['Le terme $G - R$ : des porteurs sont créés et détruits, en plus d’entrer et de sortir.',1,'Pour chaque espèce : $\\partial n/\\partial t = (1/q)\\,\\partial J_n/\\partial x + G - R$, et de même pour les trous.'],
       ['Rien : c’est la même équation.',0,'Le chapitre 1 gardait fixe le nombre de porteurs ; ici, la génération et la recombinaison entrent.'],
       ['Un terme magnétique.',0,'Les effets magnétiques sont négligés partout.'],
       ['Une dérivée seconde en temps.',0,'Elle reste du premier ordre en temps.']] }),

  F({ id:'4-11', t:'E', l:[S5],
    q:'Pourquoi faut-il fondre les équations des électrons et des trous en une seule, l’équation ambipolaire ?',
    o:[['Les deux espèces sont couplées par le champ et la neutralité ; les fondre donne une seule équation pour l’excès, l’outil central des composants.',1,'C’est le troisième pilier du cours.'],
       ['Parce que les électrons et les trous sont la même particule.',0,'Ce sont des porteurs différents ; ils sont couplés, pas identiques.'],
       ['Pour éliminer l’effet de la température.',0,'La température reste dans $D$ et $\\mu$.'],
       ['Parce que les trous ne diffusent pas.',0,'Ils diffusent, avec leur propre coefficient.']] }),

  F({ id:'4-12', t:'A', l:[S5],
    q:'Même en supposant la neutralité, un champ interne apparaît quand un excès de paires diffuse. D’où vient-il ?',
    o:[['De la différence entre les deux coefficients de diffusion : les électrons iraient plus vite que les trous ; le champ les maintient ensemble. L’équation ambipolaire le contient.',1,'En faible injection, le coefficient ambipolaire se réduit à celui des minoritaires.'],
       ['D’une tension appliquée.',0,'Aucune tension n’est appliquée ; le champ est interne.'],
       ['Des ions dopants.',0,'Ils sont uniformes et neutralisés par les majoritaires.'],
       ['Ce champ n’existe pas.',0,'Il existe, faible mais essentiel, pour garder les deux espèces ensemble.']] }),

  F({ id:'4-13', t:'E', l:[S6],
    q:'Sous une surface éclairée, les porteurs en excès diffusent vers le volume. Où le profil cesse-t-il de s’étendre ?',
    o:[['Vers la longueur de diffusion $L = \\sqrt{D\\tau}$ : au-delà, les porteurs se sont recombinés.',1,'Le front avance comme $\\sqrt{Dt}$ et s’arrête au bout de quelques durées de vie ; le transitoire rejoint le régime permanent.'],
       ['Toujours à l’arrière de l’échantillon.',0,'Seulement si l’échantillon est plus mince que $L$.'],
       ['Nulle part : il continue de s’étendre.',0,'La recombinaison l’arrête.'],
       ['À une profondeur égale à la longueur d’onde de la lumière.',0,'La profondeur est fixée par $D$ et $\\tau$, pas par la longueur d’onde.']] }),

  F({ id:'4-14', t:'E', l:[S6],
    q:'La même équation donne un temps et une longueur. Lesquels ?',
    o:[['La durée de vie $\\tau$ en temps, et la longueur de diffusion $L = \\sqrt{D\\tau}$ dans l’espace.',1,'Une équation, deux faces : combien de temps vit un porteur, et jusqu’où il va pendant ce temps.'],
       ['La période de la lumière et sa longueur d’onde.',0,'Elles appartiennent à la lumière, pas aux porteurs.'],
       ['$\\tau_c$ et le libre parcours moyen.',0,'Ce sont les échelles de collision du chapitre 1, bien plus courtes.'],
       ['Le temps de relaxation diélectrique et la longueur de l’échantillon.',0,'Ce n’est pas ce que donne l’équation ambipolaire.']] }),

  F({ id:'4-15', t:'A', l:[S6],
    q:'Pourquoi la longueur de diffusion croît-elle comme $\\sqrt{\\tau}$ et non comme $\\tau$ ?',
    o:[['La diffusion est une marche aléatoire : la distance parcourue croît comme $\\sqrt{Dt}$, donc pendant $\\tau$ un porteur s’éloigne d’environ $\\sqrt{D\\tau}$.',1,'Il n’y a pas de vitesse fixe dans la diffusion : le front ralentit en s’étalant.'],
       ['Parce que les porteurs ralentissent en vieillissant.',0,'Chaque porteur garde sa vitesse thermique ; la racine carrée vient de la marche aléatoire.'],
       ['Parce que la moitié des porteurs se recombine.',0,'La racine carrée vient de la statistique de la marche.'],
       ['Elle croît comme $\\tau$.',0,'Elle croît comme $\\sqrt{\\tau}$.']] }),

  F({ id:'4-16', t:'A', l:[S2],
    q:'Que veut dire « faible injection » ?',
    o:[['L’excès est petit devant la densité des majoritaires, $\\Delta n \\ll n_0$, si bien qu’on peut négliger le terme du second ordre $\\alpha\\Delta n^2$.',1,'L’équation est alors linéaire et la durée de vie est une constante.'],
       ['L’excès est petit devant la densité des minoritaires.',0,'Il peut être bien plus grand que $p_0$ ; il doit rester petit devant $n_0$.'],
       ['La lumière est faible dans l’absolu.',0,'Ce qui compte, c’est l’excès comparé à $n_0$.'],
       ['Aucun porteur n’est injecté.',0,'Alors rien ne se passerait.']] }),

  /* ---------- valeurs aléatoires ---------- */
  { id:'4-g1', t:'E', l:[S6],
    gen:function(R){
      var D = R.pick([12,10,35,30]), tus = R.pick([1,10,100]), Lcm = Math.sqrt(D*tus*1e-6), Lum = Lcm*1e4;
      return { q:'Des porteurs minoritaires ont $D = '+D+'$ cm²/s et une durée de vie $\\tau = '+tus+'$ µs. Quelle est leur longueur de diffusion ?',
        o:[[num(Lum)+' µm',1,'$L = \\sqrt{D\\tau} = \\sqrt{'+D+'\\times'+tus+'\\times10^{-6}}$ cm.'],
           [num(D*tus*1e-6*1e4)+' µm',0,'C’est $D\\tau$ sans la racine carrée.'],
           [num(Math.sqrt(D/(tus*1e-6))*1e4)+' µm',0,'Ceci divise par $\\tau$ ; la longueur vaut $\\sqrt{D\\tau}$.'],
           [num(Math.sqrt(D*tus)*1e4)+' µm',0,'Ceci laisse $\\tau$ en µs sous la racine ; il faut d’abord le convertir en secondes.']] }; } },

  { id:'4-g2', t:'E', l:[S3],
    gen:function(R){
      var m = R.pick([['du silicium',1.12],['du germanium',0.66],['du GaAs',1.42],['du GaN',3.4]]), lam = 1240/m[1];
      return { q:'Le gap '+m[0]+' vaut '+R.dec(m[1])+' eV. Quelle est la plus grande longueur d’onde qu’il absorbe par transitions bande à bande ?',
        o:[[Math.round(lam)+' nm',1,'$\\lambda_g \\approx 1240/E_g$ nm, avec $E_g$ en eV.'],
           [Math.round(1240*m[1])+' nm',0,'Ceci multiplie par $E_g$ ; la longueur d’onde est inversement proportionnelle à l’énergie.'],
           [R.dec(+(m[1]/1.24).toPrecision(3))+' nm',0,'Ceci inverse la relation.'],
           [Math.round(lam/2)+' nm',0,'Ceci divise le seuil par deux ; le photon doit fournir tout le gap.']] }; } },

  { id:'4-g3', t:'A', l:[S2],
    gen:function(R){
      var tus = R.pick([5,10,20,50]), k = R.pick([2,3,5]);
      var frac = Math.exp(-k);
      return { q:'Un excès de paires décroît avec une durée de vie $\\tau = '+tus+'$ µs (faible injection). Quelle fraction reste-t-il après '+(k*tus)+' µs ?',
        o:[[R.dec(+frac.toPrecision(2)),1,'$\\Delta n(t)/\\Delta n(0) = e^{-t/\\tau} = e^{-'+k+'}$.'],
           [R.dec(+(1-k/ (k+1)).toPrecision(2)),0,'Ceci traite la décroissance comme hyperbolique ; elle est exponentielle.'],
           [R.dec(+Math.pow(0.5,k).toPrecision(2)),0,'Ceci compte des divisions par deux ; $\\tau$ est le temps pour diminuer d’un facteur $e$, pas 2.'],
           ['0',0,'Une exponentielle n’atteint jamais exactement zéro ; il reste toujours une fraction.']] }; } }
  ];

  SDP.bank(4, {
    title:'Les porteurs hors équilibre',
    idea:'La lumière ou une tension sortent les porteurs de l’équilibre, dans le temps et dans l’espace. Dans un échantillon uniforme, un excès décroît avec une durée de vie, $1/\\tau = \\alpha(n_0+p_0)$, fixée par les majoritaires ; une lumière au-dessus du gap crée des paires. Les mécanismes réels (radiatif, SRH, Auger) ajoutent leurs taux. Quand les porteurs se déplacent, électrons et trous se fondent en une seule équation ambipolaire, le troisième pilier ; elle donne un temps, $\\tau$, et une longueur, $L = \\sqrt{D\\tau}$.',
    minutes:20, draw:10, items:items });
})();
