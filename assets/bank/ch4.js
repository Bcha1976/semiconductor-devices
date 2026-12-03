/* Semiconductor Devices Physics — question bank, Chapter 4: Carriers out of equilibrium.
 * Format: see assets/quiz-engine.js. Reference sample: Si, ND = 1e16 cm-3, tau = 10 µs, Dp = 12 cm2/s. */
(function(){
  var F = SDP.fix, R = SDP.R;
  function L(h, s){ return { h:'ch4.html#'+h, s:s }; }
  function num(x){ return (Math.abs(x) >= 0.01 && Math.abs(x) < 1e4) ? String(+x.toPrecision(3)) : R.sci(x, 3); }
  var S1 = L('three-situations-equilibrium-steady-state-transient','§ 4.1 Three situations'), S2 = L('the-return-to-equilibrium','§ 4.2 The return to equilibrium'),
      S3 = L('light-in-absorption-and-photoconductivity','§ 4.3 Light in'), S4 = L('mechanisms-beyond-the-generic-model','§ 4.4 Mechanisms'),
      S5 = L('carriers-in-space-electrons-holes-and-the-continuity-equations','§ 4.5 Carriers in space'), S6 = L('case-studies-in-space-the-illuminated-surface','§ 4.6 The illuminated surface');

  var items = [

  F({ id:'4-01', t:'E', l:[S1],
    q:'Which three situations does Chapter 4 distinguish?',
    o:[['Equilibrium (nothing acts), steady state (an excitation acts and nothing changes in time), transient (the densities evolve).',1,'A steady state is not equilibrium: a constant excitation keeps the densities away from their equilibrium values.'],
       ['Solid, liquid and gas.',0,'These are states of matter, not situations of the carriers.'],
       ['Pure, doped and degenerate.',0,'These describe the material, not its departure from equilibrium.'],
       ['Forward, reverse and zero bias.',0,'Those are bias conditions of a junction, Chapters 5 and 6.']] }),

  F({ id:'4-02', t:'E', l:[S1],
    q:'A semiconductor bar is lit by a constant light for a long time; the densities no longer change. Is it at equilibrium?',
    o:[['No: it is a steady state. The light keeps generating pairs, so $np > n_i^2$.',1,'Equilibrium needs no excitation at all; here generation and recombination balance only because the light keeps acting.'],
       ['Yes, since nothing changes in time.',0,'“Nothing changes” defines a steady state; equilibrium also needs the absence of any excitation.'],
       ['Yes, the mass-action law still holds.',0,'Under light $np$ exceeds $n_i^2$.'],
       ['No, it is a transient.',0,'A transient changes with time; here the densities are constant.']] }),

  F({ id:'4-03', t:'E', l:[S2],
    q:'An excess $\\Delta n$ of pairs is created in a uniform n-type sample, then left alone (low injection). How does it disappear?',
    o:[['Exponentially, $\\Delta n(t) = \\Delta n(0)\\,e^{-t/\\tau}$, with $1/\\tau = \\alpha(n_0 + p_0)$.',1,'Generation stays at its equilibrium value, recombination follows the actual densities; dropping the second-order term leaves a linear equation.'],
       ['Linearly, at a constant rate.',0,'The rate is proportional to the excess, so the decay is exponential.'],
       ['Instantly.',0,'It takes a few lifetimes, microseconds in silicon.'],
       ['It never disappears.',0,'The sample returns to its equilibrium, the only possible one.']] }),

  F({ id:'4-04', t:'E', l:[S2],
    q:'In n-type silicon ($n_0 \\gg p_0$), what sets the lifetime $\\tau = 1/[\\alpha(n_0+p_0)]$?',
    o:[['The majority density: $\\tau \\approx 1/(\\alpha n_0)$. It is the lifetime of the minority carriers, which find plenty of partners.',1,'An excess hole meets electrons all the time; that is why we speak of the minority-carrier lifetime.'],
       ['The minority density $p_0$.',0,'$p_0$ is negligible in the sum.'],
       ['The excess $\\Delta n$.',0,'In low injection the excess is too small to matter.'],
       ['Nothing: $\\tau$ is a universal constant.',0,'It depends on the material, its purity and its doping.']] }),

  F({ id:'4-05', t:'E', l:[S3],
    q:'Why does silicon absorb visible light but let infrared beyond about 1.1 µm pass through?',
    o:[['A photon can lift an electron across the gap only if $h\\nu \\geq E_g$: the threshold wavelength is $\\lambda_g \\approx 1240/E_g$ nm, 1.1 µm for silicon.',1,'Absorption has a threshold, unlike the sharp lines of a hydrogen atom.'],
       ['Because infrared light is too intense.',0,'Intensity does not matter; the energy of each photon does.'],
       ['Because silicon reflects infrared.',0,'It transmits it: silicon is transparent beyond 1.1 µm.'],
       ['Because only infrared has enough energy.',0,'Infrared photons have less energy than visible ones.']] }),

  F({ id:'4-06', t:'E', l:[S3],
    q:'What is photoconductivity?',
    o:[['Light above the gap creates pairs, so the carrier densities, and hence the conductivity, rise.',1,'The steady excess under light is set by the generation rate and the lifetime.'],
       ['Light heats the sample, which conducts better.',0,'The effect is the direct creation of pairs, not heating.'],
       ['Light makes the carriers faster.',0,'The mobility is unchanged; the number of carriers changes.'],
       ['Light ionises the dopants.',0,'At room temperature the dopants are already ionised; light breaks bonds.']] }),

  F({ id:'4-07', t:'A', l:[S4],
    q:'Which recombination mechanism dominates in ordinary silicon?',
    o:[['SRH recombination through defect levels: the pair’s energy ends as heat.',1,'Radiative recombination is very weak in an indirect-gap material; Auger takes over only at very high doping.'],
       ['Radiative recombination: silicon glows when carriers recombine.',0,'In an indirect gap a photon cannot carry the momentum difference; emission is very weak.'],
       ['Auger recombination at every doping.',0,'Auger wins only above a few $10^{17}$ cm⁻³ in the course’s example.'],
       ['None: carriers never recombine in silicon.',0,'They do, with lifetimes of microseconds.']] }),

  F({ id:'4-08', t:'E', l:[S4],
    q:'Why are LEDs not made of silicon?',
    o:[['Silicon has an indirect gap: the band extrema are at different $k$, a photon cannot supply the momentum, and emission is very weak.',1,'LEDs use direct-gap materials, where the photon carries $h\\nu \\approx E_g$ and the gap sets the colour.'],
       ['Silicon is too expensive.',0,'It is the cheapest semiconductor; the problem is physical.'],
       ['Silicon’s gap is too large.',0,'It is in fact small (1.12 eV, infrared); the obstacle is that it is indirect.'],
       ['Silicon cannot be doped p-type.',0,'It can be doped both ways easily.']] }),

  F({ id:'4-09', t:'A', l:[S4],
    q:'Several recombination mechanisms act at once. How do they combine?',
    o:[['Their rates add: $1/\\tau = 1/\\tau_{rad} + 1/\\tau_{SRH} + 1/\\tau_{Auger}$, so the fastest one sets the lifetime.',1,'Like resistors in parallel: the smallest lifetime dominates.'],
       ['The lifetimes add.',0,'The rates add, so the inverses of the lifetimes add.'],
       ['Only the slowest counts.',0,'The fastest dominates.'],
       ['They cancel each other.',0,'All of them remove pairs; they cannot cancel.']] }),

  F({ id:'4-10', t:'E', l:[S5],
    q:'When carriers move in space, what does the continuity equation of Chapter 1 gain?',
    o:[['The term $G - R$: carriers are created and destroyed, besides entering and leaving.',1,'For each species: $\\partial n/\\partial t = (1/q)\\,\\partial J_n/\\partial x + G - R$, and similarly for holes.'],
       ['Nothing: it is the same equation.',0,'Chapter 1 kept the number of carriers fixed; here generation and recombination enter.'],
       ['A magnetic term.',0,'Magnetic effects are neglected throughout.'],
       ['A second time derivative.',0,'It stays first order in time.']] }),

  F({ id:'4-11', t:'E', l:[S5],
    q:'Why must the electron and hole equations be merged into one, the ambipolar equation?',
    o:[['The two species are coupled through the field and neutrality; merging them gives a single equation for the excess, which is the central tool for devices.',1,'It is the third cornerstone of the course.'],
       ['Because electrons and holes are the same particle.',0,'They are different carriers; they are coupled, not identical.'],
       ['To remove the effect of temperature.',0,'Temperature stays in $D$ and $\\mu$.'],
       ['Because holes do not diffuse.',0,'They diffuse, with their own coefficient.']] }),

  F({ id:'4-12', t:'A', l:[S5],
    q:'Even when neutrality is assumed, an internal field appears as an excess of pairs diffuses. Where does it come from?',
    o:[['From the mismatch of the two diffusion coefficients: electrons would run ahead of holes; the field holds them together. The ambipolar equation contains it.',1,'In low injection the ambipolar coefficient reduces to that of the minority carriers.'],
       ['From an applied voltage.',0,'No voltage is applied; the field is internal.'],
       ['From the dopant ions.',0,'They are uniform and neutralised by the majority carriers.'],
       ['There is no such field.',0,'It exists, small but essential, to keep the two species together.']] }),

  F({ id:'4-13', t:'E', l:[S6],
    q:'Under a lit surface, the excess carriers diffuse into the bulk. Where does the profile stop growing?',
    o:[['Near the diffusion length $L = \\sqrt{D\\tau}$: beyond it, carriers have recombined.',1,'The front advances as $\\sqrt{Dt}$ and stops after a few lifetimes; the transient settles into the steady state.'],
       ['At the back of the sample, always.',0,'Only if the sample is thinner than $L$.'],
       ['Nowhere: it keeps spreading.',0,'Recombination stops it.'],
       ['At a depth equal to the wavelength of light.',0,'The depth is set by $D$ and $\\tau$, not by the wavelength.']] }),

  F({ id:'4-14', t:'E', l:[S6],
    q:'The same equation gives a time and a length. Which?',
    o:[['The lifetime $\\tau$ in time, and the diffusion length $L = \\sqrt{D\\tau}$ in space.',1,'One equation, two faces: how long a carrier lives, and how far it goes in that time.'],
       ['The period of the light and its wavelength.',0,'These belong to the light, not to the carriers.'],
       ['$\\tau_c$ and the mean free path.',0,'Those are Chapter 1’s collision scales, far shorter.'],
       ['The dielectric relaxation time and the sample length.',0,'Those are not what the ambipolar equation gives.']] }),

  F({ id:'4-15', t:'A', l:[S6],
    q:'Why does the diffusion length grow as $\\sqrt{\\tau}$ and not as $\\tau$?',
    o:[['Diffusion is a random walk: the distance covered grows as $\\sqrt{Dt}$, so in a time $\\tau$ a carrier gets about $\\sqrt{D\\tau}$ away.',1,'There is no fixed velocity in diffusion: the front slows as it spreads.'],
       ['Because carriers slow down as they age.',0,'Each carrier keeps its thermal velocity; the square root comes from the random walk.'],
       ['Because half of the carriers recombine.',0,'The square root comes from the statistics of the walk.'],
       ['It grows as $\\tau$.',0,'It grows as $\\sqrt{\\tau}$.']] }),

  F({ id:'4-16', t:'A', l:[S2],
    q:'What does “low injection” mean?',
    o:[['The excess is small compared with the majority density, $\\Delta n \\ll n_0$, so the second-order term $\\alpha\\Delta n^2$ can be dropped.',1,'Then the equation is linear and the lifetime is a constant.'],
       ['The excess is small compared with the minority density.',0,'It can be much larger than $p_0$; it must stay small compared with $n_0$.'],
       ['The light is weak in absolute terms.',0,'What matters is the excess relative to $n_0$.'],
       ['No carriers are injected.',0,'Then nothing would happen.']] }),

  /* ---------- random values ---------- */
  { id:'4-g1', t:'E', l:[S6],
    gen:function(R){
      var D = R.pick([12,10,35,30]), tus = R.pick([1,10,100]), Lcm = Math.sqrt(D*tus*1e-6), Lum = Lcm*1e4;
      return { q:'Minority carriers have $D = '+D+'$ cm²/s and a lifetime $\\tau = '+tus+'$ µs. What is their diffusion length?',
        o:[[num(Lum)+' µm',1,'$L = \\sqrt{D\\tau} = \\sqrt{'+D+'\\times'+tus+'\\times10^{-6}}$ cm.'],
           [num(D*tus*1e-6*1e4)+' µm',0,'This is $D\\tau$ without the square root.'],
           [num(Math.sqrt(D/(tus*1e-6))*1e4)+' µm',0,'This divides by $\\tau$; the length is $\\sqrt{D\\tau}$.'],
           [num(Math.sqrt(D*tus)*1e4)+' µm',0,'This leaves $\\tau$ in µs inside the root; convert it to seconds first.']] }; } },

  { id:'4-g2', t:'E', l:[S3],
    gen:function(R){
      var m = R.pick([['silicon',1.12],['germanium',0.66],['GaAs',1.42],['GaN',3.4]]), lam = 1240/m[1];
      return { q:'The gap of '+m[0]+' is '+m[1]+' eV. What is the longest wavelength it absorbs by band-to-band transitions?',
        o:[[Math.round(lam)+' nm',1,'$\\lambda_g \\approx 1240/E_g$ nm, with $E_g$ in eV.'],
           [Math.round(1240*m[1])+' nm',0,'This multiplies by $E_g$; the wavelength is inversely proportional to the energy.'],
           [String(+(m[1]/1.24).toPrecision(3))+' nm',0,'This inverts the relation.'],
           [Math.round(lam/2)+' nm',0,'This halves the threshold; the photon must supply the full gap.']] }; } },

  { id:'4-g3', t:'A', l:[S2],
    gen:function(R){
      var tus = R.pick([5,10,20,50]), k = R.pick([2,3,5]);
      var frac = Math.exp(-k);
      return { q:'An excess of pairs decays with a lifetime $\\tau = '+tus+'$ µs (low injection). What fraction remains after '+(k*tus)+' µs?',
        o:[[String(+frac.toPrecision(2)),1,'$\\Delta n(t)/\\Delta n(0) = e^{-t/\\tau} = e^{-'+k+'}$.'],
           [String(+(1-k/ (k+1)).toPrecision(2)),0,'This treats the decay as hyperbolic; it is exponential.'],
           [String(+Math.pow(0.5,k).toPrecision(2)),0,'This uses halvings; $\\tau$ is the time to fall by a factor $e$, not 2.'],
           ['0',0,'An exponential never reaches zero exactly; a fraction always remains.']] }; } }
  ];

  SDP.bank(4, {
    title:'Carriers out of equilibrium',
    idea:'Light or a voltage takes the carriers out of equilibrium, in time and in space. In a uniform sample an excess decays with a lifetime, $1/\\tau = \\alpha(n_0+p_0)$, set by the majority carriers; light above the gap creates pairs. The real mechanisms (radiative, SRH, Auger) add their rates. When carriers move, electrons and holes merge into one ambipolar equation, the third cornerstone; it gives a time, $\\tau$, and a length, $L = \\sqrt{D\\tau}$.',
    minutes:20, draw:10, items:items });
})();
