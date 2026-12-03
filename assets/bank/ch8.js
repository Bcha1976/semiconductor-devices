/* Semiconductor Devices Physics — question bank, Chapter 8: The bipolar junction transistor.
 * Format: see assets/quiz-engine.js. Reference transistor: NE = 1e18, NB = 1e16, NC = 1e15 cm-3, WB = 1 µm,
 * IS = 5.6e-14 A, betaF = 121, VA = 44 V, VBE = 0.611 V at IC = 1 mA. */
(function(){
  var F = SDP.fix, R = SDP.R;
  function L(h, s){ return { h:'ch8.html#'+h, s:s }; }
  var VT = 0.0259;
  function num(x){ return (Math.abs(x) >= 0.01 && Math.abs(x) < 1e4) ? String(+x.toPrecision(3)) : R.sci(x, 2); }
  var S1 = L('technology-and-design-constraints','§ 8.1 Design constraints'), S2 = L('the-transistor-at-equilibrium-two-junctions-sharing-a-base','§ 8.2 Two junctions sharing a base'),
      S3 = L('how-the-two-junctions-work-together-the-physical-picture','§ 8.3 The physical picture'), S5 = L('forward-active-bias-barriers-scrs-and-fields','§ 8.5 Forward-active bias'),
      S6 = L('long-base-and-short-base-side-by-side','§ 8.6 Long base and short base'), S10 = L('the-currents-in-forward-active-operation','§ 8.10 The currents'),
      S11 = L('both-junctions-at-once-the-ebersmoll-equations','§ 8.11 Ebers–Moll'), S12 = L('i_c-against-v_cb-the-plateau','§ 8.12 The plateau'),
      S13 = L('the-bc-junction-forward-biased-the-knee','§ 8.13 The knee'), S14 = L('i_c-against-v_ce-a-change-of-axis','§ 8.14 A change of axis'),
      S16 = L('base-width-modulation','§ 8.16 Base-width modulation'), S17 = L('the-early-voltage-and-the-output-resistance','§ 8.17 The Early voltage'),
      S18 = L('the-two-capacitances-of-the-transistor','§ 8.18 The two capacitances');

  var items = [

  F({ id:'8-01', t:'E', l:[S2],
    q:'What is the simplest picture of an NPN transistor?',
    o:[['Two diodes back to back, sharing the base: three neutral zones, two space-charge regions, two fields.',1,'The transistor effect appears when the shared base is short.'],
       ['A single diode with a third contact.',0,'It has two junctions, emitter–base and base–collector.'],
       ['A resistor whose value is set by the base.',0,'A useful circuit idea, but not the physical structure.'],
       ['A capacitor with a gate.',0,'That evokes the MOS structure, not the bipolar transistor.']] }),

  F({ id:'8-02', t:'E', l:[S3],
    q:'With the base–collector junction reverse biased alone, the collector current is weak. Why?',
    o:[['The collector is ready to collect, but has almost nothing to collect: only the few minority carriers of the base reach it.',1,'The reverse-biased junction sweeps across whatever minority carriers arrive.'],
       ['Because the reverse-biased junction blocks all carriers.',0,'It blocks majority carriers but sweeps minority carriers across.'],
       ['Because the collector is lightly doped.',0,'The doping is not the reason; the lack of carriers to collect is.'],
       ['Because the base is too long.',0,'Even with a short base, without injection there is little to collect.']] }),

  F({ id:'8-03', t:'E', l:[S3],
    q:'Now the base–emitter junction is forward biased. What is the transistor effect?',
    o:[['The emitter injects many electrons into the base; if they reach the base–collector junction, its field sweeps them into the collector, and the collector current rises.',1,'The base–emitter voltage controls the current collected by the reverse-biased junction.'],
       ['The base current is amplified by a resistor inside the base.',0,'There is no resistor: the emitter injects, the collector collects.'],
       ['The collector injects holes into the emitter.',0,'In forward-active operation the emitter injects; the collector collects.'],
       ['The two junctions short-circuit.',0,'They keep their roles: injector and collector.']] }),

  F({ id:'8-04', t:'E', l:[S10],
    q:'What is the base current of a transistor in forward-active operation?',
    o:[['Mainly the holes that the base loses, by recombination and by injection into the emitter; it accompanies the collector current, it does not cause it.',1,'This corrects a common belief: the controlling quantity is $V_{BE}$.'],
       ['The cause of the collector current, amplified by $\\beta$.',0,'A common belief. Physically $I_C$ is set by $V_{BE}$; $I_B$ follows.'],
       ['The current of electrons crossing the base.',0,'Those electrons form the collector current.'],
       ['Zero.',0,'It is small, $I_C/\\beta$, but not zero.']] }),

  F({ id:'8-05', t:'E', l:[S6],
    q:'Why must the base be short?',
    o:[['If it is long, the injected electrons recombine before they reach the base–collector junction: the current stays in the base–emitter loop, and the device is just two diodes back to back.',1,'A short base is the short diode of Chapter 6, put to work.'],
       ['To make the transistor smaller and cheaper.',0,'Size helps, but the physical reason is that electrons must cross before recombining.'],
       ['To increase the capacitance.',0,'A short base reduces the stored charge and makes the transistor faster.'],
       ['It does not matter.',0,'It is the key design constraint.']] }),

  F({ id:'8-06', t:'E', l:[S1],
    q:'Which doping choices make a good NPN transistor?',
    o:[['A heavily doped emitter and a lightly doped, short base.',1,'The emitter then injects far more electrons into the base than the base injects holes back.'],
       ['A lightly doped emitter and a heavily doped base.',0,'The base would then inject holes into the emitter, wasting the current.'],
       ['Equal dopings everywhere.',0,'The asymmetry is what makes the emitter efficient.'],
       ['A long, heavily doped base.',0,'A long base lets electrons recombine; a heavy base doping reduces injection.']] }),

  F({ id:'8-07', t:'E', l:[S6, S10],
    q:'In a short base, what does the electron density look like, and what does it give?',
    o:[['A straight line from $n(0) = n_{B0}e^{V_{BE}/V_T}$ at the emitter side to almost zero at the collector side; its slope is the collector current.',1,'$I_C = qSD_n n(0)/W_B = I_S e^{V_{BE}/V_T}$.'],
       ['A constant density across the base.',0,'A constant density has no slope, so no diffusion current.'],
       ['An exponential decay over many diffusion lengths.',0,'That is the long base; the short base gives a straight line.'],
       ['A peak in the middle of the base.',0,'The density is highest at the emitter side.']] }),

  F({ id:'8-08', t:'E', l:[S11],
    q:'What do the Ebers–Moll equations describe?',
    o:[['The currents of the transistor as functions of the two junction voltages, $V_{BE}$ and $V_{CB}$, for both junctions at once; all the physics of the device is in them.',1,'They are obtained with the same technique as the short diode, applied to both junctions.'],
       ['The breakdown of the transistor.',0,'Breakdown lies outside the model.'],
       ['The fabrication steps.',0,'They describe currents, not fabrication.'],
       ['Only the forward-active region.',0,'They cover all the operating regions.']] }),

  F({ id:'8-09', t:'E', l:[S12],
    q:'Against $V_{CB}$ (reverse), why is the collector current a flat plateau?',
    o:[['Because the collector only collects what the emitter sends: the current is set by $V_{BE}$, which fixes the height of the plateau.',1,'The base–collector voltage only needs to keep that junction collecting.'],
       ['Because the collector resistance is infinite.',0,'There is no resistor; the plateau comes from the physics of collection.'],
       ['Because $V_{CB}$ heats the transistor.',0,'Heating is not the reason.'],
       ['It is not flat; it grows exponentially with $V_{CB}$.',0,'It is nearly flat; only the Early effect tilts it slightly.']] }),

  F({ id:'8-10', t:'E', l:[S13],
    q:'What happens when the base–collector junction becomes forward biased?',
    o:[['The collector starts injecting back into the base; the electron line flattens, and the collector current is braked and falls from the plateau to zero: this is the knee.',1,'This is the saturation region of the electronics course.'],
       ['The current rises sharply.',0,'It falls, because the collector stops collecting.'],
       ['Nothing changes.',0,'The collection is lost; the knee appears.'],
       ['The transistor breaks down.',0,'Breakdown is a reverse-bias effect, not the knee.']] }),

  F({ id:'8-11', t:'A', l:[S14],
    q:'The physics is clearest with $I_C$ against $V_{CB}$, yet the electronics course plots $I_C$ against $V_{CE}$. How are they related?',
    o:[['By a change of axis: $V_{CE} = V_{CB} + V_{BE}$, so the same curves are shifted.',1,'Nothing new happens; only the variable on the horizontal axis changes.'],
       ['They describe different devices.',0,'They describe the same transistor.'],
       ['$V_{CE}$ curves need the Early effect, the others do not.',0,'Both show the Early effect equally.'],
       ['$V_{CE}$ is always zero.',0,'It is typically several volts.']] }),

  F({ id:'8-12', t:'E', l:[S16, S17],
    q:'What causes the Early effect?',
    o:[['The base–collector space-charge region widens with the reverse bias and eats into the base, so the base gets shorter and the current rises: the plateau tilts.',1,'A real effect with a real mechanism, not an approximation. All plateaus meet at $-V_A$, which gives the output resistance $r_o = V_A/I_C$.'],
       ['Heating of the base by the current.',0,'The cause is the widening of the space-charge region.'],
       ['Breakdown of the collector junction.',0,'Breakdown happens at much higher voltages.'],
       ['A numerical artefact of the model.',0,'It is a physical mechanism.']] }),

  F({ id:'8-13', t:'E', l:[S18],
    q:'What governs the high-frequency behaviour of a bipolar transistor?',
    o:[['The two capacitances of Chapter 7, diffusion and transition; with the slopes of the characteristics they form the usual high-frequency model, the Giacoletto model.',1,'Its use in amplifier stages belongs to the analog electronics course.'],
       ['The plasma frequency of the electrons.',0,'That is far beyond any frequency of a circuit.'],
       ['The Early voltage alone.',0,'$V_A$ sets the output resistance, not the frequency behaviour.'],
       ['The metal contacts.',0,'The capacitances of the junctions dominate.']] }),

  F({ id:'8-14', t:'A', l:[S18],
    q:'Why does a short base also make the transistor fast?',
    o:[['Less charge is stored in a short base, and electrons cross it in a short transit time, $W_B^2/2D_n$.',1,'The diffusion capacitance of the emitter junction is set by this stored charge.'],
       ['Because the base current is larger.',0,'The base current is smaller with a short base.'],
       ['Because the Early effect disappears.',0,'A short base makes the Early effect relatively stronger.'],
       ['It does not affect speed.',0,'It is one of the main factors of speed.']] }),

  F({ id:'8-15', t:'A', l:[S5],
    q:'In the band picture of forward-active operation, what happens at each junction?',
    o:[['At the emitter–base junction the barrier is lowered, so electrons pass into the base; at the base–collector junction it is raised, killing diffusion, so only drift remains, collecting whatever arrives.',1,'The same story as the physical picture, told with bands.'],
       ['Both barriers are lowered.',0,'That is saturation, where both junctions are forward biased.'],
       ['Both barriers are raised.',0,'That is cut-off: no injection, no current.'],
       ['The bands of the base disappear.',0,'The bands stay; only the barriers move.']] }),

  /* ---------- random values ---------- */
  { id:'8-g1', t:'E', l:[S10],
    gen:function(R){
      var IC = R.pick([0.1,0.5,1,2,5]), IS = 5.6e-14, V = VT*Math.log(IC*1e-3/IS);
      return { q:'A transistor has $I_S = 5.6\\times10^{-14}$ A. Which $V_{BE}$ gives $I_C = '+IC+'$ mA ($V_T = 25.9$ mV)?',
        o:[[(+V.toFixed(3))+' V',1,'$I_C = I_S e^{V_{BE}/V_T}$, so $V_{BE} = V_T\\ln(I_C/I_S)$.'],
           ['0.7 V',0,'A rule of thumb, not the value given by $I_S$ and $I_C$.'],
           [(+(VT*Math.log(IC/IS)).toFixed(3))+' V',0,'This leaves $I_C$ in mA while $I_S$ is in A.'],
           [(+(VT*Math.log10(IC*1e-3/IS)).toFixed(3))+' V',0,'This uses a base-10 logarithm.']] }; } },

  { id:'8-g2', t:'A', l:[S17],
    gen:function(R){
      var VA = R.pick([44,50,100,150]), IC = R.pick([0.5,1,2,5]), ro = VA/(IC*1e-3);
      var kohm = function(x){ return (+(x/1000).toPrecision(3)) + ' kΩ'; };
      return { q:'A transistor has an Early voltage $V_A = '+VA+'$ V and works at $I_C = '+IC+'$ mA. What is its output resistance $r_o$?',
        o:[[kohm(ro),1,'$r_o \\approx V_A/I_C$.'],
           [kohm(IC*1e-3/VA*1e6),0,'This inverts the ratio.'],
           [kohm(VA/IC),0,'This leaves $I_C$ in mA.'],
           [kohm(ro/121),0,'This divides by $\\beta$; $r_o$ does not involve the gain.']] }; } }
  ];

  SDP.bank(8, {
    title:'The bipolar junction transistor',
    idea:'Two junctions sharing a short base. The reverse-biased collector is ready to collect but has nothing to collect; the forward-biased emitter injects electrons; a short base lets them cross before they recombine. The base current accompanies the collector current, it does not cause it. The Ebers–Moll equations hold all the physics; the plateau, the knee and the Early effect follow, and the two capacitances of Chapter 7 set the high-frequency behaviour.',
    minutes:20, draw:10, items:items });
})();
