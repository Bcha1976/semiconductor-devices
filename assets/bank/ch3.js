/* Semiconductor Devices Physics — question bank, Chapter 3: Energy bands and the Fermi level.
 * Format: see assets/quiz-engine.js. Silicon at 300 K: kT = 25.9 meV, Eg = 1.12 eV,
 * NC = 2.8e19, NV = 1.04e19 cm-3, ni = 1e10 cm-3 (reference value). */
(function(){
  var F = SDP.fix, R = SDP.R;
  function L(h, s){ return { h:'ch3.html#'+h, s:s }; }
  var kT = 0.02585, NC = 2.8e19, NV = 1.04e19, ni = 1e10;
  function pw(x){ return '$10^{' + Math.round(Math.log10(x)) + '}$'; }
  function mev(x){ return Math.round(x*1000) + ' meV'; }
  var S2 = L('the-metal-free-electrons-in-a-wire','§ 3.2 Free electrons in a wire'), S3 = L('a-periodic-potential-bands-and-gaps','§ 3.3 Bands and gaps'),
      S4 = L('metal-insulator-semiconductor','§ 3.4 Metal, insulator, semiconductor'), S5 = L('fermidirac-statistics-and-the-fermi-level','§ 3.5 Fermi–Dirac and the Fermi level'),
      S6 = L('effective-mass-and-density-of-states','§ 3.6 Effective mass, density of states'), S7 = L('from-bands-to-densities-n-and-p','§ 3.7 From bands to n and p'),
      S8 = L('the-pure-semiconductor-the-mass-action-law-n_i-and-e_i','§ 3.8 Mass action, n_i and E_i'), S9 = L('intrinsic-density-and-temperature','§ 3.9 n_i and temperature'),
      S10 = L('where-is-the-fermi-level-of-a-pure-semiconductor-and-how-does-it-move-with-temperature','§ 3.10 The intrinsic level'),
      S11 = L('donor-and-acceptor-levels-the-ionised-donors-n_d','§ 3.11 Donor and acceptor levels'), S12 = L('doping-leaves-the-bands-unchanged-only-e_f-moves','§ 3.12 Only E_F moves'),
      S13 = L('neutrality-n_d-n-and-p-the-doped-sample-at-any-temperature','§ 3.13 The doped sample at any temperature'),
      S14 = L('the-position-of-the-fermi-level-in-doped-material','§ 3.14 The Fermi level in doped material');

  var items = [

  F({ id:'3-01', t:'E', l:[S3],
    q:'Free electrons in a wire may have any energy above zero. What changes when they feel the periodic potential of the atoms?',
    o:[['Allowed energies group into bands separated by forbidden gaps.',1,'The periodic potential opens gaps at the edges of each zone; this is the band structure.'],
       ['Each electron becomes bound to one atom with a single sharp level.',0,'Isolated atoms have sharp levels; in a crystal they broaden into bands.'],
       ['Nothing: the potential averages out.',0,'It does not: it opens the gaps.'],
       ['All energies become forbidden.',0,'Only the gaps are forbidden; the bands remain allowed.']] }),

  F({ id:'3-02', t:'E', l:[S3, S4],
    q:'Why does a completely full band carry no current?',
    o:[['For every occupied state $k$, the state $-k$ is occupied too; their contributions cancel, and no empty state is left to move into.',1,'An empty band carries none either: no electrons. Conduction needs a partly filled band.'],
       ['Because the electrons of a full band are too heavy.',0,'Their mass is not the point; their contributions cancel in pairs.'],
       ['Because a full band has no electrons.',0,'A full band has the maximum number of electrons, two per state.'],
       ['A full band does carry current.',0,'As a whole it cannot.']] }),

  F({ id:'3-03', t:'E', l:[S4],
    q:'Silicon has eight valence electrons per cell and its bands hold 2N states each. What does this imply at 0 K?',
    o:[['The electrons fill exactly four bands: the valence band is full, the conduction band empty, and silicon is an insulator with a small gap.',1,'This is the broken bond of Chapter 2 seen in bands: the gap is the bond-breaking energy.'],
       ['Silicon is a metal: its last band is half filled.',0,'Its last occupied band is completely full.'],
       ['The bands are all empty.',0,'Four of them are full.'],
       ['Silicon has no gap.',0,'It has one, 1.12 eV.']] }),

  F({ id:'3-04', t:'E', l:[S4],
    q:'What separates a semiconductor from an insulator in this course?',
    o:[['Only the width of the gap compared with $kT$: below about $100\\,kT$ (2.6 eV at 300 K), a semiconductor; above about $200\\,kT$, an insulator.',1,'Both have a full valence band and an empty conduction band at 0 K. The gap decides how many bonds heat can break.'],
       ['A semiconductor has a half-filled band.',0,'That would make it a metal.'],
       ['An insulator has no electrons.',0,'It has plenty, all in full bands.'],
       ['Only the colour of the crystal.',0,'Colour is a consequence of the gap, not the definition.']] }),

  F({ id:'3-05', t:'E', l:[S5],
    q:'What is the Fermi level $E_F$?',
    o:[['A statistical level: the energy at which the occupation probability is 1/2. No electron needs to sit there.',1,'In a semiconductor $E_F$ usually lies in the gap, where there is no state at all.'],
       ['The energy of the most energetic electron.',0,'That is true only at 0 K for a metal. In general it is a parameter of the distribution.'],
       ['The level where most electrons sit.',0,'In a semiconductor it is often in the gap, where no electron can sit.'],
       ['The bottom of the conduction band.',0,'That is $E_C$.']] }),

  F({ id:'3-06', t:'A', l:[S5],
    q:'When can the Fermi–Dirac function be replaced by the Boltzmann factor $e^{-(E-E_F)/kT}$?',
    o:[['When $E$ is more than about $3kT$ away from $E_F$: the nondegenerate limit, error below about 5 %.',1,'In silicon this means a doping below about $10^{18}$ cm⁻³.'],
       ['Always.',0,'Near $E_F$ the two functions differ strongly.'],
       ['Only at 0 K.',0,'At 0 K the Fermi–Dirac function is a step; Boltzmann does not describe it.'],
       ['Only for holes.',0,'It holds for both carriers in the nondegenerate range.']] }),

  F({ id:'3-07', t:'A', l:[S6],
    q:'In silicon, holes have an effective mass of about $0.37\\,m_0$ against $0.26\\,m_0$ for electrons. What does this explain?',
    o:[['Why holes are less mobile than electrons ($\\mu = q\\tau_c/m^*$).',1,'The effective mass, set by the curvature of the band, replaces the free mass in the Drude mobility.'],
       ['Why holes are positive.',0,'The sign comes from the missing electron, not from the mass.'],
       ['Why silicon has a gap.',0,'The gap comes from the periodic potential.'],
       ['Why $n_i$ is $10^{10}$ cm⁻³.',0,'The masses enter $N_C$ and $N_V$, but the gap dominates $n_i$.']] }),

  F({ id:'3-08', t:'E', l:[S7],
    q:'The formula $n = N_C\\,e^{-(E_C - E_F)/kT}$ can be read in a simple way. Which?',
    o:[['The conduction band behaves as a single level of $N_C$ states at $E_C$, each occupied with the Boltzmann probability.',1,'$N_C$ is the effective density of states: the density of states times the probability, summed over the band.'],
       ['Every conduction state is occupied.',0,'Only a tiny fraction is occupied.'],
       ['$N_C$ is the number of electrons in the band.',0,'$N_C$ counts states, not electrons.'],
       ['The formula holds only for pure silicon.',0,'It holds for any nondegenerate sample, pure or doped.']] }),

  F({ id:'3-09', t:'E', l:[S8],
    q:'Multiply $n = N_C e^{-(E_C-E_F)/kT}$ by $p = N_V e^{-(E_F-E_V)/kT}$. What comes out?',
    o:[['$np = N_C N_V e^{-E_g/kT}$: the Fermi level cancels, which is the mass-action law, now with its value.',1,'The same law as Chapter 2, from another route; it needs only one Fermi level for both bands and nondegenerate statistics.'],
       ['$np = 0$.',0,'Both densities are positive.'],
       ['$np$ depends on the doping through $E_F$.',0,'$E_F$ cancels: the product does not depend on the doping.'],
       ['$np = N_C + N_V$.',0,'Exponentials multiply; they do not add.']] }),

  F({ id:'3-10', t:'E', l:[S9],
    q:'Why does $n_i = \\sqrt{N_C N_V}\\,e^{-E_g/2kT}$ contain $E_g/2$ and not $E_g$?',
    o:[['Because $n_i^2 = N_C N_V e^{-E_g/kT}$: one broken bond makes two particles, an electron and a hole.',1,'This also explains the steep rise of $n_i$, and the fall of resistivity, with temperature.'],
       ['Because only half of the gap is used.',0,'The full gap is crossed; the factor 1/2 comes from the square root.'],
       ['Because holes have half the energy of electrons.',0,'The factor 1/2 has nothing to do with the holes’ energy.'],
       ['It is a rounding of $E_g$.',0,'It is exact, from the square root.']] }),

  F({ id:'3-11', t:'A', l:[S10],
    q:'Where is the Fermi level of a pure semiconductor, the intrinsic level $E_i$?',
    o:[['Very close to midgap: exactly at midgap at 0 K, then shifting slightly, in proportion to $T$, because the two effective masses differ.',1,'In silicon the shift stays within $kT$.'],
       ['At the bottom of the conduction band.',0,'That would require many more electrons than holes.'],
       ['At the top of the valence band.',0,'That would require many more holes than electrons.'],
       ['Exactly at midgap at all temperatures.',0,'Only at 0 K; it shifts with $T$ when $m_p^*\\neq m_n^*$.']] }),

  F({ id:'3-12', t:'E', l:[S11],
    q:'Where does the donor level of phosphorus sit in silicon?',
    o:[['Just below the conduction band, about 45 meV below $E_C$.',1,'Freeing the electron means lifting it into the conduction band, which costs $E_C - E_D$.'],
       ['At midgap.',0,'A deep level would not be ionised at room temperature.'],
       ['Just above the valence band.',0,'That is where acceptor levels sit.'],
       ['Inside the conduction band.',0,'It is a bound level, just below the band.']] }),

  F({ id:'3-13', t:'E', l:[S12],
    q:'What does doping change in the band diagram?',
    o:[['Only the position of the Fermi level: the bands, the gap, $N_C$ and $N_V$ stay the same.',1,'That is why the expressions of $n$ and $p$ hold for doped material too.'],
       ['The width of the gap.',0,'At ordinary doping the gap is unchanged.'],
       ['The shape of the bands.',0,'Dopants are too few to change the band structure.'],
       ['$N_C$ and $N_V$.',0,'They depend on the effective masses and $T$, not on the doping.']] }),

  F({ id:'3-14', t:'E', l:[S13],
    q:'An n-type sample is cooled from room temperature towards 0 K, then heated far above it. Which sequence of regimes does it go through, starting from the cold end?',
    o:[['Freeze-out (donors not ionised), then the extrinsic plateau ($n = N_D$), then the intrinsic regime ($n_i$ exceeds the doping).',1,'Devices work on the plateau, where the majority density equals the doping.'],
       ['Intrinsic, then extrinsic, then freeze-out.',0,'This is the order from hot to cold.'],
       ['Always extrinsic.',0,'At very low $T$ the donors keep their electrons; at high $T$ pairs from bonds dominate.'],
       ['Freeze-out, then intrinsic, then extrinsic.',0,'The intrinsic regime comes last, at the highest temperatures.']] }),

  F({ id:'3-15', t:'E', l:[S14],
    q:'Where is the Fermi level of an n-type sample on the extrinsic plateau?',
    o:[['Between midgap and the conduction band, closer to $E_C$ as the doping grows.',1,'$E_C - E_F = kT\\ln(N_C/N_D)$: each factor 10 of doping moves it by $kT\\ln10 \\approx 60$ meV.'],
       ['At midgap, as in pure silicon.',0,'Doping moves the Fermi level; only the pure material has it near midgap.'],
       ['Close to the valence band.',0,'That is the p-type case.'],
       ['On the donor level, always.',0,'On the plateau $E_F$ lies well below the donor level, which is why the donors are ionised. It sits wherever $n = N_D$ places it.']] }),

  F({ id:'3-16', t:'A', l:[S7],
    q:'Moving the Fermi level by $kT\\ln10 \\approx 60$ meV changes the electron density by what factor?',
    o:[['A factor of ten.',1,'The densities depend exponentially on $E_F$: they are extremely sensitive to its position.'],
       ['A factor of two.',0,'The exponential makes it ten.'],
       ['A factor of 60.',0,'60 meV is the energy, not the factor.'],
       ['Nothing, since $N_C$ is fixed.',0,'$N_C$ is fixed, but the exponential factor changes.']] }),

  /* ---------- random values ---------- */
  { id:'3-g1', t:'E', l:[S14],
    gen:function(R){
      var e = R.pick([14,15,16,17]), Nd = Math.pow(10, e), d = kT*Math.log(NC/Nd), dEi = kT*Math.log(Nd/ni);
      return { q:'Silicon at 300 K ($kT = 25.9$ meV, $N_C = 2.8\\times10^{19}$ cm⁻³) is doped with '+pw(Nd)+' donors per cm³, all ionised. How far below the conduction band is the Fermi level?',
        o:[[mev(d),1,'$n = N_D = N_C e^{-(E_C-E_F)/kT}$ gives $E_C - E_F = kT\\ln(N_C/N_D)$.'],
           [mev(dEi),0,'This is $kT\\ln(N_D/n_i)$, the distance above the intrinsic level, not below the band edge.'],
           [mev(kT*Math.log10(NC/Nd)),0,'This uses a base-10 logarithm; the formula has the natural logarithm.'],
           [mev(1.12 - d),0,'This is the distance above the valence band, $E_F - E_V = E_g - (E_C - E_F)$.']] }; } },

  { id:'3-g2', t:'A', l:[S7],
    gen:function(R){
      var x = R.pick([150,200,250,300,350]), n = NC*Math.exp(-x/1000/kT);
      return { q:'In silicon at 300 K ($kT = 25.9$ meV, $N_C = 2.8\\times10^{19}$ cm⁻³) the Fermi level lies '+x+' meV below $E_C$. What is the electron density?',
        o:[[R.sci(n,2)+' cm⁻³',1,'$n = N_C\\,e^{-(E_C-E_F)/kT}$.'],
           [R.sci(NC*Math.exp(-x/1000/(2*kT)),2)+' cm⁻³',0,'This divides by $2kT$; that factor belongs to $n_i$, not to $n$.'],
           [R.sci(1.04e19*Math.exp(-x/1000/kT),2)+' cm⁻³',0,'This uses $N_V$; electrons need $N_C$.'],
           [R.sci(NC*Math.exp(-x/1000/0.0862),2)+' cm⁻³',0,'This uses $k$ in meV/K (0.0862) as if it were $kT$.']] }; } }
  ];

  SDP.bank(3, {
    title:'Energy bands and the Fermi level',
    idea:'The same equilibrium as Chapter 2, now computed. The wave nature of the electron in a periodic crystal gives bands and gaps; Fermi–Dirac statistics fills them. Together they give $n$ and $p$ as functions of the Fermi level, a mathematical level, not a place where electrons sit. Their product recovers the mass-action law with its value, $n_i \\approx 10^{10}$ cm⁻³ in silicon. Doping leaves the bands unchanged and only moves $E_F$; devices work on the extrinsic plateau.',
    minutes:20, draw:10, items:items });
})();
