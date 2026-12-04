/* Physique des composants semi-conducteurs — banque de questions, chapitre 6 : La jonction PN hors équilibre.
 * Version française de assets/bank/ch6.js (mêmes identifiants). Diode de référence : J0 = 2,1e-12 A/cm2, kT/q = 25,9 mV. */
(function(){
  var F = SDP.fix, R = SDP.R, L = SDP.LF(6);
  var kT = 0.02585;
  function num(x){ return (Math.abs(x) >= 0.01 && Math.abs(x) < 1e4) ? R.dec(+x.toPrecision(3)) : R.sci(x, 2); }
  var S1 = L('what-changes-when-a-voltage-is-applied'), S2 = L('where-the-voltage-drops'), S3 = L('the-barrier-and-the-four-crossing-fluxes'),
      S4 = L('the-bands-under-bias'), S6 = L('the-minority-densities-at-the-edges'), S8 = L('from-the-lamp-to-the-junction'),
      S9 = L('the-neutral-regions-minority-carriers-diffuse'), S10 = L('the-shockley-law-of-the-long-diode'), S11 = L('worked-example-the-short-diode'),
      S13 = L('the-characteristic-and-its-limits'), S15 = L('the-photovoltaic-effect'), S16 = L('the-light-emitting-diode'),
      S17 = L('a-short-neutral-region-and-the-transistor-of-1947');

  var items = [

  F({ id:'6-01', t:'E', l:[S1, S4],
    q:'Quel changement unique transforme la jonction du chapitre 5 en jonction polarisée ?',
    o:[['La barrière $V_d$ devient $V_d - V$ ; tout le reste découle de ce remplacement.',1,'La barrière est abaissée en direct ($V > 0$) et relevée en inverse.'],
       ['Le gap devient $E_g - qV$.',0,'Le gap est une propriété du matériau ; il ne change pas avec la polarisation.'],
       ['Les dopages changent avec la tension.',0,'Les dopages sont fixes.'],
       ['Le niveau de Fermi reste plat, comme à l’équilibre.',0,'Sous polarisation, les quasi-niveaux de Fermi s’écartent de $qV$ à travers la zone de charge d’espace.']] }),

  F({ id:'6-02', t:'E', l:[S2],
    q:'Où la tension appliquée tombe-t-elle dans une diode ?',
    o:[['Presque entièrement aux bornes de la zone de charge d’espace, la seule région pauvre en porteurs.',1,'Les régions neutres sont de bons conducteurs : à faible courant, elles ne prennent presque rien de la tension.'],
       ['Uniformément le long de tout le composant.',0,'Les régions neutres conduisent bien ; c’est la région désertée qui prend la tension.'],
       ['Dans les contacts métalliques.',0,'Ils sont ohmiques et ne prennent presque aucune tension.'],
       ['Dans la région N neutre seulement.',0,'C’est un bon conducteur ; c’est la région désertée qui prend la tension.']] }),

  F({ id:'6-03', t:'E', l:[S1],
    q:'Quelle est l’image la plus simple d’une diode en inverse et en direct ?',
    o:[['En inverse : le champ augmente et la zone de charge d’espace s’élargit, la valve est fermée. En direct : le champ diminue et la zone se rétrécit.',1,'Une première couche de compréhension, très proche du fonctionnement réel de la jonction.'],
       ['En inverse : la zone se rétrécit. En direct : elle s’élargit.',0,'C’est inversé : la polarisation inverse s’ajoute à la marche interne et élargit la zone.'],
       ['Les deux polarisations élargissent la zone.',0,'La polarisation directe réduit la marche et rétrécit la zone.'],
       ['La zone ne change pas avec la polarisation.',0,'Sa largeur suit $\\sqrt{V_d - V}$.']] }),

  F({ id:'6-04', t:'E', l:[S3],
    q:'Pourquoi le courant de dérive à travers la jonction reste-t-il le même quelle que soit la polarisation ?',
    o:[['Il est limité par l’apport de minoritaires qui atteignent le bord de la zone de charge d’espace ; chacun de ceux qui arrivent est emporté, quel que soit le champ.',1,'Seul le flux de diffusion des majoritaires par-dessus la barrière dépend de la polarisation.'],
       ['Parce que la vitesse de dérive est saturée.',0,'La limite est le nombre de minoritaires qui arrivent, pas leur vitesse.'],
       ['Parce que le champ ne change pas avec la polarisation.',0,'Le champ change ; le courant de dérive non, parce que l’apport de porteurs le limite.'],
       ['Il ne reste pas le même : il croît exponentiellement.',0,'C’est le flux de diffusion par-dessus la barrière.']] }),

  F({ id:'6-05', t:'E', l:[S3],
    q:'En direct, par combien le flux de diffusion des majoritaires par-dessus la barrière est-il multiplié ?',
    o:[['Par $e^{qV/kT}$ : abaisser la barrière de $qV$ augmente la fraction de Boltzmann qui la franchit.',1,'Cette dissymétrie entre les deux flux, c’est le redressement.'],
       ['Par $V/V_d$.',0,'La dépendance est exponentielle, par le facteur de Boltzmann.'],
       ['Par 2.',0,'Le facteur dépend de $V$, exponentiellement.'],
       ['Il n’est pas modifié ; seule la dérive change.',0,'C’est l’inverse.']] }),

  F({ id:'6-06', t:'E', l:[S6],
    q:'Quelle est la conséquence immédiate du remplacement de $V_d$ par $V_d - V$ pour les densités ?',
    o:[['Un déséquilibre aux bords de la zone de charge d’espace : des minoritaires sont injectés en direct, et les bords se vident en inverse.',1,'Au bord du côté N, $p = p_{n0}\\,e^{qV/kT}$.'],
       ['Les densités de majoritaires doublent.',0,'En faible injection, les densités de majoritaires changent à peine.'],
       ['Rien ne change aux bords.',0,'Les densités de minoritaires aux bords suivent $e^{qV/kT}$.'],
       ['Les minoritaires disparaissent en direct.',0,'Ils augmentent fortement : ils sont injectés.']] }),

  F({ id:'6-07', t:'E', l:[S9, S10],
    q:'Comment le cours établit-il la loi de Shockley ?',
    o:[['Les régions neutres restent neutres, donc le courant y est la diffusion des minoritaires injectés ; l’équation ambipolaire du chapitre 4 en régime permanent donne leur profil, sa pente à chaque bord donne le courant, et les deux bords s’ajoutent.',1,'$J = J_0\\left(e^{qV/kT} - 1\\right)$.'],
       ['En mesurant de nombreuses diodes et en ajustant une exponentielle.',0,'La loi est établie à partir de la physique ; son succès valide cette physique.'],
       ['À partir de la loi d’Ohm dans les régions neutres.',0,'Le courant y est la diffusion des minoritaires, pas une dérive.'],
       ['À partir du courant de dérive dans la zone de charge d’espace.',0,'Le courant est calculé aux bords, à partir de la diffusion des minoritaires.']] }),

  F({ id:'6-08', t:'A', l:[S8],
    q:'Sous la lampe du chapitre 4, les porteurs en excès avaient un gradient et aucun courant ne circulait. Pourquoi les gradients d’une jonction en direct portent-ils un courant ?',
    o:[['Sous la lampe, électrons et trous diffusent dans le même sens avec des charges opposées : leurs courants s’annulent. Dans la jonction, les électrons diffusent vers P et les trous vers N, en sens opposés : avec des charges opposées, les deux courants vont de P vers N et s’ajoutent.',1,'Un gradient de minoritaires n’est pas à lui seul un courant ; c’est la géométrie de la jonction qui fait s’ajouter les deux contributions.'],
       ['Parce que la jonction est plus chaude que le barreau éclairé.',0,'La température est la même ; ce sont les sens des flux qui diffèrent.'],
       ['Parce qu’il n’y a pas de gradient sous la lampe.',0,'Il y en a un ; ses courants d’électrons et de trous s’annulent.'],
       ['Parce que les trous ne diffusent pas sous lumière.',0,'Ils diffusent, avec les électrons, et c’est pourquoi les courants s’annulent.']] }),

  F({ id:'6-09', t:'E', l:[S10],
    q:'La loi de Shockley a-t-elle une tension de seuil ?',
    o:[['Non : le courant croît exponentiellement, multiplié par dix tous les 60 mV ; le « seuil pratique » est seulement l’endroit où il devient grand sur un tracé linéaire.',1,'C’est pourquoi le seuil pratique est une lecture, pas une propriété de la loi.'],
       ['Oui, le courant est nul en dessous de $V_d$.',0,'Le courant croît régulièrement dès la polarisation nulle.'],
       ['Oui, 0,7 V pour toute diode.',0,'0,7 V est une lecture pratique courante, pas un seuil de la loi.'],
       ['Oui, $kT/q$.',0,'$kT/q$ fixe l’échelle de l’exponentielle, pas un seuil.']] }),

  F({ id:'6-10', t:'A', l:[S10],
    q:'Que nous dit le succès de la loi de Shockley ?',
    o:[['Que toute la théorie qui la sous-tend tient, des bandes à la statistique de Boltzmann : ce fut un succès dans l’histoire de la physique.',1,'Une loi établie à partir des principes premiers, qui colle aux diodes mesurées sur de nombreuses décades de courant.'],
       ['Que les diodes sont des composants linéaires.',0,'La loi est exponentielle.'],
       ['Que la zone de charge d’espace ne compte pas.',0,'Ses bords fixent les conditions aux limites.'],
       ['Rien de plus qu’un ajustement de courbe.',0,'Elle est établie, pas ajustée.']] }),

  F({ id:'6-11', t:'E', l:[S11, S17],
    q:'Qu’est-ce qui distingue une diode courte d’une diode longue ?',
    o:[['Dans la diode courte, les minoritaires injectés atteignent le contact ohmique avant de se recombiner ; dans la longue, ils se recombinent avant.',1,'La région neutre courte donne un profil en ligne droite ; cela devient essentiel pour le transistor.'],
       ['La diode courte a une zone de charge d’espace plus courte.',0,'La distinction porte sur les régions neutres, comparées à la longueur de diffusion.'],
       ['La diode courte ne peut pas redresser.',0,'Les deux redressent ; leurs courants de saturation diffèrent.'],
       ['La diode longue n’a pas de contacts.',0,'Les deux ont des contacts ohmiques ; dans la longue, les porteurs se recombinent avant de les atteindre.']] }),

  F({ id:'6-12', t:'E', l:[S15],
    q:'Comment fonctionne une cellule solaire ?',
    o:[['La lumière crée des paires dans la zone de charge d’espace ou près d’elle, et le champ de la jonction sépare l’électron du trou ; une tension apparaît, comme dans une pile.',1,'Contrairement à un barreau éclairé, le champ de la jonction trie les deux porteurs vers des côtés opposés.'],
       ['La lumière chauffe la jonction, ce qui produit une tension thermoélectrique.',0,'C’est la séparation des paires par le champ, pas un effet thermique.'],
       ['La lumière abaisse le gap jusqu’à ce que le courant passe.',0,'Le gap ne change pas.'],
       ['La cellule stocke la lumière et la restitue plus tard.',0,'Elle convertit la lumière en courant immédiatement.']] }),

  F({ id:'6-13', t:'A', l:[S15],
    q:'Pourquoi la tension en circuit ouvert d’une cellule solaire au silicium (environ 0,6 V) est-elle inférieure à sa barrière de potentiel ?',
    o:[['Parce que $V_{oc}$ est la tension où le courant direct de la diode compense le courant photogénéré ; cela arrive avant que la barrière ne soit entièrement supprimée.',1,'$V_{oc} = (kT/q)\\ln(1 + J_{ph}/J_0)$.'],
       ['À cause de la résistance des contacts.',0,'En circuit ouvert, aucun courant ne traverse les contacts.'],
       ['Parce que seule la moitié de la lumière est absorbée.',0,'$V_{oc}$ ne dépend que logarithmiquement du courant photogénéré.'],
       ['Elle ne l’est pas ; $V_{oc} = V_d$.',0,'$V_{oc}$ reste inférieure à $V_d$.']] }),

  F({ id:'6-14', t:'E', l:[S16],
    q:'Où une diode électroluminescente émet-elle, et pourquoi les LED ne sont-elles pas en silicium ?',
    o:[['La polarisation directe injecte des porteurs qui se recombinent près des bords de la zone de charge d’espace, des deux côtés ; l’émission demande un gap direct, que le silicium n’a pas.',1,'Dans le silicium, les paires se recombinent surtout par des défauts, ce qui donne de la chaleur.'],
       ['Dans les contacts métalliques ; le silicium est trop sombre.',0,'L’émission vient de la recombinaison radiative près de la jonction.'],
       ['En inverse ; le silicium ne peut pas être polarisé en inverse.',0,'Les LED fonctionnent en direct.'],
       ['Dans la zone de charge d’espace seulement ; celle du silicium est trop mince.',0,'La recombinaison a lieu près des bords, des deux côtés.']] }),

  F({ id:'6-15', t:'A', l:[S13],
    q:'Quelles limites du modèle idéal de la diode le chapitre nomme-t-il sans les traiter ?',
    o:[['La forte injection, le claquage et la résistance série.',1,'Le modèle idéal vaut sur de nombreuses décades de courant ; ces effets le bornent.'],
       ['Le redressement et l’effet photovoltaïque.',0,'Ils sont expliqués par le modèle.'],
       ['La relation d’Einstein et l’équation de continuité.',0,'Ce sont des outils du modèle.'],
       ['L’action de masse et la neutralité.',0,'Ce sont des hypothèses sur lesquelles il repose.']] }),

  /* ---------- valeurs aléatoires ---------- */
  { id:'6-g1', t:'E', l:[S10],
    gen:function(R){
      var dV = R.pick([30,60,90,120,180]), f = Math.exp(dV/1000/kT);
      return { q:'Une diode en direct ($V \\gg kT/q$, $kT/q = 25,9$ mV) porte un courant $I$. On augmente la tension de '+dV+' mV. Par quel facteur le courant est-il multiplié ?',
        o:[[num(f),1,'$I \\propto e^{qV/kT}$ : le facteur vaut $e^{\\Delta V/(kT/q)}$, environ dix tous les 60 mV.'],
           [num(1 + dV/60),0,'Ceci suppose une croissance linéaire ; la loi est exponentielle.'],
           [num(Math.exp(dV/1000/(2*kT))),0,'Ceci utilise $2kT/q$ ; la loi de Shockley idéale a $kT/q$.'],
           [num(dV/25.9),0,'Ceci divise les tensions sans l’exponentielle.']] }; } },

  { id:'6-g2', t:'A', l:[S15],
    gen:function(R){
      var Jph = R.pick([10,20,30,35,40]), J0 = 2.1e-12, Voc = kT*Math.log(1 + Jph*1e-3/J0);
      return { q:'Une cellule solaire a $J_0 = 2,1\\times10^{-12}$ A/cm² et un courant photogénéré $J_{ph} = '+Jph+'$ mA/cm². Quelle est sa tension en circuit ouvert ($kT/q = 25,9$ mV) ?',
        o:[[R.dec(+Voc.toFixed(3))+' V',1,'$V_{oc} = (kT/q)\\ln(1 + J_{ph}/J_0)$ : le courant direct compense le courant photogénéré.'],
           ['0,835 V',0,'C’est la barrière de potentiel de la jonction de référence ; $V_{oc}$ reste en dessous.'],
           [R.dec(+(kT*Math.log10(Jph*1e-3/J0)).toFixed(3))+' V',0,'Ceci utilise un logarithme décimal.'],
           [R.dec(+(kT*Math.log(1 + Jph/J0)).toFixed(3))+' V',0,'Ceci laisse $J_{ph}$ en mA/cm² alors que $J_0$ est en A/cm².']] }; } }
  ];

  SDP.bank(6, {
    title:'La jonction PN hors équilibre',
    idea:'Le chapitre 6 fait un seul changement au chapitre 5 : $V_d$ devient $V_d - V$. La tension n’agit que par la barrière : la dérive est inchangée, la diffusion par-dessus la barrière est multipliée par $e^{qV/kT}$, et des minoritaires sont injectés aux bords. Leur diffusion dans les régions neutres, donnée par l’équation ambipolaire en régime permanent, conduit à la loi de Shockley, sans seuil. La lumière donne la cellule solaire ; la recombinaison donne la LED, mais pas dans le silicium.',
    minutes:20, draw:10, items:items });
})();
