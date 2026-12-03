/* Semiconductor Devices Physics — question bank, Chapter 7: The capacitance effects of the junction.
 * Format: see assets/quiz-engine.js. Reference diode: CT0 = 3.15 pF, Vd = 0.835 V, CD = I x 0.330 nF/µA. */
(function(){
  var F = SDP.fix, R = SDP.R;
  function L(h, s){ return { h:'ch7.html#'+h, s:s }; }
  var S1 = L('why-a-junction-stores-charge','§ 7.1 Why a junction stores charge'), S2 = L('the-scr-under-reverse-bias','§ 7.2 The SCR under reverse bias'),
      S3 = L('the-transition-capacitance-c_t','§ 7.3 The transition capacitance'), S4 = L('measuring-a-junction-with-1c_t2','§ 7.4 Measuring with 1/C_T²'),
      S5 = L('engineering-cv-the-varicap','§ 7.5 The varicap'), S6 = L('the-stored-minority-charge','§ 7.6 The stored minority charge'),
      S7 = L('the-diffusion-capacitance-c_d','§ 7.7 The diffusion capacitance'), S8 = L('c_t-and-c_d-across-the-bias-range','§ 7.8 C_T and C_D across the bias range'),
      S9 = L('the-small-signal-diode','§ 7.9 The small-signal diode'), S10 = L('switching-a-diode-off','§ 7.10 Switching a diode off');

  var items = [

  F({ id:'7-01', t:'E', l:[S1],
    q:'Chapter 7 adds no new physics. Where does the junction store charge?',
    o:[['In two places: the ionised dopants of the space-charge region, and the minority carriers injected into the neutral regions.',1,'The first gives the transition capacitance $C_T$, the second the diffusion capacitance $C_D$.'],
       ['Only in the metal contacts.',0,'The contacts are ohmic; the storage is in the semiconductor.'],
       ['Only in the oxide layer.',0,'A PN junction has no oxide; that is the MOS structure.'],
       ['Nowhere: a diode is not a capacitor.',0,'It stores charge in two ways, which matter at high frequency and when switching.']] }),

  F({ id:'7-02', t:'E', l:[S3],
    q:'What is the “breathing” of the space-charge region?',
    o:[['As the voltage changes, the region widens and narrows, and charge enters or leaves at its two edges: this is the transition capacitance.',1,'Nothing changes inside the region; the charge is added only at its edges, a distance $W$ apart, like the plates of a capacitor.'],
       ['The regular oscillation of the carriers at the plasma frequency.',0,'That belongs to Chapter 1; the “breathing” is a slow following of the voltage.'],
       ['The recombination of the injected carriers.',0,'That is linked to the diffusion capacitance, not to the breathing of the region.'],
       ['The heating and cooling of the junction.',0,'The image concerns charge, not temperature.']] }),

  F({ id:'7-03', t:'E', l:[S3],
    q:'Why is the transition capacitance $C_T = \\varepsilon S/W$ the same formula as a parallel-plate capacitor?',
    o:[['A small step of voltage adds charge only at the two edges of the space-charge region, a distance $W$ apart: two plates and a dielectric between them.',1,'It is a differential capacitance, $dQ/dV$, and $W$ depends on the voltage.'],
       ['Because a real capacitor is built inside the diode.',0,'No separate capacitor exists; the space-charge region plays its role.'],
       ['Because the junction is made of metal plates.',0,'It is all semiconductor.'],
       ['It is a coincidence.',0,'It follows from where the charge is added.']] }),

  F({ id:'7-04', t:'E', l:[S2, S3],
    q:'What happens to $C_T$ when the reverse bias increases?',
    o:[['It decreases: the space-charge region widens, so the plates move apart.',1,'For a one-sided abrupt junction, $C_T = C_{T0}/\\sqrt{1 - V/V_d}$.'],
       ['It increases.',0,'A wider region means a smaller capacitance.'],
       ['It stays constant.',0,'The width, and so $C_T$, follow the voltage.'],
       ['It becomes negative.',0,'A capacitance stays positive.']] }),

  F({ id:'7-05', t:'A', l:[S4],
    q:'How can a capacitance measurement give the doping and the built-in voltage of a junction?',
    o:[['For an abrupt junction $1/C_T^2$ is a straight line against $V$: its slope gives the doping of the lightly doped side, its intercept gives $V_d$.',1,'A standard characterisation technique.'],
       ['From the maximum of $C_T$.',0,'$C_T$ has no maximum in reverse bias; the straight line of $1/C_T^2$ is used.'],
       ['From the current at zero bias.',0,'At zero bias the current is zero.'],
       ['It cannot: capacitance says nothing about doping.',0,'The width, hence $C_T$, depends on the doping.']] }),

  F({ id:'7-06', t:'E', l:[S5],
    q:'What is a varicap?',
    o:[['A diode used in reverse bias as a capacitor tuned by a voltage, through its transition capacitance; its doping profile can be engineered, not abrupt, to give the $C(V)$ law the circuit needs.',1,'A fundamental device of high-frequency circuits, such as tuners and voltage-controlled oscillators.'],
       ['A diode used in forward bias to store charge.',0,'In forward bias the diffusion capacitance is lossy and tied to the current; tuning uses $C_T$ in reverse.'],
       ['A variable resistor.',0,'It is a variable capacitor.'],
       ['A light-emitting diode with variable colour.',0,'It has nothing to do with light.']] }),

  F({ id:'7-07', t:'E', l:[S6, S7],
    q:'Where does the diffusion capacitance come from?',
    o:[['Forward bias injects minority carriers into the neutral regions; this stored charge grows with the voltage, and it disappears when the bias is released.',1,'$C_D = (q/kT)\\,\\bar\\tau\\,I$: proportional to the current.'],
       ['From the breathing of the space-charge region.',0,'That is the transition capacitance.'],
       ['From the metal contacts.',0,'The charge is stored in the neutral regions.'],
       ['From the dopant ions in the neutral regions.',0,'Those are neutralised by the majority carriers; the stored charge is the injected minority carriers.']] }),

  F({ id:'7-08', t:'E', l:[S8],
    q:'Which capacitance dominates in each bias range?',
    o:[['$C_T$ in reverse bias; $C_D$ in forward bias, where it grows with the current and reaches nanofarads against picofarads.',1,'They cross at a small forward voltage.'],
       ['$C_D$ in reverse bias, $C_T$ in forward bias.',0,'In reverse bias almost no carriers are injected: $C_D$ vanishes.'],
       ['Always $C_T$.',0,'In forward bias the stored minority charge dominates.'],
       ['They are always equal.',0,'They follow different laws and differ by orders of magnitude.']] }),

  F({ id:'7-09', t:'E', l:[S10],
    q:'Why does a diode not switch off at once when its forward bias is reversed?',
    o:[['The stored minority charge must leave first: a reverse current flows for a storage time, set by the lifetime of the carriers.',1,'Fast diodes are made with short lifetimes or short neutral regions.'],
       ['Because the metal contacts are slow.',0,'The delay comes from the stored charge in the semiconductor.'],
       ['Because the space-charge region needs to heat up.',0,'It is a charge effect, not a thermal one.'],
       ['It does switch off at once.',0,'The stored charge must first be removed.']] }),

  F({ id:'7-10', t:'A', l:[S9],
    q:'What is the small-signal model of a forward-biased diode?',
    o:[['A dynamic resistance $r_d$ in parallel with $C_T + C_D$.',1,'The resistance comes from the slope of the characteristic; the capacitances from the two stores of charge.'],
       ['A battery of 0.7 V.',0,'That is a large-signal approximation; small signals see $r_d$ and the capacitances.'],
       ['An open circuit.',0,'Only in reverse bias does the diode approach an open circuit, still with $C_T$.'],
       ['A pure capacitance $C_T$.',0,'In forward bias $r_d$ and $C_D$ dominate.']] }),

  F({ id:'7-11', t:'A', l:[S7],
    q:'Why is the diffusion capacitance not used for tuning circuits?',
    o:[['It is tied to the forward current, so it comes with a conductance that dissipates, and its value cannot be set independently of the current.',1,'Tuning uses $C_T$ in reverse bias, where almost no current flows.'],
       ['Because it is too small.',0,'It is in fact large, nanofarads.'],
       ['Because it does not depend on the voltage.',0,'It does, strongly, through the current.'],
       ['Because it exists only in reverse bias.',0,'It exists only in forward bias.']] }),

  F({ id:'7-12', t:'A', l:[S2, S3],
    q:'In a one-sided junction ($N_A \\gg N_D$), which doping sets the transition capacitance?',
    o:[['The doping of the lightly doped side: the whole space-charge region lies there, so its width, and $C_T$, depend on $N_D$ alone.',1,'$C_{T0} = S\\sqrt{\\varepsilon q N_D/2V_d}$ for the reference diode.'],
       ['The doping of the heavily doped side.',0,'That side holds only a thin layer of the region.'],
       ['Both dopings equally.',0,'Only for a symmetric junction.'],
       ['Neither: $C_T$ depends only on the area.',0,'The width depends on the doping of the lightly doped side.']] }),

  F({ id:'7-13', t:'E', l:[S10],
    q:'How are fast-switching diodes made?',
    o:[['With a shorter storage time: a shorter lifetime, or a short neutral region where the transit time replaces the lifetime.',1,'The same idea makes the short base of the transistor fast (Chapter 8).'],
       ['With a larger junction area.',0,'A larger area stores more charge and makes the diode slower.'],
       ['With a heavier current in forward bias.',0,'More forward current stores more charge, so the switch-off is longer.'],
       ['With a longer neutral region.',0,'A longer region stores more charge.']] }),

  /* ---------- random values ---------- */
  { id:'7-g1', t:'E', l:[S3],
    gen:function(R){
      var V = R.pick([-1,-2,-3,-5,-10]), CT0 = 3.15, Vd = 0.835, C = CT0/Math.sqrt(1 - V/Vd);
      var pf = function(x){ return (+x.toPrecision(3)) + ' pF'; };
      return { q:'A one-sided abrupt junction has $C_{T0} = 3.15$ pF at zero bias and $V_d = 0.835$ V. What is its transition capacitance at $V = '+V+'$ V?',
        o:[[pf(C),1,'$C_T = C_{T0}/\\sqrt{1 - V/V_d}$: the space-charge region widens as the square root of $V_d - V$.'],
           [pf(CT0/(1 - V/Vd)),0,'This forgets the square root.'],
           [pf(CT0*Math.sqrt(1 - V/Vd)),0,'This multiplies instead of dividing: reverse bias lowers $C_T$.'],
           [pf(CT0/Math.pow(1 - V/Vd, 1/3)),0,'This uses the 1/3 power of a linearly graded junction; an abrupt junction has the square root.']] }; } },

  { id:'7-g2', t:'A', l:[S7],
    gen:function(R){
      var I = R.pick([1,2,5,10,20,100]), C = I*0.330;
      var nf = function(x){ return x < 1 ? (+(x*1000).toPrecision(3)) + ' pF' : x < 1000 ? (+x.toPrecision(3)) + ' nF' : (+(x/1000).toPrecision(3)) + ' µF'; };
      return { q:'For the reference diode, the diffusion capacitance is $C_D = I\\times0.330$ nF/µA. What is $C_D$ at a forward current of '+I+' µA?',
        o:[[nf(C),1,'$C_D$ is proportional to the current.'],
           [nf(C*1000),0,'This reads the constant as 0.330 µF/µA instead of nF/µA.'],
           [nf(C/1000),0,'This mixes µA and mA.'],
           ['3.15 pF',0,'This is $C_{T0}$, the transition capacitance at zero bias, not $C_D$.']] }; } }
  ];

  SDP.bank(7, {
    title:'The capacitance effects of the junction',
    idea:'A junction stores charge in two places, so it has two capacitances. The space-charge region “breathes” with the voltage: charge enters or leaves at its edges, which gives $C_T = \\varepsilon S/W(V)$, dominant in reverse bias and the basis of the varicap. The injected minority carriers give $C_D$, proportional to the current, dominant in forward bias. Because of the stored charge, a diode does not switch off at once.',
    minutes:20, draw:10, items:items });
})();
