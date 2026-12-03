/* Semiconductor Devices Physics — question bank, Chapter 6: The PN junction out of equilibrium.
 * Format: see assets/quiz-engine.js. Reference diode: J0 = 2.1e-12 A/cm2, kT/q = 25.9 mV. */
(function(){
  var F = SDP.fix, R = SDP.R;
  function L(h, s){ return { h:'ch6.html#'+h, s:s }; }
  var kT = 0.02585;
  function num(x){ return (Math.abs(x) >= 0.01 && Math.abs(x) < 1e4) ? String(+x.toPrecision(3)) : R.sci(x, 2); }
  var S1 = L('what-changes-when-a-voltage-is-applied','§ 6.1 What changes'), S2 = L('where-the-voltage-drops','§ 6.2 Where the voltage drops'),
      S3 = L('the-barrier-and-the-four-crossing-fluxes','§ 6.3 The barrier and the four fluxes'), S4 = L('the-bands-under-bias','§ 6.4 The bands under bias'),
      S6 = L('the-minority-densities-at-the-edges','§ 6.6 Minority densities at the edges'), S8 = L('from-the-lamp-to-the-junction','§ 6.8 From the lamp to the junction'),
      S9 = L('the-neutral-regions-minority-carriers-diffuse','§ 6.9 Minority carriers diffuse'), S10 = L('the-shockley-law-of-the-long-diode','§ 6.10 The Shockley law'),
      S11 = L('worked-example-the-short-diode','§ 6.11 The short diode'), S13 = L('the-characteristic-and-its-limits','§ 6.13 The characteristic and its limits'),
      S15 = L('the-photovoltaic-effect','§ 6.15 The photovoltaic effect'), S16 = L('the-light-emitting-diode','§ 6.16 The LED'),
      S17 = L('a-short-neutral-region-and-the-transistor-of-1947','§ 6.17 The transistor of 1947');

  var items = [

  F({ id:'6-01', t:'E', l:[S1, S4],
    q:'What single change turns the junction of Chapter 5 into a biased junction?',
    o:[['The built-in voltage $V_d$ becomes $V_d - V$; everything else follows from this replacement.',1,'The barrier is lowered in forward bias ($V > 0$) and raised in reverse bias.'],
       ['The gap becomes $E_g - qV$.',0,'The gap is a property of the material; it does not change with bias.'],
       ['The dopings change with the voltage.',0,'The dopings are fixed.'],
       ['The Fermi level stays flat, as at equilibrium.',0,'Under bias the quasi-Fermi levels separate by $qV$ across the space-charge region.']] }),

  F({ id:'6-02', t:'E', l:[S2],
    q:'Where does the applied voltage drop in a diode?',
    o:[['Almost entirely across the space-charge region, which is the only region poor in carriers.',1,'The neutral regions are good conductors, so they take almost none of the voltage at low current.'],
       ['Uniformly along the whole device.',0,'The neutral regions conduct well; the depleted region takes the voltage.'],
       ['In the metal contacts.',0,'They are ohmic and take almost no voltage.'],
       ['In the neutral N region only.',0,'It is a good conductor; the depleted region takes the voltage.']] }),

  F({ id:'6-03', t:'E', l:[S1],
    q:'What is the simplest picture of a diode in reverse and in forward bias?',
    o:[['Reverse: the field increases and the space-charge region widens, the valve is off. Forward: the field decreases and the region narrows.',1,'A first layer of understanding, very close to how the junction really works.'],
       ['Reverse: the region narrows. Forward: it widens.',0,'This is inverted: reverse bias adds to the built-in step and widens the region.'],
       ['Both biases widen the region.',0,'Forward bias reduces the step and narrows it.'],
       ['The region does not change with bias.',0,'Its width follows $\\sqrt{V_d - V}$.']] }),

  F({ id:'6-04', t:'E', l:[S3],
    q:'Why does the drift current across the junction stay the same whatever the bias?',
    o:[['It is limited by the supply of minority carriers that reach the edge of the space-charge region; every one that arrives is swept across, whatever the field.',1,'Only the diffusion flux of majority carriers over the barrier depends on the bias.'],
       ['Because the drift velocity is saturated.',0,'The limit is the number of minority carriers arriving, not their speed.'],
       ['Because the field does not change with bias.',0,'The field does change; the drift current does not, because the supply of carriers limits it.'],
       ['It does not stay the same: it grows exponentially.',0,'That is the diffusion flux over the barrier.']] }),

  F({ id:'6-05', t:'E', l:[S3],
    q:'In forward bias, by how much is the diffusion flux of majority carriers over the barrier multiplied?',
    o:[['By $e^{qV/kT}$: lowering the barrier by $qV$ raises the Boltzmann fraction that climbs it.',1,'This asymmetry between the two fluxes is rectification.'],
       ['By $V/V_d$.',0,'The dependence is exponential, through the Boltzmann factor.'],
       ['By 2.',0,'The factor depends on $V$, exponentially.'],
       ['It is not changed; only drift changes.',0,'It is the other way round.']] }),

  F({ id:'6-06', t:'E', l:[S6],
    q:'What is the immediate consequence of replacing $V_d$ by $V_d - V$ for the densities?',
    o:[['An imbalance at the edges of the space-charge region: minority carriers are injected in forward bias, and the edges are emptied in reverse bias.',1,'At the edge of the N side, $p = p_{n0}\\,e^{qV/kT}$.'],
       ['The majority densities double.',0,'In low injection the majority densities hardly change.'],
       ['Nothing changes at the edges.',0,'The edge minority densities follow $e^{qV/kT}$.'],
       ['The minority carriers disappear in forward bias.',0,'They increase strongly: they are injected.']] }),

  F({ id:'6-07', t:'E', l:[S9, S10],
    q:'How does the course derive the Shockley law?',
    o:[['The neutral regions stay neutral, so the current there is the diffusion of injected minority carriers; the ambipolar equation of Chapter 4 in steady state gives their profile, its slope at each edge gives the current, and the two edges add.',1,'$J = J_0\\left(e^{qV/kT} - 1\\right)$.'],
       ['By measuring many diodes and fitting an exponential.',0,'The law is derived from the physics; its success validates that physics.'],
       ['From Ohm’s law in the neutral regions.',0,'The current there is diffusion of minority carriers, not drift.'],
       ['From the drift current in the space-charge region.',0,'The current is computed at the edges, from the diffusion of minority carriers.']] }),

  F({ id:'6-08', t:'A', l:[S8],
    q:'Under the lamp of Chapter 4, excess carriers had a gradient and no current flowed. Why do the gradients of a forward-biased junction carry a current?',
    o:[['Under the lamp, electrons and holes diffuse the same way with opposite charges, so their currents cancel. In the junction, electrons diffuse into P and holes into N, in opposite directions: with opposite charges, both currents point from P to N and add.',1,'A minority gradient is not by itself a current; the geometry of the junction makes the two contributions add.'],
       ['Because the junction is hotter than the lit bar.',0,'Temperature is the same; the directions of the flows differ.'],
       ['Because there is no gradient under the lamp.',0,'There is one; its electron and hole currents cancel.'],
       ['Because holes do not diffuse under light.',0,'They do, alongside the electrons, which is why the currents cancel.']] }),

  F({ id:'6-09', t:'E', l:[S10],
    q:'Does the Shockley law have a threshold voltage?',
    o:[['No: the current grows exponentially, multiplied by ten every 60 mV; a “turn-on voltage” is only where it becomes large on a linear plot.',1,'This is why the turn-on voltage is a practical reading, not a property of the law.'],
       ['Yes, the current is zero below $V_d$.',0,'The current grows smoothly from zero bias.'],
       ['Yes, at 0.7 V for every diode.',0,'0.7 V is a common practical reading, not a threshold of the law.'],
       ['Yes, at $kT/q$.',0,'$kT/q$ sets the scale of the exponential, not a threshold.']] }),

  F({ id:'6-10', t:'A', l:[S10],
    q:'What does the success of the Shockley law tell us?',
    o:[['That the whole theory behind it holds, from the bands to Boltzmann statistics: it was a success in the history of physics.',1,'A law derived from first principles that matches measured diodes over many decades of current.'],
       ['That diodes are linear devices.',0,'The law is exponential.'],
       ['That the space-charge region does not matter.',0,'The edges of that region set the boundary conditions.'],
       ['Nothing beyond curve fitting.',0,'It is derived, not fitted.']] }),

  F({ id:'6-11', t:'E', l:[S11, S17],
    q:'What distinguishes a short diode from a long diode?',
    o:[['In the short diode the injected minority carriers reach the ohmic contact before recombining; in the long one they recombine first.',1,'The short neutral region gives a straight-line profile; this becomes essential for the transistor.'],
       ['The short diode has a shorter space-charge region.',0,'The distinction concerns the neutral regions, compared with the diffusion length.'],
       ['The short diode cannot rectify.',0,'Both rectify; their saturation currents differ.'],
       ['The long diode has no contacts.',0,'Both have ohmic contacts; in the long one the carriers recombine before reaching them.']] }),

  F({ id:'6-12', t:'E', l:[S15],
    q:'How does a solar cell work?',
    o:[['Light creates pairs in or near the space-charge region, and the field of the junction separates the electron from the hole; a voltage builds up, like a battery.',1,'Unlike a lit bar, the junction’s field sorts the two carriers to opposite sides.'],
       ['Light heats the junction, which produces a thermoelectric voltage.',0,'It is the separation of pairs by the field, not a thermal effect.'],
       ['Light lowers the gap until current flows.',0,'The gap does not change.'],
       ['The cell stores light and releases it later.',0,'It converts light into a current at once.']] }),

  F({ id:'6-13', t:'A', l:[S15],
    q:'Why is the open-circuit voltage of a silicon solar cell (about 0.6 V) below its built-in voltage?',
    o:[['Because $V_{oc}$ is where the forward current of the diode cancels the light current; that happens before the barrier is fully removed.',1,'$V_{oc} = (kT/q)\\ln(1 + J_{ph}/J_0)$.'],
       ['Because of the resistance of the contacts.',0,'In open circuit no current flows through the contacts.'],
       ['Because only half of the light is absorbed.',0,'$V_{oc}$ depends only logarithmically on the light current.'],
       ['It is not; $V_{oc} = V_d$.',0,'$V_{oc}$ stays below $V_d$.']] }),

  F({ id:'6-14', t:'E', l:[S16],
    q:'Where does a light-emitting diode emit, and why are LEDs not made of silicon?',
    o:[['Forward bias injects carriers that recombine near the edges of the space-charge region on both sides; emission needs a direct gap, which silicon lacks.',1,'In silicon the pairs recombine mostly through defects, giving heat.'],
       ['In the metal contacts; silicon is too dark.',0,'Emission comes from radiative recombination near the junction.'],
       ['In reverse bias; silicon cannot be reverse biased.',0,'LEDs work in forward bias.'],
       ['In the space-charge region only; silicon’s region is too thin.',0,'Recombination happens near the edges, on both sides.']] }),

  F({ id:'6-15', t:'A', l:[S13],
    q:'Which limits of the ideal diode model does the chapter name without treating them?',
    o:[['High injection, breakdown and series resistance.',1,'The ideal model holds over many decades of current; these effects bound it.'],
       ['Rectification and the photovoltaic effect.',0,'These are explained by the model.'],
       ['The Einstein relation and the continuity equation.',0,'These are tools of the model.'],
       ['Mass action and neutrality.',0,'These are assumptions it relies on.']] }),

  /* ---------- random values ---------- */
  { id:'6-g1', t:'E', l:[S10],
    gen:function(R){
      var dV = R.pick([30,60,90,120,180]), f = Math.exp(dV/1000/kT);
      return { q:'A diode in forward bias ($V \\gg kT/q$, $kT/q = 25.9$ mV) carries a current $I$. The voltage is raised by '+dV+' mV. By what factor is the current multiplied?',
        o:[[num(f),1,'$I \\propto e^{qV/kT}$: the factor is $e^{\\Delta V/(kT/q)}$, about ten for every 60 mV.'],
           [num(1 + dV/60),0,'This assumes a linear growth; the law is exponential.'],
           [num(Math.exp(dV/1000/(2*kT))),0,'This uses $2kT/q$; the ideal Shockley law has $kT/q$.'],
           [num(dV/25.9),0,'This divides the voltages without the exponential.']] }; } },

  { id:'6-g2', t:'A', l:[S15],
    gen:function(R){
      var Jph = R.pick([10,20,30,35,40]), J0 = 2.1e-12, Voc = kT*Math.log(1 + Jph*1e-3/J0);
      return { q:'A solar cell has $J_0 = 2.1\\times10^{-12}$ A/cm² and a light current $J_{ph} = '+Jph+'$ mA/cm². What is its open-circuit voltage ($kT/q = 25.9$ mV)?',
        o:[[(+Voc.toFixed(3))+' V',1,'$V_{oc} = (kT/q)\\ln(1 + J_{ph}/J_0)$: the forward current cancels the light current.'],
           ['0.835 V',0,'This is the built-in voltage of the reference junction; $V_{oc}$ stays below it.'],
           [(+(kT*Math.log10(Jph*1e-3/J0)).toFixed(3))+' V',0,'This uses a base-10 logarithm.'],
           [(+(kT*Math.log(1 + Jph/J0)).toFixed(3))+' V',0,'This leaves $J_{ph}$ in mA/cm² while $J_0$ is in A/cm².']] }; } }
  ];

  SDP.bank(6, {
    title:'The PN junction out of equilibrium',
    idea:'Chapter 6 makes one change to Chapter 5: $V_d$ becomes $V_d - V$. The voltage acts only through the barrier: drift is unchanged, diffusion over the barrier is multiplied by $e^{qV/kT}$, and minority carriers are injected at the edges. Their diffusion in the neutral regions, given by the ambipolar equation in steady state, yields the Shockley law, with no threshold. Light gives the solar cell; recombination gives the LED, but not in silicon.',
    minutes:20, draw:10, items:items });
})();
