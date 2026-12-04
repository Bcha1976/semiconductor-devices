/* Physique des composants semi-conducteurs — banque de questions, chapitre 0 : Pourquoi les composants à semi-conducteurs ?
 * Version française de assets/bank/ch0.js (mêmes identifiants). Format : voir assets/quiz-engine.js. */
(function(){
  var F = SDP.fix, L = SDP.LF(0);

  var items = [

  F({ id:'0-01', t:'E', l:[L('physics-as-a-tool-devices-as-the-goal')],
    q:'Le cours s’appelle <i>Physique des composants semi-conducteurs</i>. Quel est son but ?',
    o:[['Comprendre ce qui se passe à l’intérieur des composants ; la physique est l’outil pour y parvenir.',1,'C’est la première idée du cours : les composants sont le but, la physique est la boîte à outils.'],
       ['Enseigner la physique du solide, avec les composants comme exemples.',0,'Tentant, car le cours utilise des résultats de physique du solide. Mais il ne prend à la physique que ce dont un composant a besoin, et s’arrête là.'],
       ['Donner la formule et le principe de fonctionnement de chaque composant.',0,'Le cours dit le contraire : ce n’est pas un manuel, une fiche par composant.'],
       ['Enseigner la fabrication des puces.',0,'La fabrication est racontée comme contexte. Sa physique relève des cours de technologie.']] }),

  F({ id:'0-02', t:'E', l:[L('many-devices-one-material')],
    q:'Redresseurs, transistors, LED, cellules solaires et mémoires ont des fonctions très différentes. Pourquoi un seul cours peut-il les couvrir ?',
    o:[['Ils sont tous faits de semi-conducteurs, et les mêmes mécanismes du matériau les font fonctionner.',1,'Beaucoup de composants, un seul matériau : c’est pourquoi le semi-conducteur est le vrai sujet du cours.'],
       ['Ils sont tous utilisés dans les mêmes circuits.',0,'Leurs circuits sont très différents. Ce qu’ils partagent, c’est le matériau et ses mécanismes.'],
       ['Ils amplifient tous un signal.',0,'Certains seulement. Un redresseur ou une cellule mémoire n’amplifie pas.'],
       ['Ils ont tous été inventés aux Bell Labs.',0,'Leurs histoires s’étalent sur un siècle et de nombreux laboratoires.']] }),

  F({ id:'0-03', t:'E', l:[L('beneath-the-cartoon-the-engineers-level')],
    q:'Une vidéo animée claire explique le fonctionnement d’un transistor. Selon le cours, que ne peut <b>pas</b> dire un tel « dessin animé » ?',
    o:[['Combien de courant passe, à quelle vitesse, quand l’image cesse d’être vraie, et quoi changer pour améliorer le composant.',1,'Un dessin animé dit ce qui se passe. Un ingénieur qui conçoit, dimensionne ou diagnostique a besoin des mécanismes et de leurs équations.'],
       ['À quoi sert le composant.',0,'Une bonne vidéo le dit très bien. Le cours recommande même de telles images comme premier contact.'],
       ['Le mécanisme général du composant.',0,'Le dessin animé donne exactement cela, qualitativement. Ce qui lui manque, ce sont les quantités et les limites.'],
       ['Rien : une bonne vidéo suffit à un ingénieur.',0,'C’est l’idée que le cours combat : une première couche n’est pas l’image complète.']] }),

  F({ id:'0-04', t:'E', l:[L('a-framework-not-a-catalogue')],
    q:'En 21 heures, le cours ne peut pas couvrir tous les composants. Que donne-t-il à la place ?',
    o:[['Un cadre : une façon de poser les questions et les outils pour y répondre, construits sur deux composants prototypes.',1,'Une fois acquis, ce cadre s’applique à des composants que le cours ne cite jamais.'],
       ['Un court résumé de chaque composant.',0,'Ce serait un catalogue, ce que le cours refuse précisément d’être.'],
       ['Seulement les composants les plus récents, car les anciens sont dépassés.',0,'Le cours garde les composants dont les idées durent : la technologie change vite, les mécanismes beaucoup moins.'],
       ['Une liste de formules à mémoriser.',0,'Les formules ne sont pas à mémoriser ; ce qui compte, c’est la façon dont elles sont établies.']] }),

  F({ id:'0-05', t:'E', l:[L('a-framework-not-a-catalogue')],
    q:'Quels sont les deux composants prototypes de ce cours ?',
    o:[['La jonction PN et le transistor bipolaire.',1,'La jonction PN contient toutes les idées du cadre, et le transistor bipolaire est fait de deux jonctions qui partagent une base.'],
       ['Le transistor MOS et la LED.',0,'Le transistor MOS n’est volontairement pas traité ; la LED apparaît comme une application de la jonction.'],
       ['La diode à vide et la triode.',0,'Elles appartiennent à l’histoire racontée au chapitre 0, pas au cours lui-même.'],
       ['La cellule solaire et la mémoire flash.',0,'Ce sont des applications ou du contexte ; aucune n’est un prototype du cours.']] }),

  F({ id:'0-06', t:'A', l:[L('a-framework-not-a-catalogue')],
    q:'Le transistor MOS fait fonctionner presque tous les circuits numériques, et pourtant le cours ne le traite pas. Pourquoi ?',
    o:[['C’est un choix : une fois maîtrisés les porteurs, les courants, les jonctions et l’équation de continuité, le MOS devient accessible plus tard.',1,'Le cours le dit clairement : c’est un choix, pas un oubli.'],
       ['Parce que le transistor MOS est dépassé.',0,'Bien au contraire : c’est l’outil quotidien de la microélectronique.'],
       ['Parce que sa physique est inconnue.',0,'Sa physique est bien connue ; elle sort simplement des 21 heures.'],
       ['Parce qu’il n’est pas fait de semi-conducteur.',0,'Il est fait de silicium, surmonté d’un oxyde.']] }),

  F({ id:'0-07', t:'E', l:[L('the-three-cornerstones-of-the-course')],
    q:'Quelles sont les trois questions, piliers du cours, posées à chaque composant ?',
    o:[['Quels courants circulent, combien il y a de porteurs, et quelle équation les relie dans le temps et l’espace.',1,'Les courants, les concentrations de porteurs et l’équation de continuité : chaque chapitre construit l’un d’eux ou les utilise.'],
       ['Quel matériau, quelle taille, quel prix.',0,'Ce sont des questions de technologie et de marché, racontées comme contexte au chapitre 0.'],
       ['Quelle tension, quelle puissance, quel rendement.',0,'Ce sont des questions de circuit. Le cours descend en dessous, jusqu’aux porteurs.'],
       ['Qui l’a inventé, quand et où.',0,'L’histoire est le contexte du chapitre 0, pas le cadre.']] }),

  F({ id:'0-08', t:'A', l:[L('the-three-cornerstones-of-the-course')],
    q:'Quels chapitres construisent les trois piliers ?',
    o:[['Les courants au chapitre 1 ; les concentrations de porteurs aux chapitres 2 et 3 ; l’équation de continuité au chapitre 1, développée en équation ambipolaire au chapitre 4.',1,'Une fois les trois en place, les chapitres 5 à 8 les appliquent à la jonction et au transistor.'],
       ['Les trois au chapitre 0.',0,'Le chapitre 0 ne fait que les nommer ; les chapitres suivants les construisent.'],
       ['Les courants au chapitre 5, les concentrations au chapitre 6, l’équation au chapitre 8.',0,'Ces chapitres utilisent les piliers ; ils ne les construisent pas.'],
       ['Seulement dans les annexes.',0,'Les annexes vont au-delà du programme ; les piliers en sont le cœur.']] }),

  F({ id:'0-09', t:'E', l:[L('from-vacuum-tubes-to-transistors-a-short-history')],
    q:'Avant le transistor, quel composant assurait les deux fonctions de base de l’électronique, commuter et amplifier ?',
    o:[['Le tube à vide : la triode, dont la grille commande un courant important avec une faible tension.',1,'La triode de De Forest (1906) commutait pour les machines à calculer et amplifiait pour le réseau téléphonique.'],
       ['Le relais seul.',0,'Un relais commute, mais il n’amplifie pas un signal de façon continue.'],
       ['La lampe à incandescence.',0,'La lampe d’Edison (1879) a conduit à l’effet Edison, le point de départ ; ce n’est ni un commutateur ni un amplificateur.'],
       ['Le détecteur à galène (« moustache de chat »).',0,'Il redressait les signaux radio, mais ne pouvait ni amplifier ni être conçu, puisque personne ne le comprenait.']] }),

  F({ id:'0-10', t:'A', l:[L('from-vacuum-tubes-to-transistors-a-short-history')],
    q:'Le détecteur à cristal (« moustache de chat ») fonctionnait dans les premières radios. Pourquoi est-ce une leçon pour un ingénieur ?',
    o:[['Il redressait, mais personne ne comprenait pourquoi, donc personne ne pouvait le concevoir ni l’améliorer.',1,'Un composant qu’on ne comprend pas ne peut pas être conçu : c’est la motivation de tout le cours.'],
       ['Il était trop cher à fabriquer.',0,'Il était bon marché ; son problème est qu’on ne le comprenait pas.'],
       ['Il ne fonctionnait qu’à très basse température.',0,'Il fonctionnait à température ambiante.'],
       ['Il était breveté et ne pouvait pas être copié.',0,'Sa limite était la compréhension, pas le droit.']] }),

  F({ id:'0-11', t:'E', l:[L('from-vacuum-tubes-to-transistors-a-short-history')],
    q:'Aux Bell Labs, le groupe de Shockley cherchait à faire une version solide de la grille du tube à vide. Qu’en est-il sorti en décembre 1947 ?',
    o:[['En étudiant l’échec de cet effet de champ, Bardeen et Brattain ont trouvé un autre effet : le transistor à pointes, avec un gain en puissance.',1,'Le premier transistor est né de la compréhension d’un échec. Shockley a ensuite établi le transistor à jonctions (1948–1949, réalisé en 1951).'],
       ['Le premier transistor MOS, exactement comme prévu.',0,'L’effet de champ a échoué en 1947 ; le transistor MOS est venu en 1959–1960, avec Atalla et Kahng.'],
       ['Le premier circuit intégré.',0,'Ce sont Kilby en 1958 et Noyce en 1959.'],
       ['La première LED.',0,'La LED a une histoire séparée ; 1947 est l’année du transistor.']] }),

  F({ id:'0-12', t:'A', l:[L('from-vacuum-tubes-to-transistors-a-short-history')],
    q:'Quelle affirmation sur l’histoire du transistor MOS est correcte ?',
    o:[['Atalla et Kahng ont réalisé le premier transistor MOS qui fonctionne, aux Bell Labs en 1959, grâce à l’interface propre entre silicium et oxyde.',1,'Il réalisait l’effet de champ qui avait échoué en 1947 : une version solide de la grille du tube à vide. Le CMOS a suivi en 1963.'],
       ['Shockley l’a inventé en 1947.',0,'En 1947, l’effet de champ a échoué ; Bardeen et Brattain ont trouvé le transistor à pointes à la place.'],
       ['Il est venu avant le transistor bipolaire.',0,'Il est venu environ douze ans après le transistor à pointes.'],
       ['Il a été inventé pour les cellules solaires.',0,'Il a été inventé comme composant d’amplification et de commutation.']] }),

  F({ id:'0-13', t:'E', l:[L('modern-devices-technologies-and-markets')],
    q:'Quelles sont les quatre briques de base des composants à semi-conducteurs ?',
    o:[['Le contact métal–semi-conducteur, la jonction PN, l’hétérojonction et la structure MOS.',1,'Le cours en développe une en profondeur, la jonction PN ; les autres sont nommées.'],
       ['La résistance, le condensateur, la bobine et la diode.',0,'Ce sont des composants de circuit, pas les briques physiques des composants.'],
       ['Le silicium, le germanium, l’arséniure de gallium et le carbone.',0,'Ce sont des matériaux. Les briques sont les jonctions et les structures qu’on en fait.'],
       ['L’émetteur, la base, le collecteur et le substrat.',0,'Ce sont les régions d’un transistor bipolaire.']] }),

  F({ id:'0-14', t:'E', l:[L('how-a-chip-is-made')],
    q:'Dans la fabrication des puces, que fait une machine EUV ?',
    o:[['La lithographie : elle imprime le motif du circuit, avec une lumière de 13,5 nm.',1,'La gravure, le dopage et le dépôt sont des étapes séparées. L’EUV est l’étape d’impression.'],
       ['La gravure du silicium.',0,'Une confusion fréquente : la gravure est une étape séparée qui suit la lithographie.'],
       ['La croissance du cristal de silicium.',0,'Le cristal est tiré par la méthode de Czochralski, bien avant toute lithographie.'],
       ['Le dopage de la plaquette.',0,'Le dopage se fait par diffusion ou par implantation ionique, pas par la machine EUV.']] }),

  F({ id:'0-15', t:'E', l:[L('how-a-chip-is-made')],
    q:'Un fabricant annonce une technologie « 3 nm ». Que signifie « 3 nm » ?',
    o:[['Le nom d’une génération technologique (un nœud) ; aucune dimension du transistor ne vaut 3 nm.',1,'Depuis 2010 environ, les noms des nœuds suivent la suite historique plutôt qu’une longueur physique.'],
       ['La longueur de la grille du transistor.',0,'C’était à peu près vrai il y a des décennies ; aujourd’hui les dimensions réelles sont plus grandes que le nom du nœud.'],
       ['L’épaisseur de la plaquette.',0,'Une plaquette fait une fraction de millimètre d’épaisseur.'],
       ['La longueur d’onde de la lumière de lithographie.',0,'La lumière EUV fait 13,5 nm, pas 3 nm.']] }),

  F({ id:'0-16', t:'A', l:[L('how-a-chip-is-made')],
    q:'Quel ordre des étapes de fabrication des puces est correct ?',
    o:[['Sable → silicium polycristallin → lingot Czochralski → plaquettes → front end (oxydation, lithographie, gravure, dopage, dépôt) → back end (interconnexions) → puces.',1,'C’est le flux décrit au chapitre 0, comme contexte pour l’ingénieur.'],
       ['Plaquettes → lingot → sable → puces.',0,'C’est l’ordre inverse : le lingot est tiré d’abord, puis découpé en plaquettes.'],
       ['Lithographie → croissance du cristal → dopage → plaquettes.',0,'La lithographie travaille sur une plaquette finie ; le cristal est tiré en premier.'],
       ['Les interconnexions d’abord, puis les transistors.',0,'Les transistors sont faits d’abord (front end), les interconnexions en dernier (back end).']] }),

  F({ id:'0-17', t:'A', l:[L('physics-as-a-tool-devices-as-the-goal')],
    q:'La technologie change très vite. Selon le cours, qu’est-ce qui change beaucoup moins ?',
    o:[['La physique sous-jacente : les mécanismes et les idées derrière les composants.',1,'C’est pourquoi le cours vise une compréhension des composants qui ne vieillit pas.'],
       ['Les noms des nœuds technologiques.',0,'Ils changent à chaque génération.'],
       ['La taille des transistors.',0,'Les dimensions ont été divisées par plus de 100 depuis 1971.'],
       ['Les leaders du marché.',0,'Les marchés changent vite ; le cours les laisse comme contexte.']] })
  ];

  SDP.bank(0, {
    title:'Pourquoi les composants à semi-conducteurs ?',
    idea:'Le but, ce sont les composants, pas la physique : la physique est l’outil. Le cours ne peut pas couvrir tous les composants ; il construit donc un cadre sur deux prototypes, la jonction PN et le transistor bipolaire, et sur trois piliers : les courants, les concentrations de porteurs et l’équation de continuité. Un dessin animé dit ce qui se passe ; un ingénieur a besoin de combien, à quelle vitesse, et jusqu’où c’est vrai.',
    minutes:10, draw:8, items:items });
})();
