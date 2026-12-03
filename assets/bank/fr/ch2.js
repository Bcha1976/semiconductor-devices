/* Physique des composants semi-conducteurs — banque de questions, chapitre 2 : Semi-conducteurs à l’équilibre, vue qualitative.
 * Version française de assets/bank/ch2.js (mêmes identifiants). Silicium à 300 K : kT = 26 meV, Eg = 1,12 eV, ni = 1e10 cm-3. */
(function(){
  var F = SDP.fix, R = SDP.R, L = SDP.LF(2);
  var kB = 8.617e-5;
  function pw(x){ return '$10^{' + Math.round(Math.log10(x)) + '}$'; }
  function dens(x){ return R.sci(x, 2) + ' cm⁻³'; }
  var S1 = L('what-we-observe'), S2 = L('bonding-at-absolute-zero-metal-and-semiconductor'), S3 = L('what-metals-teach-us'),
      S4 = L('heat-breaks-bonds-electronhole-pairs'), S6 = L('the-hole-a-new-carrier-a-new-kind-of-electricity'), S7 = L('recombination'),
      S8 = L('equilibrium-generation-balances-recombination'), S9 = L('n-and-p-doping-the-picture-at-absolute-zero'),
      S10 = L('the-solid-imposes-its-rules-a-hydrogen-atom-inside-silicon'), S11 = L('doping-a-pure-semiconductor-do-the-concentrations-simply-add'),
      S12 = L('three-laws-for-two-unknowns-majority-and-minority-carriers'), S13 = L('what-is-still-missing');

  var items = [

  F({ id:'2-01', t:'E', l:[S1],
    q:'Quand on chauffe un métal, sa résistivité augmente. Que se passe-t-il pour un semi-conducteur pur ?',
    o:[['Sa résistivité diminue, et fortement.',1,'Ce comportement opposé est la première observation que le chapitre doit expliquer.'],
       ['Sa résistivité augmente aussi, mais plus vite.',0,'C’est le comportement d’un métal. Un semi-conducteur fait l’inverse.'],
       ['Sa résistivité ne change pas.',0,'Elle change de plusieurs ordres de grandeur avec la température.'],
       ['Il devient supraconducteur.',0,'Rien de tel ne se produit quand on chauffe.']] }),

  F({ id:'2-02', t:'E', l:[S3],
    q:'Dans un semi-conducteur, la résistivité diminue quand on chauffe, alors que la mobilité, comme dans un métal, diminue aussi. Que nous oblige alors à conclure $\\rho = 1/(qn\\mu)$ ?',
    o:[['Le nombre de porteurs $n$ doit augmenter avec la température : la chaleur crée des porteurs.',1,'C’est la leçon des métaux : leur $n$ est fixe. Dans un semi-conducteur, $n$ doit croître, et plus vite que $\\mu$ ne baisse.'],
       ['La charge des porteurs augmente avec la température.',0,'La charge $q$ est fixe.'],
       ['La mobilité doit en fait augmenter.',0,'Les collisions avec le réseau qui vibre augmentent avec la température : $\\mu$ diminue.'],
       ['La formule ne s’applique pas aux semi-conducteurs.',0,'Elle s’applique ; elle nous dit simplement que $n$ n’est pas constant.']] }),

  F({ id:'2-03', t:'E', l:[S2],
    q:'Le silicium pur au zéro absolu : est-il conducteur ?',
    o:[['Non : chaque électron est engagé dans une liaison, il n’y a donc aucun porteur libre ; c’est un isolant.',1,'Contrairement à un métal, dont la liaison elle-même libère des électrons, le silicium doit rompre des liaisons pour conduire.'],
       ['Oui, comme tout métal.',0,'La liaison métallique donne des électrons libres ; les liaisons covalentes du silicium les retiennent tous.'],
       ['Oui, mais seulement pour les trous.',0,'Au zéro absolu, il n’y a pas de trous non plus : aucune liaison n’est rompue.'],
       ['Cela dépend de la taille de l’échantillon.',0,'C’est une propriété de la liaison, pas de la taille.']] }),

  F({ id:'2-04', t:'E', l:[S4],
    q:'À température ambiante, $kT \\approx 26$ meV, quarante fois moins que les 1,12 eV nécessaires pour rompre une liaison du silicium. Comment des liaisons peuvent-elles se rompre ?',
    o:[['Par la statistique : de rares fluctuations dans la queue de la distribution thermique atteignent 1,12 eV, et un cristal contient environ $10^{23}$ liaisons par cm³.',1,'Une probabilité minuscule multipliée par un nombre énorme de liaisons donne un nombre mesurable de paires.'],
       ['Par la lumière seulement ; la chaleur ne peut pas rompre de liaisons.',0,'La chaleur le fait, par de rares fluctuations. La lumière est une autre voie, étudiée au chapitre 4.'],
       ['Chaque liaison accumule lentement de l’énergie jusqu’à rompre.',0,'L’énergie ne s’accumule pas petit à petit ; une seule grande fluctuation rompt la liaison.'],
       ['La valeur 1,12 eV est fausse ; les liaisons sont bien plus faibles.',0,'La valeur est mesurée. La réponse est dans la statistique.']] }),

  F({ id:'2-05', t:'A', l:[S4],
    q:'Le diamant a la même structure que le silicium, mais un gap cinq fois plus grand ($E_g/kT \\approx 212$ contre 43). Qu’en résulte-t-il ?',
    o:[['Pratiquement aucune liaison ne se rompt à température ambiante : le diamant est un isolant.',1,'La probabilité dépend exponentiellement de $E_g/kT$ : un gap cinq fois plus grand donne un nombre de paires astronomiquement plus petit.'],
       ['Le diamant conduit cinq fois moins que le silicium.',0,'La dépendance est exponentielle, pas proportionnelle : le rapport est de nombreux ordres de grandeur.'],
       ['Le diamant conduit mieux, car ses liaisons sont plus fortes.',0,'Des liaisons plus fortes se rompent moins souvent, donc moins de porteurs.'],
       ['Le diamant est un métal.',0,'Ses électrons sont tous retenus dans des liaisons.']] }),

  F({ id:'2-06', t:'E', l:[S6],
    q:'Qu’est-ce qu’un trou ?',
    o:[['Une liaison incomplète. Les électrons liés voisins peuvent y sauter, si bien que la lacune se déplace comme un porteur de charge $+q$.',1,'Une nouvelle sorte d’électricité : un porteur positif qui se déplace par un relais d’électrons liés, ce qui le rend moins mobile que l’électron libre.'],
       ['Un ion positif du cristal.',0,'Les ions sont fixes ; le trou se déplace.'],
       ['Un positon à l’intérieur du cristal.',0,'Ce n’est pas une particule venue de l’extérieur ; c’est un électron qui manque dans une liaison.'],
       ['Un espace vide entre les atomes.',0,'C’est un électron de liaison manquant, pas un vide dans le réseau.']] }),

  F({ id:'2-07', t:'A', l:[S6],
    q:'Pourquoi le trou est-il moins mobile que l’électron libre dans le silicium (environ 460 contre 1350 cm²/(V·s)) ?',
    o:[['Parce que le trou se déplace par un relais d’électrons liés qui sautent de liaison en liaison, ce qui est plus difficile que le mouvement d’un électron libre.',1,'C’est l’image du chapitre 2 ; le chapitre 3 la reformule avec la masse effective.'],
       ['Parce que le trou est plus lourd qu’un proton.',0,'Le trou n’est pas un ion ; sa « masse » est une grandeur effective proche de celle d’un électron.'],
       ['Parce que les trous ne heurtent que des électrons.',0,'Sa mobilité plus faible vient de sa façon de se déplacer, à travers les liaisons.'],
       ['Les trous ne sont pas moins mobiles ; ils le sont tout autant.',0,'Dans le silicium, ils sont environ trois fois moins mobiles.']] }),

  F({ id:'2-08', t:'E', l:[S7],
    q:'Le chapitre établit le taux de recombinaison $R = \\alpha np$. Quelle est l’étape clé ?',
    o:[['Un électron ne disparaît qu’en rencontrant un trou : sa probabilité par unité de temps croît avec $p$, donc $R = n/\\tau_n$ avec $1/\\tau_n = \\alpha p$.',1,'La durée de vie lue comme une probabilité, plus le besoin d’un partenaire, donne un taux proportionnel aux deux densités.'],
       ['$R$ est simplement défini comme $\\alpha np$.',0,'Le chapitre ne le définit pas : il l’établit à partir de la durée de vie et du besoin d’un partenaire.'],
       ['La recombinaison ne dépend que de la température.',0,'C’est la génération. La recombinaison a besoin d’un partenaire, elle dépend donc de $n$ et de $p$.'],
       ['$R$ est proportionnel à $n + p$.',0,'Un électron a besoin d’un trou : le taux suit le produit, pas la somme.']] }),

  F({ id:'2-09', t:'E', l:[S8],
    q:'La génération n’a besoin d’aucun partenaire ; la recombinaison en a besoin d’un. Qu’est-ce que l’équilibre ?',
    o:[['Un équilibre dynamique : des paires sont créées et détruites au même rythme, $G = R$ ; les densités sont entretenues par la température.',1,'Rien ne s’arrête ; les deux flux se compensent.'],
       ['Un état où aucune paire n’est créée ni détruite.',0,'Des paires sont créées et détruites sans cesse ; seuls leurs nombres sont stables.'],
       ['Un état sans porteurs libres.',0,'C’est le zéro absolu. À l’équilibre à 300 K, les porteurs existent et se renouvellent sans cesse.'],
       ['Un état où $n = 0$ et $p = 0$.',0,'À l’équilibre, $np = n_i^2$, loin de zéro.']] }),

  F({ id:'2-10', t:'E', l:[S8, S11],
    q:'Comment le chapitre obtient-il la loi d’action de masse $n_0 p_0 = n_i^2$ sans aucune théorie des bandes ?',
    o:[['La génération ne dépend que du matériau et de la température, donc à l’équilibre $\\alpha n_0 p_0 = G = \\alpha n_i^2$ dans tout échantillon à cette température.',1,'Le cristal pur fixe $G = \\alpha n_i^2$ ; le dopage ne change pas $G$ ; le produit est donc le même.'],
       ['À partir de la distribution de Fermi–Dirac.',0,'C’est la voie du chapitre 3, qui retrouve la même loi avec les bandes.'],
       ['En mesurant $n$ et $p$ dans de nombreux échantillons.',0,'Les mesures la confirment, mais le chapitre l’établit à partir de l’équilibre.'],
       ['À partir de la loi d’Ohm.',0,'La loi d’Ohm concerne les courants, pas l’équilibre des paires.']] }),

  F({ id:'2-11', t:'E', l:[S9],
    q:'Un atome de phosphore remplace un atome de silicium. Que devient son cinquième électron à température ambiante ?',
    o:[['Il est libéré : faiblement lié, il devient un électron libre, et un ion positif fixe reste en place.',1,'Le phosphore est un donneur ; le bore, avec un électron de moins, est un accepteur.'],
       ['Il forme une cinquième liaison.',0,'Chaque voisin silicium n’a que quatre liaisons à partager ; le cinquième électron est en trop.'],
       ['Il se recombine aussitôt avec un trou.',0,'À température ambiante, il est libéré et reste libre en moyenne.'],
       ['Il crée une paire électron–trou.',0,'Ioniser un donneur donne un seul porteur, pas une paire : aucune liaison n’est rompue.']] }),

  F({ id:'2-12', t:'E', l:[S10],
    q:'Pourquoi si peu d’énergie (quelques dizaines de meV) suffit-elle à libérer l’électron supplémentaire du donneur ?',
    o:[['Il est lié comme un atome d’hydrogène placé dans le silicium : la permittivité $\\varepsilon$ du milieu affaiblit l’attraction, et la liaison est minuscule.',1,'Le solide impose ses règles : le modèle hydrogénoïde donne environ 26 meV ; on mesure 45 meV pour le phosphore.'],
       ['Parce que l’électron est loin de tous les atomes.',0,'Son orbite est large parce que la liaison est faible, pas l’inverse.'],
       ['Parce que le phosphore est radioactif.',0,'Il ne l’est pas ; l’effet est purement électrostatique.'],
       ['Parce que le gap du silicium est petit.',0,'L’énergie de liaison du donneur est bien plus petite que le gap ; elle est fixée par l’image hydrogénoïde.']] }),

  F({ id:'2-13', t:'E', l:[S11],
    q:'Le silicium pur a $n = p = 10^{10}$ cm⁻³. On ajoute $10^{16}$ donneurs par cm³. Les concentrations s’ajoutent-elles simplement, en laissant $p = 10^{10}$ cm⁻³ inchangé ?',
    o:[['Non : la loi d’action de masse tient toujours, donc les électrons en plus font recombiner les trous ; $p$ tombe à $10^{4}$ cm⁻³.',1,'Le dopage ajoute des électrons et retire des trous. C’est un fait très important.'],
       ['Oui : les trous ne sont pas affectés par les donneurs.',0,'Ils le sont : plus d’électrons, c’est plus de recombinaison, donc moins de trous.'],
       ['Non : $p$ augmente aussi, pour garder la neutralité.',0,'Ce sont les donneurs ionisés qui assurent la neutralité. Les trous diminuent.'],
       ['Non : tous les trous disparaissent, $p = 0$.',0,'La chaleur génère toujours des trous ; leur densité baisse mais jamais jusqu’à zéro.']] }),

  F({ id:'2-14', t:'E', l:[S12],
    q:'Quelles trois équations sortent du chapitre 2 pour un échantillon dopé ?',
    o:[['La loi d’action de masse, l’équation de neutralité et l’ionisation totale.',1,'Avec un dopage très supérieur à $n_i$, elles donnent les densités de majoritaires et de minoritaires.'],
       ['La loi d’Ohm, la relation d’Einstein et la continuité.',0,'Elles viennent du chapitre 1.'],
       ['Fermi–Dirac, la densité d’états et le gap.',0,'Ce sont les outils du chapitre 3.'],
       ['Poisson, Gauss et Kirchhoff.',0,'Elles ne donnent pas les densités de porteurs à l’équilibre.']] }),

  F({ id:'2-15', t:'A', l:[S12],
    q:'Pur ou dopé ; intrinsèque ou extrinsèque. Est-ce la même distinction ?',
    o:[['Non. Pur ou dopé décrit le matériau ; intrinsèque ou extrinsèque décrit quels porteurs dominent. Un échantillon dopé devient intrinsèque s’il est assez chaud.',1,'Deux dualités différentes : quand $n_i$ dépasse le dopage, les paires issues des liaisons sont plus nombreuses que les porteurs issus des dopants.'],
       ['Oui, ce sont deux noms pour la même chose.',0,'Une confusion fréquente. Un échantillon dopé peut se comporter en intrinsèque à haute température.'],
       ['Oui, sauf au zéro absolu.',0,'La différence se voit à haute température, pas au zéro absolu.'],
       ['Non : intrinsèque veut dire de type p, extrinsèque de type n.',0,'Les échantillons de type n comme de type p sont extrinsèques dans leur domaine de fonctionnement.']] }),

  F({ id:'2-16', t:'A', l:[S13],
    q:'Que laisse le chapitre 2 au chapitre 3 ?',
    o:[['La valeur de $n_i$, sa variation avec la température, et la loi exacte d’ionisation des dopants.',1,'Le chapitre 2 donne l’image et les lois ; le chapitre 3 calcule les nombres avec les bandes et la statistique.'],
       ['La loi d’action de masse.',0,'Le chapitre 2 l’établit ; le chapitre 3 la retrouve avec sa valeur.'],
       ['La définition du trou.',0,'Elle est donnée au chapitre 2.'],
       ['Les mécanismes réels de recombinaison.',0,'Ils viennent au chapitre 4.']] }),

  /* ---------- valeurs aléatoires ---------- */
  { id:'2-g1', t:'E', l:[S12],
    gen:function(R){
      var e = R.pick([14,15,16,17,18]), Nd = Math.pow(10, e), ni = 1e10, p = ni*ni/Nd;
      var typ = R.pick(['n','p']);
      var dop = typ === 'n' ? 'donneurs' : 'accepteurs', min = typ === 'n' ? 'trous' : 'électrons';
      return { q:'Du silicium à 300 K ($n_i = 10^{10}$ cm⁻³) est dopé avec '+pw(Nd)+' '+dop+' par cm³, tous ionisés. Quelle est la densité des '+min+', les porteurs minoritaires ?',
        o:[[dens(p),1,'Densité des majoritaires = dopage ; densité des minoritaires = $n_i^2$ divisé par le dopage.'],
           [dens(ni),0,'Ceci suppose que les concentrations s’ajoutent simplement, en laissant la densité des minoritaires inchangée. La loi d’action de masse l’interdit.'],
           [dens(Nd),0,'C’est la densité des majoritaires.'],
           ['0 cm⁻³',0,'Le dopage réduit les minoritaires, mais la chaleur continue d’en générer : leur densité ne tombe jamais à zéro.']] }; } },

  { id:'2-g2', t:'A', l:[S4],
    gen:function(R){
      var T2 = R.pick([310,320,330,350,400]), Eg = 1.12, f = Math.exp(Eg/kB*(1/300 - 1/T2));
      var fmt = function(x){ return x < 1000 ? R.dec(+x.toPrecision(2)) : R.sci(x, 2); };
      return { q:'La probabilité qu’une fluctuation atteigne le gap du silicium ($E_g = 1,12$ eV) varie comme $e^{-E_g/kT}$. Par combien est-elle multipliée de 300 K à '+T2+' K ?',
        o:[['environ '+fmt(f),1,'$e^{-E_g/kT_2}/e^{-E_g/kT_1} = \\exp[(E_g/k)(1/T_1 - 1/T_2)]$ : un petit échauffement, un grand facteur.'],
           ['environ '+R.dec(+(T2/300).toFixed(2)),0,'Ceci suppose une variation proportionnelle à $T$. La dépendance est exponentielle.'],
           ['environ '+fmt(Math.exp(Eg/kB*(1/300 - 1/T2)/2)),0,'Ceci utilise $E_g/2$ ; la probabilité d’atteindre tout le gap fait intervenir $E_g$.'],
           ['environ '+fmt(1/f).replace(/^1$/,'1,0'),0,'C’est l’inverse : chauffer rend la fluctuation plus probable, pas moins.']] }; } }
  ];

  SDP.bank(2, {
    title:'Semi-conducteurs à l’équilibre : vue qualitative',
    idea:'Un semi-conducteur conduit mieux à chaud, contrairement à un métal : ses porteurs sont créés par la chaleur. Une fluctuation rare rompt une liaison et donne un électron et un trou, un nouveau porteur. La recombinaison a besoin d’un partenaire, $R = \\alpha np$ ; la génération non. Leur équilibre donne la loi d’action de masse $n_0 p_0 = n_i^2$. Un dopant est un atome d’hydrogène dans le silicium, libéré par quelques dizaines de meV. Le dopage ajoute des électrons et retire des trous : les densités ne s’ajoutent pas simplement.',
    minutes:20, draw:10, items:items });
})();
