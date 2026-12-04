/* Physique des composants semi-conducteurs — banque de questions, chapitre 5 : La jonction PN à l’équilibre.
 * Version française de assets/bank/ch5.js (mêmes identifiants). Jonction de référence : Si, 300 K, NA = 1e18, ND = 1e16 cm-3, Vd = 0,835 V, W = 0,33 µm. */
(function(){
  var F = SDP.fix, R = SDP.R, L = SDP.LF(5);
  var kT = 0.02585, ni = 1e10;
  function pw(x){ return '$10^{' + Math.round(Math.log10(x)) + '}$'; }
  function volt(x){ return R.dec(+x.toFixed(3)) + ' V'; }
  var S1 = L('what-we-want-to-explain'), S2 = L('two-pieces-apart'), S3 = L('contact-the-depletion-layer-forms'),
      S5 = L('at-equilibrium-the-fermi-level-is-constant'), S6 = L('the-junction-in-bands'), S7 = L('carrier-densities-across-the-junction'),
      S8 = L('the-built-in-voltage-two-routes-one-result'), S9 = L('the-electrostatics-of-the-layer-width-and-peak-field'), S10 = L('clarifications');

  var items = [

  F({ id:'5-01', t:'E', l:[S1],
    q:'Comment fabrique-t-on une vraie jonction PN ?',
    o:[['Dans un seul cristal : une région est dopée p et la suivante n, si bien que le cristal reste continu à travers la jonction.',1,'L’expérience de pensée des deux morceaux pressés l’un contre l’autre n’est qu’une façon de raisonner ; elle est racontée pour la culture de l’ingénieur.'],
       ['En pressant un morceau de type p contre un morceau de type n.',0,'C’est l’expérience de pensée. Un vrai contact entre deux morceaux serait plein de défauts.'],
       ['En collant deux plaquettes avec une pâte conductrice.',0,'La jonction doit être à l’intérieur d’un seul cristal.'],
       ['En chauffant un métal sur une plaquette de silicium.',0,'Cela donne un contact métal–semi-conducteur, une autre brique de base.']] }),

  F({ id:'5-02', t:'E', l:[S3],
    q:'Au contact, les majoritaires diffusent vers l’autre côté. Pourquoi cela s’arrête-t-il ?',
    o:[['Ils découvrent des ions fixes ; les ions créent un champ, et ce champ entraîne une dérive qui s’oppose à la diffusion. L’équilibre vient quand les deux se compensent.',1,'À l’équilibre, aucun courant ne circule : dérive et diffusion se compensent pour chaque porteur.'],
       ['Parce que tous les majoritaires ont traversé.',0,'Seule une infime fraction traverse avant que le champ n’arrête le flux.'],
       ['Parce que les deux côtés deviennent identiques.',0,'Les deux côtés gardent leurs dopages ; une zone de champ se forme entre eux.'],
       ['Parce que les porteurs manquent d’énergie.',0,'Leur énergie thermique est inchangée ; c’est le champ qui compense la diffusion.']] }),

  F({ id:'5-03', t:'E', l:[S3],
    q:'Au plus haut niveau d’abstraction, à quoi ressemble une jonction PN à l’équilibre ?',
    o:[['Deux conducteurs (les régions neutres) avec une « zone isolante » entre eux : la zone de charge d’espace, vide de porteurs libres.',1,'Cette image explique déjà la capacité du chapitre 7 et la valve du chapitre 6.'],
       ['Un seul conducteur uniforme.',0,'La zone de charge d’espace est vidée de ses porteurs et se comporte comme un isolant.'],
       ['Deux isolants séparés par un métal.',0,'C’est l’inverse : deux régions conductrices autour d’une région désertée.'],
       ['Une résistance de valeur fixe.',0,'Son comportement est fortement non linéaire, comme le montre le chapitre 6.']] }),

  F({ id:'5-04', t:'E', l:[S5, S6],
    q:'Dans l’image en bandes d’une jonction à l’équilibre, qu’est-ce qui est constant dans tout le composant ?',
    o:[['Le niveau de Fermi. Les bandes se courbent donc : la courbure est le potentiel, et sa pente est le champ.',1,'La marche des bandes à travers la jonction vaut $qV_d$.'],
       ['Le bas de la bande de conduction.',0,'Il se courbe de $qV_d$ à travers la zone de charge d’espace.'],
       ['Les densités de porteurs.',0,'Elles changent de nombreux ordres de grandeur à travers la jonction.'],
       ['Le champ électrique.',0,'Le champ est nul dans les régions neutres et maximal à la jonction.']] }),

  F({ id:'5-05', t:'E', l:[S7],
    q:'Qu’apporte l’image des densités à la jonction à l’équilibre ?',
    o:[['Seule une petite fraction de Boltzmann, $e^{-qV_d/kT}$, des majoritaires franchit la marche ; elle égale la densité des minoritaires de l’autre côté.',1,'Cela relie les densités des deux côtés et donne une voie vers $V_d$.'],
       ['Que tous les majoritaires traversent la jonction.',0,'Seule une infime fraction le fait.'],
       ['Que les densités sont égales des deux côtés.',0,'Elles diffèrent de nombreux ordres de grandeur.'],
       ['Que les densités de minoritaires s’annulent.',0,'Elles restent à $n_i^2/N$ de chaque côté.']] }),

  F({ id:'5-06', t:'E', l:[S8],
    q:'Le chapitre établit la barrière de potentiel par deux voies. Lesquelles ?',
    o:[['En alignant les niveaux de Fermi des deux côtés, ou en intégrant l’équilibre entre dérive et diffusion à travers la zone de charge d’espace.',1,'Deux voies, un résultat : $V_d = (kT/q)\\ln(N_A N_D/n_i^2)$. Suivez celle que vous préférez.'],
       ['En la mesurant avec un voltmètre, ou avec un oscilloscope.',0,'Aucun instrument branché sur la diode ne peut lire $V_d$.'],
       ['Par la loi d’Ohm, ou par la loi de Kirchhoff.',0,'Elle vient de l’équilibre des porteurs.'],
       ['À partir du gap seul.',0,'Le gap la borne, mais ce sont les dopages qui la fixent.']] }),

  F({ id:'5-07', t:'E', l:[S10],
    q:'La barrière de potentiel $V_d$ (0,835 V pour la jonction de référence) est-elle la tension à laquelle une diode « s’ouvre » ?',
    o:[['Non. $V_d$ est une marche interne de potentiel à l’équilibre ; le seuil pratique est une lecture de la caractéristique, et un voltmètre ne peut pas lire $V_d$.',1,'Le chapitre 6 montre que le courant croît exponentiellement, sans vrai seuil.'],
       ['Oui, c’est la même chose.',0,'Une confusion fréquente. Le courant direct est déjà important bien en dessous de $V_d$.'],
       ['Oui, et un voltmètre branché sur la diode l’affiche.',0,'Les potentiels de contact compensent $V_d$ le long de la boucle : le voltmètre lit zéro.'],
       ['Non, $V_d$ est toujours plus grand que le gap.',0,'$qV_d$ est plus petit que $E_g$ dans une jonction non dégénérée.']] }),

  F({ id:'5-08', t:'A', l:[S10],
    q:'Pourquoi un voltmètre branché sur une diode non polarisée lit-il zéro, alors que la jonction porte $V_d$ ?',
    o:[['À l’équilibre, le niveau de Fermi est plat dans tout le circuit : les potentiels de contact aux contacts métalliques compensent $V_d$ le long de la boucle.',1,'Une jonction à l’équilibre ne peut débiter aucun courant ; une pile cachée dans une diode violerait la thermodynamique.'],
       ['Parce que $V_d$ est trop petite pour être mesurée.',0,'0,8 V se mesure facilement ; le point est qu’elle se compense le long de la boucle.'],
       ['Parce que la résistance du voltmètre est trop faible.',0,'Tout voltmètre lit zéro, car rien n’entraîne de courant.'],
       ['Parce que $V_d$ n’existe que sous lumière.',0,'Elle existe à l’équilibre, dans l’obscurité.']] }),

  F({ id:'5-09', t:'E', l:[S9],
    q:'Que donne l’équation de Poisson pour la zone de charge d’espace ?',
    o:[['Le champ, sa valeur maximale à la jonction, et les largeurs de la zone de chaque côté.',1,'À partir de la charge des ions découverts, intégrée une fois pour le champ et deux fois pour le potentiel.'],
       ['Le courant qui traverse la jonction.',0,'À l’équilibre, aucun courant ne circule ; Poisson donne l’électrostatique.'],
       ['La valeur de $n_i$.',0,'Elle vient du chapitre 3.'],
       ['La durée de vie des porteurs.',0,'Elle relève du chapitre 4.']] }),

  F({ id:'5-10', t:'E', l:[S9],
    q:'Dans la jonction de référence, $N_A = 10^{18}$ cm⁻³ et $N_D = 10^{16}$ cm⁻³. Où se trouve la zone de charge d’espace ?',
    o:[['Surtout du côté N, faiblement dopé : les deux côtés doivent porter la même charge, donc les largeurs sont inversement proportionnelles aux dopages.',1,'$W_p N_A = W_n N_D$ : ici, le côté N porte 99 % de la largeur.'],
       ['Surtout du côté P, fortement dopé.',0,'Le côté fortement dopé n’a besoin que d’une couche mince pour porter la même charge.'],
       ['Également des deux côtés.',0,'Seulement pour une jonction symétrique.'],
       ['Entièrement hors du semi-conducteur.',0,'Elle s’étend de part et d’autre de la jonction métallurgique.']] }),

  F({ id:'5-11', t:'A', l:[S9],
    q:'Pourquoi le cours demande-t-il de savoir comment on établit les largeurs $W_n$ et $W_p$, plutôt que de les mémoriser ?',
    o:[['Parce que la démonstration est le raisonnement que reprennent les capacités du chapitre 7 ; les expressions elles-mêmes sont données à l’examen.',1,'C’est la règle du cours : comprendre comment chaque expression est établie, puis l’utiliser avec assurance.'],
       ['Parce que les largeurs n’ont pas d’importance.',0,'Elles sont nécessaires pour les capacités.'],
       ['Parce qu’on ne peut pas les calculer.',0,'Elles sont calculées dans le chapitre.'],
       ['Parce qu’elles sont toujours égales.',0,'Elles diffèrent du rapport des dopages.']] }),

  F({ id:'5-12', t:'A', l:[S2],
    q:'Avant le contact, les morceaux P et N ont les mêmes bandes. Qu’est-ce qui les distingue ?',
    o:[['Seulement le niveau de Fermi : près de $E_V$ dans le morceau P, près de $E_C$ dans le morceau N ; l’écart vaut $kT\\ln(N_A N_D/n_i^2)$.',1,'Au contact, les niveaux de Fermi s’alignent, et cet écart devient la marche $qV_d$.'],
       ['Le gap.',0,'Le dopage laisse le gap inchangé (chapitre 3).'],
       ['Les masses effectives.',0,'Ce sont des propriétés du cristal, que le dopage ne change pas.'],
       ['Rien du tout.',0,'Leurs niveaux de Fermi diffèrent de 0,835 eV dans le cas de référence.']] }),

  F({ id:'5-13', t:'A', l:[S3],
    q:'Pourquoi la zone de charge d’espace est-elle « désertée » ?',
    o:[['Le champ en chasse les porteurs libres, si bien qu’il n’y reste que les dopants ionisés fixes.',1,'C’est l’approximation de la zone désertée qu’utilise l’équation de Poisson.'],
       ['Parce que les dopants l’ont quittée.',0,'Les dopants sont fixés dans le réseau ; ce sont les porteurs libres qui partent.'],
       ['Parce qu’aucune liaison ne peut s’y rompre.',0,'Des paires y sont générées aussi ; le champ les évacue.'],
       ['Parce qu’elle est faite d’oxyde.',0,'C’est du silicium, simplement vidé de ses porteurs libres.']] }),

  /* ---------- valeurs aléatoires ---------- */
  { id:'5-g1', t:'E', l:[S8],
    gen:function(R){
      var a = R.pick([16,17,18]), d = R.pick([14,15,16]), NA = Math.pow(10,a), ND = Math.pow(10,d), Vd = kT*Math.log(NA*ND/(ni*ni));
      return { q:'Une jonction au silicium à 300 K ($kT/q = 25,9$ mV, $n_i = 10^{10}$ cm⁻³) a $N_A = $ '+pw(NA)+' cm⁻³ et $N_D = $ '+pw(ND)+' cm⁻³. Quelle est sa barrière de potentiel ?',
        o:[[volt(Vd),1,'$V_d = (kT/q)\\ln(N_A N_D/n_i^2)$.'],
           [volt(kT*Math.log(NA*ND/ni)),0,'Ceci divise par $n_i$ au lieu de $n_i^2$.'],
           [volt(kT*Math.log10(NA*ND/(ni*ni))),0,'Ceci utilise un logarithme décimal.'],
           [volt(kT*Math.log(ND/ni)),0,'Ceci ne garde que la part du côté N ; le côté P ajoute $kT\\ln(N_A/n_i)$.']] }; } },

  { id:'5-g2', t:'A', l:[S9],
    gen:function(R){
      var a = R.pick([17,18]), d = R.pick([14,15,16]), r = Math.pow(10, a-d);
      return { q:'Une jonction a $N_A = $ '+pw(Math.pow(10,a))+' cm⁻³ et $N_D = $ '+pw(Math.pow(10,d))+' cm⁻³. Quel est le rapport $W_n/W_p$ des largeurs de la zone de charge d’espace des deux côtés ?',
        o:[[R.sci(r,1),1,'Charges égales des deux côtés : $qN_A W_p = qN_D W_n$, donc $W_n/W_p = N_A/N_D$.'],
           [R.sci(1/r,1),0,'Ceci inverse le rapport : c’est le côté faiblement dopé qui porte la plus grande partie.'],
           [R.sci(Math.sqrt(r),1),0,'Ceci prend une racine carrée ; l’égalité des charges est linéaire en les largeurs.'],
           ['1',0,'Des largeurs égales seulement pour une jonction symétrique.']] }; } }
  ];

  SDP.bank(5, {
    title:'La jonction PN à l’équilibre',
    idea:'Mettons P et N ensemble : les majoritaires diffusent, découvrent des ions fixes, et le champ de ces ions entraîne une dérive qui arrête la diffusion. La jonction devient deux conducteurs séparés par une zone de charge d’espace isolante. Le niveau de Fermi est plat, les bandes se courbent de $qV_d$, et seule une fraction de Boltzmann des porteurs franchit la marche. La barrière de potentiel s’obtient par deux voies : $V_d = (kT/q)\\ln(N_A N_D/n_i^2)$. Ce n’est pas le seuil pratique, et aucun voltmètre ne peut la lire.',
    minutes:20, draw:10, items:items });
})();
