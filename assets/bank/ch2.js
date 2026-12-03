/* Semiconductor Devices Physics — question bank, Chapter 2: Carriers at equilibrium, the picture.
 * Format: see assets/quiz-engine.js. Silicon at 300 K: kT = 26 meV, Eg = 1.12 eV, ni = 1e10 cm-3. */
(function(){
  var F = SDP.fix, R = SDP.R;
  function L(h, s){ return { h:'ch2.html#'+h, s:s }; }
  var kB = 8.617e-5;
  function pw(x){ return '$10^{' + Math.round(Math.log10(x)) + '}$'; }
  function dens(x){ return R.sci(x, 2) + ' cm⁻³'; }
  var S1 = L('what-we-observe','§ 2.1 What we observe'), S2 = L('bonding-at-absolute-zero-metal-and-semiconductor','§ 2.2 Bonding at absolute zero'),
      S3 = L('what-metals-teach-us','§ 2.3 What metals teach us'), S4 = L('heat-breaks-bonds-electronhole-pairs','§ 2.4 Heat breaks bonds'),
      S6 = L('the-hole-a-new-carrier-a-new-kind-of-electricity','§ 2.6 The hole'), S7 = L('recombination','§ 2.7 Recombination'),
      S8 = L('equilibrium-generation-balances-recombination','§ 2.8 Equilibrium'), S9 = L('n-and-p-doping-the-picture-at-absolute-zero','§ 2.9 n and p doping'),
      S10 = L('the-solid-imposes-its-rules-a-hydrogen-atom-inside-silicon','§ 2.10 A hydrogen atom inside silicon'),
      S11 = L('doping-a-pure-semiconductor-do-the-concentrations-simply-add','§ 2.11 Do the concentrations simply add?'),
      S12 = L('three-laws-for-two-unknowns-majority-and-minority-carriers','§ 2.12 Majority and minority carriers'),
      S13 = L('what-is-still-missing','§ 2.13 What is still missing');

  var items = [

  F({ id:'2-01', t:'E', l:[S1],
    q:'When a metal is heated its resistivity rises. What happens to a pure semiconductor?',
    o:[['Its resistivity falls, strongly.',1,'This opposite behaviour is the first observation the chapter has to explain.'],
       ['Its resistivity rises too, but faster.',0,'That is the behaviour of a metal. A semiconductor does the opposite.'],
       ['Its resistivity does not change.',0,'It changes by orders of magnitude with temperature.'],
       ['It becomes a superconductor.',0,'Nothing of the kind happens on heating.']] }),

  F({ id:'2-02', t:'E', l:[S3],
    q:'In a semiconductor the resistivity falls on heating, while the mobility, as in a metal, falls too. What does $\\rho = 1/(qn\\mu)$ then force us to conclude?',
    o:[['The number of carriers $n$ must rise with temperature: carriers are created by heat.',1,'This is what metals teach: their $n$ is fixed. In a semiconductor $n$ must grow, and faster than $\\mu$ falls.'],
       ['The charge of the carriers grows with temperature.',0,'The charge $q$ is fixed.'],
       ['The mobility must in fact rise.',0,'Collisions with the vibrating lattice increase with temperature: $\\mu$ falls.'],
       ['The formula does not apply to semiconductors.',0,'It applies; it simply tells us that $n$ is not constant.']] }),

  F({ id:'2-03', t:'E', l:[S2],
    q:'Pure silicon at absolute zero: is it a conductor?',
    o:[['No: every electron is engaged in a bond, so there is no free carrier; it is an insulator.',1,'Unlike a metal, whose bonding itself frees electrons, silicon must break bonds to conduct.'],
       ['Yes, like any metal.',0,'A metal’s bonding gives free electrons; silicon’s covalent bonds hold all of them.'],
       ['Yes, but only for holes.',0,'At absolute zero there are no holes either: no bond is broken.'],
       ['It depends on the size of the sample.',0,'It is a property of the bonding, not of the size.']] }),

  F({ id:'2-04', t:'E', l:[S4],
    q:'At room temperature $kT \\approx 26$ meV, forty times less than the 1.12 eV needed to break a bond in silicon. How are bonds broken at all?',
    o:[['By statistics: rare fluctuations in the tail of the thermal distribution reach 1.12 eV, and a crystal holds about $10^{23}$ bonds per cm³.',1,'A tiny probability times an enormous number of bonds gives a measurable number of pairs.'],
       ['By light only; heat cannot break bonds.',0,'Heat does it, through rare fluctuations. Light is another way, studied in Chapter 4.'],
       ['Each bond collects energy slowly until it breaks.',0,'The energy is not stored bit by bit; a single large fluctuation breaks the bond.'],
       ['The value 1.12 eV is wrong; bonds are much weaker.',0,'The value is measured. The answer lies in the statistics.']] }),

  F({ id:'2-05', t:'A', l:[S4],
    q:'Diamond has the same structure as silicon but a gap five times larger ($E_g/kT \\approx 212$ against 43). What follows?',
    o:[['Practically no bond breaks at room temperature: diamond is an insulator.',1,'The probability depends exponentially on $E_g/kT$, so five times the gap means an astronomically smaller number of pairs.'],
       ['Diamond conducts five times less than silicon.',0,'The dependence is exponential, not proportional: the ratio is many orders of magnitude.'],
       ['Diamond conducts better, because its bonds are stronger.',0,'Stronger bonds break less often, so fewer carriers.'],
       ['Diamond is a metal.',0,'Its electrons are all held in bonds.']] }),

  F({ id:'2-06', t:'E', l:[S6],
    q:'What is a hole?',
    o:[['An incomplete bond. Neighbouring bound electrons can jump into it, so the vacancy moves like a carrier of charge $+q$.',1,'A new kind of electricity: a positive carrier that moves by a relay of bound electrons, which makes it less mobile than the free electron.'],
       ['A positive ion of the crystal.',0,'Ions are fixed; the hole moves.'],
       ['A positron inside the crystal.',0,'It is not a particle from outside; it is a missing electron in a bond.'],
       ['An empty space between atoms.',0,'It is a missing bonding electron, not a gap in the lattice.']] }),

  F({ id:'2-07', t:'A', l:[S6],
    q:'Why is the hole less mobile than the free electron in silicon (about 460 against 1350 cm²/(V·s))?',
    o:[['Because the hole moves by a relay of bound electrons jumping from bond to bond, which is harder than the motion of a free electron.',1,'The picture of Chapter 2; Chapter 3 restates it with the effective mass.'],
       ['Because the hole is heavier than a proton.',0,'The hole is not an ion; its “mass” is an effective quantity close to that of an electron.'],
       ['Because holes collide with electrons only.',0,'Its lower mobility comes from how it moves, through the bonds.'],
       ['Holes are not less mobile; they are equally mobile.',0,'In silicon they are about three times less mobile.']] }),

  F({ id:'2-08', t:'E', l:[S7],
    q:'The chapter derives the recombination rate $R = \\alpha np$. What is the key step?',
    o:[['An electron disappears only by meeting a hole: its chance per unit time grows with $p$, so $R = n/\\tau_n$ with $1/\\tau_n = \\alpha p$.',1,'The lifetime read as a probability, plus the need for a partner, gives a rate proportional to both densities.'],
       ['$R$ is simply defined as $\\alpha np$.',0,'The chapter does not define it: it derives it from the lifetime and the need for a partner.'],
       ['Recombination depends only on temperature.',0,'That is generation. Recombination needs a partner, so it depends on $n$ and $p$.'],
       ['$R$ is proportional to $n + p$.',0,'An electron needs a hole: the rate goes as the product, not the sum.']] }),

  F({ id:'2-09', t:'E', l:[S8],
    q:'Generation needs no partner; recombination needs one. What is equilibrium?',
    o:[['A dynamic balance: pairs are created and destroyed at the same rate, $G = R$; the densities are sustained by temperature.',1,'Nothing stops; the two flows cancel each other.'],
       ['A state where no pair is created or destroyed.',0,'Pairs are created and destroyed all the time; only their numbers are steady.'],
       ['A state with no free carriers.',0,'That is absolute zero. At equilibrium at 300 K, carriers exist and are renewed constantly.'],
       ['A state where $n = 0$ and $p = 0$.',0,'At equilibrium $np = n_i^2$, far from zero.']] }),

  F({ id:'2-10', t:'E', l:[S8, S11],
    q:'How does the chapter obtain the mass-action law $n_0 p_0 = n_i^2$ without any band theory?',
    o:[['Generation depends only on the material and the temperature, so at equilibrium $\\alpha n_0 p_0 = G = \\alpha n_i^2$ in any sample at that temperature.',1,'The pure crystal fixes $G = \\alpha n_i^2$; doping does not change $G$; so the product is the same.'],
       ['From the Fermi–Dirac distribution.',0,'That is Chapter 3’s route, which recovers the same law with bands.'],
       ['By measuring $n$ and $p$ in many samples.',0,'Measurements confirm it, but the chapter derives it from the balance.'],
       ['From Ohm’s law.',0,'Ohm’s law concerns currents, not the balance of pairs.']] }),

  F({ id:'2-11', t:'E', l:[S9],
    q:'A phosphorus atom replaces a silicon atom. What happens to its fifth electron at room temperature?',
    o:[['It is freed: weakly bound, it becomes a free electron, and a fixed positive ion stays behind.',1,'Phosphorus is a donor; boron, with one electron fewer, is an acceptor.'],
       ['It forms a fifth bond.',0,'Each silicon neighbour has only four bonds to share; the fifth electron is left over.'],
       ['It recombines with a hole at once.',0,'At room temperature it is freed and stays free on average.'],
       ['It creates an electron–hole pair.',0,'Ionising a donor gives one carrier, not a pair: no bond is broken.']] }),

  F({ id:'2-12', t:'E', l:[S10],
    q:'Why does so little energy (a few tens of meV) free the donor’s extra electron?',
    o:[['It is bound like a hydrogen atom placed inside silicon: the permittivity $\\varepsilon$ of the medium weakens the attraction, so the binding is tiny.',1,'The solid imposes its rules: the hydrogen model gives about 26 meV; phosphorus measures 45 meV.'],
       ['Because the electron is far from all atoms.',0,'Its orbit is wide because the binding is weak, not the other way round.'],
       ['Because phosphorus is radioactive.',0,'It is not; the effect is purely electrostatic.'],
       ['Because the gap of silicon is small.',0,'The donor binding is much smaller than the gap; it is set by the hydrogen-like picture.']] }),

  F({ id:'2-13', t:'E', l:[S11],
    q:'Pure silicon has $n = p = 10^{10}$ cm⁻³. We add $10^{16}$ donors per cm³. Do the concentrations simply add, giving $p = 10^{10}$ cm⁻³ unchanged?',
    o:[['No: the mass-action law still holds, so the extra electrons make holes recombine; $p$ falls to $10^{4}$ cm⁻³.',1,'Doping adds electrons and removes holes. This is a very important fact.'],
       ['Yes: holes are not affected by donors.',0,'They are: more electrons mean more recombination, so fewer holes.'],
       ['No: $p$ rises too, to keep neutrality.',0,'The ionised donors keep neutrality. The holes fall.'],
       ['No: all holes disappear, $p = 0$.',0,'Holes are still generated by heat; their density falls but never to zero.']] }),

  F({ id:'2-14', t:'E', l:[S12],
    q:'Which three equations come out of Chapter 2 for a doped sample?',
    o:[['The mass-action law, the neutrality equation and total ionisation.',1,'With the doping much larger than $n_i$, they give the majority and minority densities.'],
       ['Ohm’s law, the Einstein relation and continuity.',0,'Those come from Chapter 1.'],
       ['Fermi–Dirac, the density of states and the band gap.',0,'Those are Chapter 3’s tools.'],
       ['Poisson, Gauss and Kirchhoff.',0,'These do not give carrier densities at equilibrium.']] }),

  F({ id:'2-15', t:'A', l:[S12],
    q:'Pure or doped; intrinsic or extrinsic. Are these the same distinction?',
    o:[['No. Pure or doped describes the material; intrinsic or extrinsic describes which carriers dominate. A doped sample becomes intrinsic when hot enough.',1,'Two different dualities: when $n_i$ grows past the doping, pairs from bonds outnumber the carriers from the dopants.'],
       ['Yes, they are two names for the same thing.',0,'A common confusion. A doped sample can behave as intrinsic at high temperature.'],
       ['Yes, except at absolute zero.',0,'The difference shows at high temperature, not at absolute zero.'],
       ['No: intrinsic means p-type, extrinsic means n-type.',0,'Both n- and p-type samples are extrinsic in their working range.']] }),

  F({ id:'2-16', t:'A', l:[S13],
    q:'What does Chapter 2 leave for Chapter 3?',
    o:[['The value of $n_i$, its variation with temperature, and the exact law of ionisation of the dopants.',1,'Chapter 2 gives the picture and the laws; Chapter 3 computes the numbers with bands and statistics.'],
       ['The mass-action law.',0,'Chapter 2 derives it; Chapter 3 recovers it with its value.'],
       ['The definition of the hole.',0,'That is done in Chapter 2.'],
       ['The real recombination mechanisms.',0,'Those come in Chapter 4.']] }),

  /* ---------- random values ---------- */
  { id:'2-g1', t:'E', l:[S12],
    gen:function(R){
      var e = R.pick([14,15,16,17,18]), Nd = Math.pow(10, e), ni = 1e10, p = ni*ni/Nd;
      var typ = R.pick(['n','p']);
      var dop = typ === 'n' ? 'donors' : 'acceptors', min = typ === 'n' ? 'holes' : 'electrons';
      return { q:'Silicon at 300 K ($n_i = 10^{10}$ cm⁻³) is doped with '+pw(Nd)+' '+dop+' per cm³, all ionised. What is the density of '+min+', the minority carriers?',
        o:[[dens(p),1,'Majority density = doping; minority density = $n_i^2$ divided by the doping.'],
           [dens(ni),0,'This assumes the concentrations simply add, leaving the minority density unchanged. The mass-action law forbids it.'],
           [dens(Nd),0,'This is the majority density.'],
           ['0 cm⁻³',0,'Doping reduces the minority carriers, but heat keeps generating them: their density never falls to zero.']] }; } },

  { id:'2-g2', t:'A', l:[S4],
    gen:function(R){
      var T2 = R.pick([310,320,330,350,400]), Eg = 1.12, f = Math.exp(Eg/kB*(1/300 - 1/T2));
      var fmt = function(x){ return x < 1000 ? String(+x.toPrecision(2)) : R.sci(x, 2); };
      return { q:'The probability of a fluctuation reaching the gap of silicon ($E_g = 1.12$ eV) goes as $e^{-E_g/kT}$. By how much is it multiplied from 300 K to '+T2+' K?',
        o:[['about '+fmt(f),1,'$e^{-E_g/kT_2}/e^{-E_g/kT_1} = \\exp[(E_g/k)(1/T_1 - 1/T_2)]$: a small heating, a large factor.'],
           ['about '+String(+(T2/300).toFixed(2)),0,'This assumes a proportional change with $T$. The dependence is exponential.'],
           ['about '+fmt(Math.exp(Eg/kB*(1/300 - 1/T2)/2)),0,'This uses $E_g/2$; the probability of reaching the full gap uses $E_g$.'],
           ['about '+fmt(1/f).replace(/^1$/,'1.0'),0,'This is the inverse: heating makes the fluctuation more likely, not less.']] }; } }
  ];

  SDP.bank(2, {
    title:'Carriers at equilibrium: the picture',
    idea:'A semiconductor conducts better when hot, unlike a metal: its carriers are created by heat. A rare fluctuation breaks a bond and gives an electron and a hole, a new carrier. Recombination needs a partner, $R = \\alpha np$; generation does not. Their balance gives the mass-action law $n_0 p_0 = n_i^2$. A dopant is a hydrogen atom inside silicon, freed by a few tens of meV. Doping adds electrons and removes holes: the densities do not simply add.',
    minutes:20, draw:10, items:items });
})();
