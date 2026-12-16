/* Semiconductor Devices Physics — question bank, Chapter 1: Transport phenomena.
 * Format: see assets/quiz-engine.js. */
(function(){
  var F = SDP.fix, R = SDP.R;
  function L(h, s){ return { h:'ch1.html#'+h, s:s }; }
  var q = 1.602e-19, k = 1.381e-23, m0 = 9.11e-31, e0 = 8.854e-12;
  function num(x){ return (Math.abs(x) >= 0.01 && Math.abs(x) < 1e4) ? String(+x.toPrecision(3)) : R.sci(x, 3); }
  var S_J = L('current-density-j-qnv','§ 1.2 Current density'), S_DR = L('drift-the-drude-model','§ 1.3 The Drude model'),
      S_OHM = L('from-the-local-to-the-macroscopic-ohms-law','§ 1.4 Ohm’s law'), S_V = L('how-fast-do-the-carriers-really-move','§ 1.5 How fast do carriers move?'),
      S_DI = L('diffusion','§ 1.6 Diffusion'), S_E = L('the-einstein-relation','§ 1.7 The Einstein relation'),
      S_C = L('total-current-and-the-continuity-equation','§ 1.8 Continuity'), S_SW = L('case-study-switching-off-a-battery','§ 1.9 Switching off a battery'),
      S_I = L('introduction-who-carries-the-current','§ 1.1 Who carries the current?');

  var items = [

  F({ id:'1-01', t:'E', l:[S_I],
    q:'Chapter 1 studies transport with a “generic carrier” of charge $q$, density $n$ and mass $m$. Why not start with electrons and holes?',
    o:[['Because transport is the same for any carrier: the results hold for electrons in a metal, for holes, or for ions.',1,'What a semiconductor’s carriers are comes in Chapters 2 and 3. The laws of motion come first, once for all.'],
       ['Because holes do not exist in metals, so the chapter cannot use them.',0,'True of metals, but not the reason: the chapter wants laws valid for every carrier.'],
       ['Because electrons and holes obey different laws of motion.',0,'They obey the same laws, with their own charge, mass and mobility.'],
       ['Because the generic carrier is easier to measure.',0,'It is not a measured object but a way to write the laws once.']] }),

  F({ id:'1-02', t:'E', l:[S_J],
    q:'What does the current density $J = qnv$ count?',
    o:[['The charge that crosses a unit area per unit time: carriers of density $n$, each with charge $q$, moving at velocity $v$.',1,'In a time $dt$ the carriers in a slab of thickness $v\\,dt$ cross the section: $qnv\\,dt$ per unit area.'],
       ['The total charge stored in the conductor.',0,'That is a charge, not a flow. $J$ is a flow per unit area.'],
       ['The energy carried per second.',0,'That would be a power density. $J$ is in A/m².'],
       ['The number of collisions per second.',0,'Collisions set the velocity $v$, but $J$ counts charges crossing a section.']] }),

  F({ id:'1-03', t:'E', l:[S_DR],
    q:'In the Drude model, why does a constant field give a constant velocity instead of a velocity that grows for ever?',
    o:[['Because collisions act as a friction force: the velocity grows until the friction balances the force of the field.',1,'This gives the drift velocity $v_d = \\mu E$, with the mobility $\\mu = |q|\\tau_c/m$.'],
       ['Because the field weakens as the carriers move.',0,'The field is constant here. The limit comes from the collisions.'],
       ['Because carriers have no mass.',0,'They have a mass; it appears in the mobility $\\mu = |q|\\tau_c/m$.'],
       ['Because the velocity of light limits them.',0,'Drift velocities are tiny, about $10^{-4}$ m/s in copper.']] }),

  F({ id:'1-04', t:'A', l:[S_DR],
    q:'In copper the collision time is $\\tau_c \\approx 2.5\\times10^{-14}$ s. What does that imply for Ohm’s law?',
    o:[['The steady drift is reached in a few tens of femtoseconds, so Ohm’s law holds at every instant for any signal slower than about $10^{12}$ Hz.',1,'The inertia of the carriers matters only on time scales near $\\tau_c$.'],
       ['Ohm’s law fails above 50 Hz.',0,'It holds up to about $10^{12}$ Hz; 50 Hz is extremely slow compared with $\\tau_c$.'],
       ['Copper never reaches a steady state.',0,'It reaches it almost at once, in a few $\\tau_c$.'],
       ['The resistance of copper depends on the frequency of the mains.',0,'At mains frequency the carriers follow the field instantly.']] }),

  F({ id:'1-05', t:'E', l:[S_DR],
    q:'Electrons in copper have a mobility of about 44 cm²/(V·s); electrons in silicon about 1350 cm²/(V·s). Why does copper still conduct far better?',
    o:[['Because copper has far more carriers: $\\sigma = qn\\mu$, and $n$ is millions of times larger in copper.',1,'Mobility measures how easily a carrier moves; conductivity also counts how many carriers there are.'],
       ['Because copper electrons move faster between collisions.',0,'A higher mobility would mean that; here silicon’s electrons are the more mobile ones.'],
       ['Because silicon has no free electrons at all.',0,'Silicon has some, few in a pure crystal and more when doped, but far fewer than copper.'],
       ['Because mobility does not affect conductivity.',0,'It does, through $\\sigma = qn\\mu$; it is simply outweighed by $n$.']] }),

  F({ id:'1-06', t:'E', l:[S_V],
    q:'In copper carrying a strong current, the drift velocity is about $10^{-4}$ m/s while the thermal velocity is about $10^{5}$ m/s. What is the right picture?',
    o:[['A very fast random motion, with a tiny bias in the direction of the field.',1,'The ratio is about $10^{-9}$. This random motion is also the origin of diffusion.'],
       ['Carriers move in straight lines at the drift velocity.',0,'Between collisions they fly in all directions at the thermal velocity.'],
       ['The thermal velocity is the speed of the current.',0,'The thermal motion is random and carries no net current by itself.'],
       ['The drift velocity is faster, since the field pushes the carriers.',0,'It is a billion times slower.']] }),

  F({ id:'1-07', t:'E', l:[S_DI],
    q:'No force acts on the carriers, yet they flow from where they are many to where they are few. Why?',
    o:[['Each carrier moves at random, but more of them start from the crowded side, so a net flow appears: diffusion.',1,'The flux is $\\Phi = -D\\,dc/dx$: no force, only statistics.'],
       ['The crowded carriers repel each other with a strong electric force.',0,'Diffusion needs no force at all; it is a counting effect of random motion.'],
       ['A hidden field pushes them down the gradient.',0,'There is no field in pure diffusion.'],
       ['They are attracted by the empty region.',0,'Nothing attracts them; there are simply more departures from the crowded side.']] }),

  F({ id:'1-08', t:'A', l:[S_DI],
    q:'The diffusion flux is written $\\Phi = -D\\,dc/dx$. What does the minus sign say?',
    o:[['The carriers flow from high to low concentration, down the gradient.',1,'If $c$ decreases with $x$, $dc/dx < 0$ and the flux is positive, towards $+x$.'],
       ['Diffusion only concerns negative carriers.',0,'The sign concerns the direction of the flow, not the charge.'],
       ['The flux is always negative.',0,'Its sign depends on the sign of the gradient.'],
       ['Diffusion slows the carriers down.',0,'The sign gives a direction, not a braking effect.']] }),

  F({ id:'1-09', t:'E', l:[S_E],
    q:'Why are the mobility $\\mu$ and the diffusion coefficient $D$ linked by the Einstein relation $D/\\mu = kT/q$?',
    o:[['Because drift and diffusion are two faces of the same random walk: both come from the thermal motion and the collisions.',1,'The 1D model gives $D = kT\\tau_c/m$ and Drude gives $\\mu = |q|\\tau_c/m$: the ratio is $kT/|q|$.'],
       ['Because they are measured with the same instrument.',0,'The link is physical, not experimental.'],
       ['Because both are constants of nature.',0,'Both depend on the material and on temperature; only their ratio is universal at a given $T$.'],
       ['Because $D$ is defined as $\\mu$ multiplied by the voltage.',0,'$D/\\mu$ equals $kT/q$, a thermal voltage, not any applied voltage.']] }),

  F({ id:'1-10', t:'A', l:[S_E],
    q:'Which statement about the ratio $D/\\mu$ is true?',
    o:[['At a given temperature it is the same for every carrier and every material: $kT/q \\approx 25.9$ mV at 300 K.',1,'This is what makes the Einstein relation so useful: measure one coefficient, get the other.'],
       ['It is larger in metals than in semiconductors.',0,'The ratio is universal; $D$ and $\\mu$ themselves differ from one material to another.'],
       ['It does not depend on temperature.',0,'It is proportional to $T$.'],
       ['It is zero at equilibrium.',0,'At equilibrium the drift and diffusion currents cancel each other, which is the other way to derive the relation; the ratio is not zero.']] }),

  F({ id:'1-11', t:'E', l:[S_C],
    q:'What does the continuity equation $\\partial c/\\partial t = -\\partial \\Phi/\\partial x$ express?',
    o:[['Bookkeeping: the number of carriers in a slice changes by what enters minus what leaves it.',1,'Here the number of carriers is fixed. Chapter 4 adds generation and recombination to this equation.'],
       ['That the current is the same everywhere.',0,'That is only the steady state with no sources. In general the current varies and the concentration follows.'],
       ['That carriers move at the thermal velocity.',0,'The equation says nothing about velocities; it counts carriers.'],
       ['That the field is zero.',0,'It holds whatever the field.']] }),

  F({ id:'1-12', t:'A', l:[S_C],
    q:'In Chapter 1 the continuity equation has no generation or recombination term. Why?',
    o:[['Because the chapter treats a conductor whose number of carriers is fixed; generation and recombination come in Chapter 2, and their term in Chapter 4.',1,'The idea and the derivation are set here; the source term is added once the carriers of a semiconductor are known.'],
       ['Because generation and recombination are negligible in every material.',0,'They are essential in semiconductors, Chapter 4 shows.'],
       ['Because they cancel at all times.',0,'They balance only at equilibrium.'],
       ['Because they only concern light.',0,'Heat also generates pairs, Chapter 2 shows.']] }),

  F({ id:'1-13', t:'E', l:[S_SW],
    q:'A battery drives a current in a wire, then a switch opens. Does the electric field inside the wire vanish at once?',
    o:[['No. The excess charge sustains the field (Gauss’s law), and the carriers keep their momentum for a while.',1,'Drude with inertia, continuity and Gauss then give a damped-oscillator equation for the charge.'],
       ['Yes, the field disappears the instant the battery is disconnected.',0,'This is the naive answer the chapter questions: the field is set by the charges, which cannot vanish instantly.'],
       ['Yes, because the current stops instantly.',0,'The current cannot stop instantly either: the carriers have inertia.'],
       ['No, because the battery keeps acting through the open switch.',0,'The battery is out of the circuit; the charges already in the wire sustain the field.']] }),

  F({ id:'1-14', t:'E', l:[S_SW],
    q:'The switch-off equation is that of a damped oscillator, like a series RLC circuit. What plays each role?',
    o:[['The permittivity plays the capacitance, the inertia of the carriers the inductance, the collisions the resistance.',1,'$\\ddot\\rho + \\dot\\rho/\\tau_c + \\omega_p^2\\rho = 0$, the same form as $L\\ddot Q + R\\dot Q + Q/C = 0$.'],
       ['The wire plays the inductance, the battery the capacitance, the switch the resistance.',0,'The equation describes the material itself, not the external circuit.'],
       ['The collisions play the capacitance.',0,'Collisions dissipate: they are the resistance.'],
       ['There is no analogy: the equation is first order.',0,'Keeping the inertia makes it second order.']] }),

  F({ id:'1-15', t:'A', l:[S_SW],
    q:'Which single number decides whether the charge relaxes or oscillates after the switch-off?',
    o:[['$\\omega_p\\tau_c$, with a critical value of 1/2.',1,'Much smaller than 1/2: relaxation with the dielectric time $\\tau_d = \\varepsilon/\\sigma$. Much larger: plasma oscillation, damped in a few $\\tau_c$.'],
       ['The length of the wire.',0,'Each point of a uniform conductor evolves on its own; the length does not enter.'],
       ['The voltage of the battery.',0,'It sets the amplitude, not the regime.'],
       ['The ratio $D/\\mu$.',0,'That is the Einstein ratio, unrelated to this regime.']] }),

  F({ id:'1-16', t:'A', l:[S_SW],
    q:'When a switch opens, an oscilloscope often shows ringing around 100 MHz. Where does it come from?',
    o:[['From the circuit: its self-inductance with the capacitance of the contacts. In copper the carriers’ own transient is over within about 100 fs.',1,'The self-inductance of a real loop, left out of the model of § 1.9, sets this ringing; the carriers’ own oscillation is far too fast to be seen.'],
       ['From the plasma oscillation of the copper electrons.',0,'That oscillation is at about $10^{16}$ rad/s and dies within about 100 fs: it cannot be seen at 100 MHz.'],
       ['From the collisions of the electrons.',0,'Collisions damp; they do not ring.'],
       ['From the battery’s chemistry.',0,'The battery is disconnected.']] }),

  F({ id:'1-17', t:'E', l:[S_SW],
    q:'What is the lasting result of the switch-off case study?',
    o:[['The bulk of a conductor stays neutral: a neutral point stays neutral, and charge can sit only on surfaces or where the material changes.',1,'This quasi-neutrality is used again in Chapter 4.'],
       ['Copper wires ring for milliseconds after a switch opens.',0,'The carriers’ transient in copper is over in about 100 fs.'],
       ['Charge accumulates in the middle of the wire.',0,'A neutral point stays neutral; charge appears only on surfaces.'],
       ['The current reverses after the switch opens.',0,'In copper the motion is damped within femtoseconds; no lasting reversal remains.']] }),

  F({ id:'1-18', t:'A', l:[S_SW],
    q:'What is the dielectric relaxation time $\\tau_d = \\varepsilon/\\sigma$?',
    o:[['The RC time constant of the material itself: the conductor discharging its own internal charge through its own resistance.',1,'For a slab of length $L$ and section $S$: $R = L/\\sigma S$ and $C = \\varepsilon S/L$, so $RC = \\varepsilon/\\sigma$.'],
       ['The time between two collisions.',0,'That is $\\tau_c$.'],
       ['The period of the plasma oscillation.',0,'That is $2\\pi/\\omega_p$.'],
       ['The time for a carrier to cross the wire.',0,'That transit time is far longer and plays no role here.']] }),

  /* ---------- random values ---------- */
  { id:'1-g1', t:'E', l:[S_J, S_V],
    gen:function(R){
      var I = R.pick([1,2,3,5,10]), n = 8.5e28, v = I*1e6/(q*n);
      return { q:'A copper wire of cross-section 1 mm² carries '+I+' A. Copper has $n = 8.5\\times10^{28}$ free electrons per m³. What is the drift velocity of the electrons?',
        o:[[R.f(v,'m/s'),1,'$v = J/(qn)$ with $J = I/S = '+I+'\\times10^{6}$ A/m². Less than a millimetre per second.'],
           [R.f(v*1e6,'m/s'),0,'This keeps the section in mm² instead of converting it to m² ($1\\ \\text{mm}^2 = 10^{-6}$ m²).'],
           ['120\u202fkm/s',0,'This is the thermal velocity of the electrons, about $1.2\\times10^{5}$ m/s: their random motion, not their drift.'],
           [R.f(I/(q*n),'m/s'),0,'This uses the current $I$ in place of the current density $J = I/S$.']] }; } },

  { id:'1-g2', t:'E', l:[S_E],
    gen:function(R){
      var mu = R.pick([1350,480,1000,400,1200,250]), T = R.pick([300,350,400,450]), VT = k*T/q, D = mu*VT;
      return { q:'A carrier has a mobility $\\mu = '+mu+'$ cm²/(V·s) at $T = '+T+'$ K. What is its diffusion coefficient?',
        o:[[num(D)+' cm²/s',1,'Einstein: $D = \\mu\\,kT/q$, with $kT/q = '+num(VT*1000)+'$ mV at '+T+' K.'],
           [num(mu/VT)+' cm²/s',0,'This divides by $kT/q$ instead of multiplying: $D/\\mu = kT/q$.'],
           [num(D*1e-4)+' cm²/s',0,'This converts to m²/s but keeps the cm²/s label.'],
           [num(mu*k*(T-273)/q)+' cm²/s',0,'This puts the temperature in °C in $kT/q$; it must be in kelvin.']] }; } },

  { id:'1-g3', t:'A', l:[S_DR],
    gen:function(R){
      var tc = R.pick([0.5,1,2,3,4])*1e-13, mu = q*tc/m0*1e4;
      return { q:'Electrons of mass $m = 9.11\\times10^{-31}$ kg have a mean collision time $\\tau_c = '+(tc*1e13)+'\\times10^{-13}$ s. What is their Drude mobility?',
        o:[[num(mu)+' cm²/(V·s)',1,'$\\mu = q\\tau_c/m$ gives m²/(V·s); multiply by $10^{4}$ for cm²/(V·s).'],
           [num(mu*1e-4)+' cm²/(V·s)',0,'This is the value in m²/(V·s), labelled cm²/(V·s).'],
           [num(m0/(q*tc))+' cm²/(V·s)',0,'This inverts the formula: $\\mu = q\\tau_c/m$, not $m/(q\\tau_c)$.'],
           [num(q*q*tc/m0*1e4)+' cm²/(V·s)',0,'This uses $q^2$ as in the conductivity; the mobility has a single $q$.']] }; } },

  { id:'1-g4', t:'A', l:[S_SW],
    gen:function(R){
      var nd = R.pick([1e14,1e15,1e16,1e17]), mu = 1350, sig = q*nd*1e6*mu*1e-4, eps = 11.7*e0, td = eps/sig;
      return { q:'An n-type silicon sample has $10^{'+Math.round(Math.log10(nd))+'}$ free electrons per cm³ with $\\mu = 1350$ cm²/(V·s), and permittivity $\\varepsilon = 11.7\\,\\varepsilon_0$. What is its dielectric relaxation time $\\tau_d = \\varepsilon/\\sigma$?',
        o:[[R.f(td,'s'),1,'$\\sigma = qn\\mu = '+num(sig)+'$ S/m in SI units, then $\\tau_d = \\varepsilon/\\sigma$.'],
           [R.f(e0/sig,'s'),0,'This forgets the relative permittivity 11.7.'],
           [R.f(td*100,'s'),0,'This keeps $\\sigma$ in S/cm instead of S/m.'],
           [R.f(td*1e6,'s'),0,'This leaves $n$ in cm⁻³: $10^{6}$ cm⁻³ make 1 m⁻³, so $\\sigma$ comes out a million times too small.']] }; } }
  ];

  SDP.bank(1, {
    title:'Transport phenomena',
    idea:'A current is counted: $J = qnv$. Collisions act as a friction, so a field gives a drift velocity $\\mu E$, and Ohm’s law follows. A gradient of concentration gives diffusion, from the same random motion, so $D/\\mu = kT/q$. The continuity equation keeps the books. Switching off a battery gives a damped oscillator whose lasting lesson is that the bulk of a conductor stays neutral.',
    minutes:20, draw:10, items:items });
})();
