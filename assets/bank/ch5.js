/* Semiconductor Devices Physics — question bank, Chapter 5: The PN junction at equilibrium.
 * Format: see assets/quiz-engine.js. Reference junction: Si, 300 K, NA = 1e18, ND = 1e16 cm-3, Vd = 0.835 V, W = 0.33 µm. */
(function(){
  var F = SDP.fix, R = SDP.R;
  function L(h, s){ return { h:'ch5.html#'+h, s:s }; }
  var kT = 0.02585, ni = 1e10;
  function pw(x){ return '$10^{' + Math.round(Math.log10(x)) + '}$'; }
  function volt(x){ return (+x.toFixed(3)) + ' V'; }
  var S1 = L('what-we-want-to-explain','§ 5.1 What we want to explain'), S2 = L('two-pieces-apart','§ 5.2 Two pieces apart'),
      S3 = L('contact-the-depletion-layer-forms','§ 5.3 The depletion layer forms'), S5 = L('at-equilibrium-the-fermi-level-is-constant','§ 5.5 The Fermi level is constant'),
      S6 = L('the-junction-in-bands','§ 5.6 The junction in bands'), S7 = L('carrier-densities-across-the-junction','§ 5.7 Densities across the junction'),
      S8 = L('the-built-in-voltage-two-routes-one-result','§ 5.8 The built-in voltage'), S9 = L('the-electrostatics-of-the-layer-width-and-peak-field','§ 5.9 Width and peak field'),
      S10 = L('clarifications','§ 5.10 Clarifications');

  var items = [

  F({ id:'5-01', t:'E', l:[S1],
    q:'How is a real PN junction made?',
    o:[['Inside one crystal: one region is doped p and the next n, so the crystal stays continuous across the junction.',1,'The thought experiment of two pieces pressed together is only a way to reason; it is told for the engineer’s culture.'],
       ['By pressing a p-type piece against an n-type piece.',0,'That is the thought experiment. A real contact between two pieces would be full of defects.'],
       ['By gluing two wafers with a conducting paste.',0,'The junction must be inside a single crystal.'],
       ['By heating a metal on a silicon wafer.',0,'That gives a metal–semiconductor contact, a different building block.']] }),

  F({ id:'5-02', t:'E', l:[S3],
    q:'At the contact, majority carriers diffuse to the other side. Why does this stop?',
    o:[['They uncover fixed ions; the ions create a field, and the field drives a drift that opposes the diffusion. Equilibrium comes when the two balance.',1,'At equilibrium no current flows: drift and diffusion cancel for each carrier.'],
       ['Because all the majority carriers have crossed.',0,'Only a tiny fraction crosses before the field stops the flow.'],
       ['Because the two sides become identical.',0,'The two sides keep their dopings; a field region forms between them.'],
       ['Because the carriers run out of energy.',0,'Their thermal energy is unchanged; it is the field that balances the diffusion.']] }),

  F({ id:'5-03', t:'E', l:[S3],
    q:'At the highest level of abstraction, what does a PN junction at equilibrium look like?',
    o:[['Two conductors (the neutral regions) with an “insulating zone” between them: the space-charge region, empty of free carriers.',1,'This picture already explains the capacitance of Chapter 7 and the valve of Chapter 6.'],
       ['A single uniform conductor.',0,'The space-charge region is depleted of carriers and behaves as an insulator.'],
       ['Two insulators separated by a metal.',0,'It is the reverse: two conducting regions around a depleted one.'],
       ['A resistor with a fixed value.',0,'Its behaviour is strongly non-linear, as Chapter 6 shows.']] }),

  F({ id:'5-04', t:'E', l:[S5, S6],
    q:'In the band picture of a junction at equilibrium, what is constant through the whole device?',
    o:[['The Fermi level. So the bands bend: the bending is the potential, and its slope is the field.',1,'The step of the bands across the junction is $qV_d$.'],
       ['The conduction band edge.',0,'It bends by $qV_d$ across the space-charge region.'],
       ['The carrier densities.',0,'They change by many orders of magnitude across the junction.'],
       ['The electric field.',0,'The field is zero in the neutral regions and peaks at the junction.']] }),

  F({ id:'5-05', t:'E', l:[S7],
    q:'What does the densities picture add to the junction at equilibrium?',
    o:[['Only a small Boltzmann fraction, $e^{-qV_d/kT}$, of the majority carriers climbs the step; it equals the minority density on the other side.',1,'This links the densities on the two sides and gives one route to $V_d$.'],
       ['That all majority carriers cross the junction.',0,'Only a tiny fraction does.'],
       ['That the densities are equal on both sides.',0,'They differ by many orders of magnitude.'],
       ['That the minority densities vanish.',0,'They stay at $n_i^2/N$ on each side.']] }),

  F({ id:'5-06', t:'E', l:[S8],
    q:'The chapter derives the built-in voltage by two routes. Which?',
    o:[['By aligning the Fermi levels of the two sides, or by integrating the balance of drift and diffusion across the space-charge region.',1,'Two routes, one result: $V_d = (kT/q)\\ln(N_A N_D/n_i^2)$. Follow whichever you prefer.'],
       ['By measuring it with a voltmeter, or with an oscilloscope.',0,'No instrument connected to the diode can read $V_d$.'],
       ['From Ohm’s law, or from Kirchhoff’s law.',0,'It comes from the equilibrium of the carriers.'],
       ['From the band gap alone.',0,'The gap bounds it, but the dopings set it.']] }),

  F({ id:'5-07', t:'E', l:[S10],
    q:'Is the built-in voltage $V_d$ (0.835 V for the reference junction) the voltage at which a diode “turns on”?',
    o:[['No. $V_d$ is an internal step of potential at equilibrium; the turn-on voltage is a practical reading of the characteristic, and a voltmeter cannot read $V_d$.',1,'Chapter 6 shows the current grows exponentially with no true threshold.'],
       ['Yes, they are the same thing.',0,'A frequent confusion. The forward current is already large well below $V_d$.'],
       ['Yes, and a voltmeter across the diode shows it.',0,'The contact potentials cancel $V_d$ around the loop: the voltmeter reads zero.'],
       ['No, $V_d$ is always larger than the gap.',0,'$qV_d$ is smaller than $E_g$ in a nondegenerate junction.']] }),

  F({ id:'5-08', t:'A', l:[S10],
    q:'Why does a voltmeter connected across an unbiased diode read zero, although the junction holds $V_d$?',
    o:[['At equilibrium the Fermi level is flat through the whole circuit: the contact potentials at the metal contacts cancel $V_d$ around the loop.',1,'No current can flow from an equilibrium junction; a battery inside a diode would violate thermodynamics.'],
       ['Because $V_d$ is too small to measure.',0,'0.8 V is easy to measure; the point is that it cancels around the loop.'],
       ['Because the voltmeter’s resistance is too low.',0,'Any voltmeter reads zero, because nothing drives a current.'],
       ['Because $V_d$ only exists under light.',0,'It exists at equilibrium, in the dark.']] }),

  F({ id:'5-09', t:'E', l:[S9],
    q:'What does Poisson’s equation give for the space-charge region?',
    o:[['The field, its peak value at the junction, and the widths of the region on each side.',1,'From the charge of the uncovered ions, integrated once for the field and twice for the potential.'],
       ['The current through the junction.',0,'At equilibrium no current flows; Poisson gives the electrostatics.'],
       ['The value of $n_i$.',0,'That comes from Chapter 3.'],
       ['The lifetime of the carriers.',0,'That belongs to Chapter 4.']] }),

  F({ id:'5-10', t:'E', l:[S9],
    q:'In the reference junction, $N_A = 10^{18}$ cm⁻³ and $N_D = 10^{16}$ cm⁻³. Where does the space-charge region lie?',
    o:[['Mostly in the lightly doped N side: the two sides must hold the same charge, so the widths are inversely proportional to the dopings.',1,'$W_p N_A = W_n N_D$: here the N side holds 99 % of the width.'],
       ['Mostly in the heavily doped P side.',0,'The heavily doped side needs only a thin layer to hold the same charge.'],
       ['Equally on both sides.',0,'Only for a symmetric junction.'],
       ['Entirely outside the semiconductor.',0,'It lies across the metallurgical junction.']] }),

  F({ id:'5-11', t:'A', l:[S9],
    q:'Why does the course ask you to know how the widths $W_n$ and $W_p$ are derived, rather than to memorise them?',
    o:[['Because the derivation is the reasoning the capacitances of Chapter 7 reuse; the expressions themselves are given in an exam.',1,'This is the course’s rule: understand how each expression is derived, then use it with confidence.'],
       ['Because the widths are not important.',0,'They are needed for the capacitances.'],
       ['Because they cannot be computed.',0,'They are computed in the chapter.'],
       ['Because they are always equal.',0,'They differ by the ratio of the dopings.']] }),

  F({ id:'5-12', t:'A', l:[S2],
    q:'Before contact, the P and N pieces have the same bands. What differs between them?',
    o:[['Only the Fermi level: near $E_V$ in the P piece, near $E_C$ in the N piece; the difference is $kT\\ln(N_A N_D/n_i^2)$.',1,'At contact, the Fermi levels align, and that difference becomes the step $qV_d$.'],
       ['The gap.',0,'Doping leaves the gap unchanged (Chapter 3).'],
       ['The effective masses.',0,'They are properties of the crystal, unchanged by doping.'],
       ['Nothing at all.',0,'Their Fermi levels differ by 0.835 eV in the reference case.']] }),

  F({ id:'5-13', t:'A', l:[S3],
    q:'Why is the space-charge region “depleted”?',
    o:[['The field sweeps the free carriers out of it, so only the fixed ionised dopants remain.',1,'This is the depletion approximation used by Poisson’s equation.'],
       ['Because the dopants have left it.',0,'The dopants are fixed in the lattice; the free carriers leave.'],
       ['Because no bond can break there.',0,'Pairs are generated there too; the field removes them.'],
       ['Because it is made of oxide.',0,'It is silicon, just emptied of free carriers.']] }),

  /* ---------- random values ---------- */
  { id:'5-g1', t:'E', l:[S8],
    gen:function(R){
      var a = R.pick([16,17,18]), d = R.pick([14,15,16]), NA = Math.pow(10,a), ND = Math.pow(10,d), Vd = kT*Math.log(NA*ND/(ni*ni));
      return { q:'A silicon junction at 300 K ($kT/q = 25.9$ mV, $n_i = 10^{10}$ cm⁻³) has $N_A = $ '+pw(NA)+' cm⁻³ and $N_D = $ '+pw(ND)+' cm⁻³. What is its built-in voltage?',
        o:[[volt(Vd),1,'$V_d = (kT/q)\\ln(N_A N_D/n_i^2)$.'],
           [volt(kT*Math.log(NA*ND/ni)),0,'This divides by $n_i$ instead of $n_i^2$.'],
           [volt(kT*Math.log10(NA*ND/(ni*ni))),0,'This uses a base-10 logarithm.'],
           [volt(kT*Math.log(ND/ni)),0,'This keeps only the N side’s share; the P side adds $kT\\ln(N_A/n_i)$.']] }; } },

  { id:'5-g2', t:'A', l:[S9],
    gen:function(R){
      var a = R.pick([17,18]), d = R.pick([14,15,16]), r = Math.pow(10, a-d);
      return { q:'A junction has $N_A = $ '+pw(Math.pow(10,a))+' cm⁻³ and $N_D = $ '+pw(Math.pow(10,d))+' cm⁻³. What is the ratio $W_n/W_p$ of the widths of the space-charge region on the two sides?',
        o:[[R.sci(r,1).replace(/^1$/,'1'),1,'Equal charges on both sides: $qN_A W_p = qN_D W_n$, so $W_n/W_p = N_A/N_D$.'],
           [R.sci(1/r,1),0,'This inverts the ratio: the lightly doped side holds the wider part.'],
           [R.sci(Math.sqrt(r),1),0,'This takes a square root; the charge balance is linear in the widths.'],
           ['1',0,'Equal widths only for a symmetric junction.']] }; } }
  ];

  SDP.bank(5, {
    title:'The PN junction at equilibrium',
    idea:'Bring P and N together: majority carriers diffuse, uncover fixed ions, and the field of these ions drives a drift that stops the diffusion. The junction becomes two conductors with an insulating space-charge region between them. The Fermi level is flat, the bands bend by $qV_d$, and only a Boltzmann fraction of the carriers climbs the step. The built-in voltage comes by two routes: $V_d = (kT/q)\\ln(N_A N_D/n_i^2)$. It is not the turn-on voltage, and no voltmeter can read it.',
    minutes:20, draw:10, items:items });
})();
