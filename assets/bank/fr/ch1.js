/* Physique des composants semi-conducteurs — banque de questions, chapitre 1 : Phénomènes de transport.
 * Version française de assets/bank/ch1.js (mêmes identifiants). Format : voir assets/quiz-engine.js. */
(function(){
  var F = SDP.fix, R = SDP.R, L = SDP.LF(1);
  var q = 1.602e-19, k = 1.381e-23, m0 = 9.11e-31, e0 = 8.854e-12;
  function num(x){ return (Math.abs(x) >= 0.01 && Math.abs(x) < 1e4) ? R.dec(+x.toPrecision(3)) : R.sci(x, 3); }
  var S_J = L('current-density-j-qnv'), S_DR = L('drift-the-drude-model'), S_V = L('how-fast-do-the-carriers-really-move'),
      S_DI = L('diffusion'), S_E = L('the-einstein-relation'), S_C = L('total-current-and-the-continuity-equation'),
      S_SW = L('case-study-switching-off-a-battery'), S_I = L('introduction-who-carries-the-current');

  var items = [

  F({ id:'1-01', t:'E', l:[S_I],
    q:'Le chapitre 1 étudie le transport avec un « porteur générique » de charge $q$, de densité $n$ et de masse $m$. Pourquoi ne pas commencer par les électrons et les trous ?',
    o:[['Parce que le transport est le même pour tout porteur : les résultats valent pour les électrons d’un métal, pour les trous ou pour des ions.',1,'Ce que sont les porteurs d’un semi-conducteur vient aux chapitres 2 et 3. Les lois du mouvement viennent d’abord, une fois pour toutes.'],
       ['Parce que les trous n’existent pas dans les métaux, donc le chapitre ne peut pas les utiliser.',0,'Vrai pour les métaux, mais ce n’est pas la raison : le chapitre veut des lois valables pour tout porteur.'],
       ['Parce que les électrons et les trous obéissent à des lois du mouvement différentes.',0,'Ils obéissent aux mêmes lois, avec leur propre charge, leur masse et leur mobilité.'],
       ['Parce que le porteur générique est plus facile à mesurer.',0,'Ce n’est pas un objet mesuré, mais une façon d’écrire les lois une seule fois.']] }),

  F({ id:'1-02', t:'E', l:[S_J],
    q:'Que compte la densité de courant $J = qnv$ ?',
    o:[['La charge qui traverse une surface unité par unité de temps : des porteurs de densité $n$, de charge $q$ chacun, se déplaçant à la vitesse $v$.',1,'Pendant $dt$, les porteurs contenus dans une tranche d’épaisseur $v\\,dt$ traversent la section : $qnv\\,dt$ par unité de surface.'],
       ['La charge totale stockée dans le conducteur.',0,'C’est une charge, pas un flux. $J$ est un flux par unité de surface.'],
       ['L’énergie transportée par seconde.',0,'Ce serait une densité de puissance. $J$ s’exprime en A/m².'],
       ['Le nombre de collisions par seconde.',0,'Les collisions fixent la vitesse $v$, mais $J$ compte les charges qui traversent une section.']] }),

  F({ id:'1-03', t:'E', l:[S_DR],
    q:'Dans le modèle de Drude, pourquoi un champ constant donne-t-il une vitesse constante, et non une vitesse qui croît sans fin ?',
    o:[['Parce que les collisions agissent comme une force de frottement : la vitesse croît jusqu’à ce que le frottement équilibre la force du champ.',1,'On obtient la vitesse de dérive $v_d = \\mu E$, avec la mobilité $\\mu = |q|\\tau_c/m$.'],
       ['Parce que le champ s’affaiblit quand les porteurs avancent.',0,'Le champ est constant ici. La limite vient des collisions.'],
       ['Parce que les porteurs n’ont pas de masse.',0,'Ils ont une masse ; elle apparaît dans la mobilité $\\mu = |q|\\tau_c/m$.'],
       ['Parce que la vitesse de la lumière les limite.',0,'Les vitesses de dérive sont minuscules, environ $10^{-4}$ m/s dans le cuivre.']] }),

  F({ id:'1-04', t:'A', l:[S_DR],
    q:'Dans le cuivre, le temps entre collisions vaut $\\tau_c \\approx 2,5\\times10^{-14}$ s. Qu’en déduire pour la loi d’Ohm ?',
    o:[['La dérive stationnaire est atteinte en quelques dizaines de femtosecondes, donc la loi d’Ohm vaut à chaque instant pour tout signal plus lent qu’environ $10^{12}$ Hz.',1,'L’inertie des porteurs ne compte que sur des durées proches de $\\tau_c$.'],
       ['La loi d’Ohm cesse d’être valable au-dessus de 50 Hz.',0,'Elle vaut jusqu’à environ $10^{12}$ Hz ; 50 Hz est extrêmement lent devant $\\tau_c$.'],
       ['Le cuivre n’atteint jamais un régime stationnaire.',0,'Il l’atteint presque aussitôt, en quelques $\\tau_c$.'],
       ['La résistance du cuivre dépend de la fréquence du secteur.',0,'À la fréquence du secteur, les porteurs suivent le champ instantanément.']] }),

  F({ id:'1-05', t:'E', l:[S_DR],
    q:'Les électrons du cuivre ont une mobilité d’environ 44 cm²/(V·s) ; ceux du silicium, environ 1350 cm²/(V·s). Pourquoi le cuivre conduit-il pourtant bien mieux ?',
    o:[['Parce que le cuivre a beaucoup plus de porteurs : $\\sigma = qn\\mu$, et $n$ est des millions de fois plus grand dans le cuivre.',1,'La mobilité mesure la facilité avec laquelle un porteur se déplace ; la conductivité compte aussi combien il y a de porteurs.'],
       ['Parce que les électrons du cuivre vont plus vite entre deux collisions.',0,'Une mobilité plus grande signifierait cela ; ici, ce sont les électrons du silicium les plus mobiles.'],
       ['Parce que le silicium n’a aucun électron libre.',0,'Le silicium en a, peu dans un cristal pur et davantage s’il est dopé, mais bien moins que le cuivre.'],
       ['Parce que la mobilité n’influe pas sur la conductivité.',0,'Elle influe, par $\\sigma = qn\\mu$ ; elle est simplement dominée par $n$.']] }),

  F({ id:'1-06', t:'E', l:[S_V],
    q:'Dans du cuivre parcouru par un fort courant, la vitesse de dérive vaut environ $10^{-4}$ m/s et la vitesse thermique environ $10^{5}$ m/s. Quelle est la bonne image ?',
    o:[['Un mouvement aléatoire très rapide, avec un très léger biais dans la direction du champ.',1,'Le rapport est d’environ $10^{-9}$. Ce mouvement aléatoire est aussi à l’origine de la diffusion.'],
       ['Les porteurs avancent en ligne droite à la vitesse de dérive.',0,'Entre deux collisions, ils filent dans toutes les directions à la vitesse thermique.'],
       ['La vitesse thermique est la vitesse du courant.',0,'Le mouvement thermique est aléatoire et ne porte, à lui seul, aucun courant net.'],
       ['La vitesse de dérive est la plus grande, puisque le champ pousse les porteurs.',0,'Elle est un milliard de fois plus petite.']] }),

  F({ id:'1-07', t:'E', l:[S_DI],
    q:'Aucune force n’agit sur les porteurs, et pourtant ils vont de là où ils sont nombreux vers là où ils sont rares. Pourquoi ?',
    o:[['Chaque porteur se déplace au hasard, mais il en part davantage du côté peuplé : un flux net apparaît, c’est la diffusion.',1,'Le flux vaut $\\Phi = -D\\,dc/dx$ : aucune force, seulement de la statistique.'],
       ['Les porteurs entassés se repoussent par une forte force électrique.',0,'La diffusion n’a besoin d’aucune force ; c’est un effet de comptage du mouvement aléatoire.'],
       ['Un champ caché les pousse le long du gradient.',0,'Il n’y a pas de champ dans la diffusion pure.'],
       ['Ils sont attirés par la région vide.',0,'Rien ne les attire ; il y a simplement plus de départs du côté peuplé.']] }),

  F({ id:'1-08', t:'A', l:[S_DI],
    q:'Le flux de diffusion s’écrit $\\Phi = -D\\,dc/dx$. Que dit le signe moins ?',
    o:[['Les porteurs vont de la forte vers la faible concentration, dans le sens où la concentration décroît.',1,'Si $c$ décroît avec $x$, $dc/dx < 0$ et le flux est positif, vers $+x$.'],
       ['La diffusion ne concerne que les porteurs négatifs.',0,'Le signe concerne le sens du flux, pas la charge.'],
       ['Le flux est toujours négatif.',0,'Son signe dépend du signe du gradient.'],
       ['La diffusion ralentit les porteurs.',0,'Le signe donne un sens, pas un freinage.']] }),

  F({ id:'1-09', t:'E', l:[S_E],
    q:'Pourquoi la mobilité $\\mu$ et le coefficient de diffusion $D$ sont-ils liés par la relation d’Einstein $D/\\mu = kT/q$ ?',
    o:[['Parce que dérive et diffusion sont deux faces de la même marche aléatoire : toutes deux viennent de l’agitation thermique et des collisions.',1,'Le modèle 1D donne $D = kT\\tau_c/m$ et Drude donne $\\mu = |q|\\tau_c/m$ : le rapport vaut $kT/|q|$.'],
       ['Parce qu’on les mesure avec le même instrument.',0,'Le lien est physique, pas expérimental.'],
       ['Parce que ce sont deux constantes de la nature.',0,'Toutes deux dépendent du matériau et de la température ; seul leur rapport est universel à $T$ donnée.'],
       ['Parce que $D$ est défini comme $\\mu$ multiplié par la tension.',0,'$D/\\mu$ vaut $kT/q$, une tension thermique, pas une tension appliquée.']] }),

  F({ id:'1-10', t:'A', l:[S_E],
    q:'Quelle affirmation sur le rapport $D/\\mu$ est vraie ?',
    o:[['À une température donnée, il est le même pour tout porteur et tout matériau : $kT/q \\approx 25,9$ mV à 300 K.',1,'C’est ce qui rend la relation d’Einstein si utile : on mesure un coefficient, on obtient l’autre.'],
       ['Il est plus grand dans les métaux que dans les semi-conducteurs.',0,'Le rapport est universel ; ce sont $D$ et $\\mu$ eux-mêmes qui changent d’un matériau à l’autre.'],
       ['Il ne dépend pas de la température.',0,'Il est proportionnel à $T$.'],
       ['Il est nul à l’équilibre.',0,'À l’équilibre, les courants de dérive et de diffusion se compensent, ce qui est l’autre façon d’établir la relation ; le rapport n’est pas nul.']] }),

  F({ id:'1-11', t:'E', l:[S_C],
    q:'Qu’exprime l’équation de continuité $\\partial c/\\partial t = -\\partial \\Phi/\\partial x$ ?',
    o:[['Un bilan : le nombre de porteurs dans une tranche varie de ce qui entre moins ce qui sort.',1,'Ici, le nombre de porteurs est fixé. Le chapitre 4 ajoute la génération et la recombinaison à cette équation.'],
       ['Que le courant est le même partout.',0,'Ce n’est vrai qu’en régime stationnaire sans sources. En général, le courant varie et la concentration suit.'],
       ['Que les porteurs vont à la vitesse thermique.',0,'L’équation ne dit rien des vitesses ; elle compte des porteurs.'],
       ['Que le champ est nul.',0,'Elle vaut quel que soit le champ.']] }),

  F({ id:'1-12', t:'A', l:[S_C],
    q:'Au chapitre 1, l’équation de continuité n’a pas de terme de génération ni de recombinaison. Pourquoi ?',
    o:[['Parce que le chapitre traite un conducteur dont le nombre de porteurs est fixé ; la génération et la recombinaison arrivent au chapitre 2, et leur terme au chapitre 4.',1,'L’idée et la démonstration sont posées ici ; le terme source s’ajoute une fois connus les porteurs d’un semi-conducteur.'],
       ['Parce que la génération et la recombinaison sont négligeables dans tous les matériaux.',0,'Elles sont essentielles dans les semi-conducteurs, le chapitre 4 le montre.'],
       ['Parce qu’elles se compensent à tout instant.',0,'Elles ne s’équilibrent qu’à l’équilibre.'],
       ['Parce qu’elles ne concernent que la lumière.',0,'La chaleur aussi crée des paires, le chapitre 2 le montre.']] }),

  F({ id:'1-13', t:'E', l:[S_SW],
    q:'Une pile fait circuler un courant dans un fil, puis un interrupteur s’ouvre. Le champ électrique dans le fil disparaît-il aussitôt ?',
    o:[['Non. La charge en excès entretient le champ (loi de Gauss), et les porteurs gardent leur quantité de mouvement un moment.',1,'Drude avec inertie, continuité et Gauss donnent alors pour la charge une équation d’oscillateur amorti.'],
       ['Oui, le champ disparaît dès que la pile est déconnectée.',0,'C’est la réponse naïve que le chapitre interroge : le champ est fixé par les charges, qui ne peuvent pas disparaître instantanément.'],
       ['Oui, parce que le courant s’arrête instantanément.',0,'Le courant non plus ne peut pas s’arrêter instantanément : les porteurs ont de l’inertie.'],
       ['Non, parce que la pile continue d’agir à travers l’interrupteur ouvert.',0,'La pile est hors du circuit ; ce sont les charges déjà présentes dans le fil qui entretiennent le champ.']] }),

  F({ id:'1-14', t:'E', l:[S_SW],
    q:'L’équation de la coupure est celle d’un oscillateur amorti, comme un circuit RLC série. Qui joue chaque rôle ?',
    o:[['La permittivité joue la capacité, l’inertie des porteurs l’inductance, les collisions la résistance.',1,'$\\ddot\\rho + \\dot\\rho/\\tau_c + \\omega_p^2\\rho = 0$, de même forme que $L\\ddot Q + R\\dot Q + Q/C = 0$.'],
       ['Le fil joue l’inductance, la pile la capacité, l’interrupteur la résistance.',0,'L’équation décrit le matériau lui-même, pas le circuit extérieur.'],
       ['Les collisions jouent la capacité.',0,'Les collisions dissipent : elles sont la résistance.'],
       ['Il n’y a pas d’analogie : l’équation est du premier ordre.',0,'En gardant l’inertie, elle devient du second ordre.']] }),

  F({ id:'1-15', t:'A', l:[S_SW],
    q:'Quel nombre unique décide si la charge se relaxe ou oscille après la coupure ?',
    o:[['$\\omega_p\\tau_c$, avec une valeur critique de 1/2.',1,'Très inférieur à 1/2 : relaxation avec le temps diélectrique $\\tau_d = \\varepsilon/\\sigma$. Très supérieur : oscillation plasma, amortie en quelques $\\tau_c$.'],
       ['La longueur du fil.',0,'Chaque point d’un conducteur uniforme évolue pour son compte ; la longueur n’intervient pas.'],
       ['La tension de la pile.',0,'Elle fixe l’amplitude, pas le régime.'],
       ['Le rapport $D/\\mu$.',0,'C’est le rapport d’Einstein, sans rapport avec ce régime.']] }),

  F({ id:'1-16', t:'A', l:[S_SW],
    q:'À l’ouverture d’un interrupteur, un oscilloscope montre souvent une oscillation vers 100 MHz. D’où vient-elle ?',
    o:[['Du circuit : son auto-inductance avec la capacité des contacts. Dans le cuivre, le régime transitoire propre des porteurs est fini en environ 100 fs.',1,'L’auto-inductance d’une vraie boucle, laissée hors du modèle du § 1.9, fixe cette oscillation ; l’oscillation propre des porteurs est bien trop rapide pour être vue.'],
       ['De l’oscillation plasma des électrons du cuivre.',0,'Cette oscillation est vers $10^{16}$ rad/s et s’éteint en environ 100 fs : on ne peut pas la voir à 100 MHz.'],
       ['Des collisions des électrons.',0,'Les collisions amortissent ; elles ne font pas osciller.'],
       ['De la chimie de la pile.',0,'La pile est déconnectée.']] }),

  F({ id:'1-17', t:'E', l:[S_SW],
    q:'Quel est le résultat durable de l’étude de la coupure ?',
    o:[['Le volume d’un conducteur reste neutre : un point neutre reste neutre, et la charge ne peut se trouver que sur les surfaces ou là où le matériau change.',1,'Cette quasi-neutralité resservira au chapitre 4.'],
       ['Les fils de cuivre oscillent pendant des millisecondes après l’ouverture d’un interrupteur.',0,'Le transitoire des porteurs dans le cuivre est fini en environ 100 fs.'],
       ['La charge s’accumule au milieu du fil.',0,'Un point neutre reste neutre ; la charge n’apparaît que sur les surfaces.'],
       ['Le courant s’inverse après l’ouverture de l’interrupteur.',0,'Dans le cuivre, le mouvement est amorti en quelques femtosecondes ; aucune inversion durable ne subsiste.']] }),

  F({ id:'1-18', t:'A', l:[S_SW],
    q:'Qu’est-ce que le temps de relaxation diélectrique $\\tau_d = \\varepsilon/\\sigma$ ?',
    o:[['La constante de temps RC du matériau lui-même : le conducteur décharge sa propre charge interne à travers sa propre résistance.',1,'Pour un barreau de longueur $L$ et de section $S$ : $R = L/\\sigma S$ et $C = \\varepsilon S/L$, donc $RC = \\varepsilon/\\sigma$.'],
       ['Le temps entre deux collisions.',0,'C’est $\\tau_c$.'],
       ['La période de l’oscillation plasma.',0,'C’est $2\\pi/\\omega_p$.'],
       ['Le temps qu’un porteur met à traverser le fil.',0,'Ce temps de transit est bien plus long et ne joue aucun rôle ici.']] }),

  /* ---------- valeurs aléatoires ---------- */
  { id:'1-g1', t:'E', l:[S_J, S_V],
    gen:function(R){
      var I = R.pick([1,2,3,5,10]), n = 8.5e28, v = I*1e6/(q*n);
      return { q:'Un fil de cuivre de section 1 mm² transporte '+I+' A. Le cuivre a $n = 8,5\\times10^{28}$ électrons libres par m³. Quelle est la vitesse de dérive des électrons ?',
        o:[[R.f(v,'m/s'),1,'$v = J/(qn)$ avec $J = I/S = '+I+'\\times10^{6}$ A/m². Moins d’un millimètre par seconde.'],
           [R.f(v*1e6,'m/s'),0,'Ceci garde la section en mm² au lieu de la convertir en m² ($1\\ \\text{mm}^2 = 10^{-6}$ m²).'],
           ['120 km/s',0,'C’est la vitesse thermique des électrons, environ $1,2\\times10^{5}$ m/s : leur mouvement aléatoire, pas leur dérive.'],
           [R.f(I/(q*n),'m/s'),0,'Ceci utilise le courant $I$ au lieu de la densité de courant $J = I/S$.']] }; } },

  { id:'1-g2', t:'E', l:[S_E],
    gen:function(R){
      var mu = R.pick([1350,480,1000,400,1200,250]), T = R.pick([300,350,400,450]), VT = k*T/q, D = mu*VT;
      return { q:'Un porteur a une mobilité $\\mu = '+mu+'$ cm²/(V·s) à $T = '+T+'$ K. Quel est son coefficient de diffusion ?',
        o:[[num(D)+' cm²/s',1,'Einstein : $D = \\mu\\,kT/q$, avec $kT/q = '+num(VT*1000)+'$ mV à '+T+' K.'],
           [num(mu/VT)+' cm²/s',0,'Ceci divise par $kT/q$ au lieu de multiplier : $D/\\mu = kT/q$.'],
           [num(D*1e-4)+' cm²/s',0,'Ceci convertit en m²/s mais garde l’unité cm²/s.'],
           [num(mu*k*(T-273)/q)+' cm²/s',0,'Ceci met la température en °C dans $kT/q$ ; elle doit être en kelvins.']] }; } },

  { id:'1-g3', t:'A', l:[S_DR],
    gen:function(R){
      var tc = R.pick([0.5,1,2,3,4])*1e-13, mu = q*tc/m0*1e4;
      return { q:'Des électrons de masse $m = 9,11\\times10^{-31}$ kg ont un temps moyen entre collisions $\\tau_c = '+R.dec(tc*1e13)+'\\times10^{-13}$ s. Quelle est leur mobilité de Drude ?',
        o:[[num(mu)+' cm²/(V·s)',1,'$\\mu = q\\tau_c/m$ donne des m²/(V·s) ; multiplier par $10^{4}$ pour des cm²/(V·s).'],
           [num(mu*1e-4)+' cm²/(V·s)',0,'C’est la valeur en m²/(V·s), étiquetée cm²/(V·s).'],
           [num(m0/(q*tc))+' cm²/(V·s)',0,'Ceci inverse la formule : $\\mu = q\\tau_c/m$, pas $m/(q\\tau_c)$.'],
           [num(q*q*tc/m0*1e4)+' cm²/(V·s)',0,'Ceci utilise $q^2$ comme dans la conductivité ; la mobilité n’a qu’un seul $q$.']] }; } },

  { id:'1-g4', t:'A', l:[S_SW],
    gen:function(R){
      var nd = R.pick([1e14,1e15,1e16,1e17]), mu = 1350, sig = q*nd*1e6*mu*1e-4, eps = 11.7*e0, td = eps/sig;
      return { q:'Un échantillon de silicium de type n a $10^{'+Math.round(Math.log10(nd))+'}$ électrons libres par cm³, avec $\\mu = 1350$ cm²/(V·s) et une permittivité $\\varepsilon = 11,7\\,\\varepsilon_0$. Quel est son temps de relaxation diélectrique $\\tau_d = \\varepsilon/\\sigma$ ?',
        o:[[R.f(td,'s'),1,'$\\sigma = qn\\mu = '+num(sig)+'$ S/m en unités SI, puis $\\tau_d = \\varepsilon/\\sigma$.'],
           [R.f(e0/sig,'s'),0,'Ceci oublie la permittivité relative 11,7.'],
           [R.f(td*100,'s'),0,'Ceci garde $\\sigma$ en S/cm au lieu de S/m.'],
           [R.f(td*1e6,'s'),0,'Ceci laisse $n$ en cm⁻³ : $10^{6}$ cm⁻³ font 1 m⁻³, donc $\\sigma$ sort un million de fois trop petit.']] }; } }
  ];

  SDP.bank(1, {
    title:'Phénomènes de transport',
    idea:'Un courant se compte : $J = qnv$. Les collisions agissent comme un frottement, donc un champ donne une vitesse de dérive $\\mu E$, d’où la loi d’Ohm. Un gradient de concentration donne la diffusion, issue du même mouvement aléatoire, d’où $D/\\mu = kT/q$. L’équation de continuité tient les comptes. La coupure d’une pile donne un oscillateur amorti, dont la leçon durable est que le volume d’un conducteur reste neutre.',
    minutes:20, draw:10, items:items });
})();
