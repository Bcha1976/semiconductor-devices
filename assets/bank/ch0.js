/* Semiconductor Devices Physics — question bank, Chapter 0: Why semiconductor devices?
 * Concept questions only (no calculation). Format: see assets/quiz-engine.js. */
(function(){
  var F = SDP.fix;
  function L(h, s){ return { h:'ch0.html#'+h, s:s }; }

  var items = [

  /* ---------- 0.1–0.4 The course and its level ---------- */
  F({ id:'0-01', t:'E', l:[L('physics-as-a-tool-devices-as-the-goal','§ 0.1 Physics as a tool, devices as the goal')],
    q:'The course is called <i>Semiconductor Devices Physics</i>. What is its goal?',
    o:[['To understand what happens inside the devices; physics is the tool used for that.',1,'This is the first idea of the course: the devices are the goal, physics is the toolbox.'],
       ['To teach solid-state physics, with devices as examples.',0,'Tempting, because the course uses solid-state results. But it takes from physics only what a device needs, and stops there.'],
       ['To give the formula and the working principle of every device.',0,'The course says the opposite: it is not a manual, one entry per device.'],
       ['To teach how chips are manufactured.',0,'Fabrication is told as context. Its physics belongs to technology courses.']] }),

  F({ id:'0-02', t:'E', l:[L('many-devices-one-material','§ 0.2 Many devices, one material')],
    q:'Rectifiers, transistors, LEDs, solar cells and memories have very different functions. Why can one course cover them?',
    o:[['They are all made of semiconductors, and the same mechanisms of the material drive them.',1,'Many devices, one material: that is why the semiconductor is the real subject of the course.'],
       ['They are all used in the same circuits.',0,'Their circuits differ widely. What they share is the material and its mechanisms.'],
       ['They all amplify a signal.',0,'Only some do. A rectifier or a memory cell does not amplify.'],
       ['They were all invented at Bell Labs.',0,'Their histories are spread over a century and many laboratories.']] }),

  F({ id:'0-03', t:'E', l:[L('beneath-the-cartoon-the-engineers-level','§ 0.3 Beneath the cartoon')],
    q:'A clear animated video explains how a transistor works. According to the course, what can such a “cartoon” <b>not</b> tell?',
    o:[['How much current flows, how fast, when the picture stops being true, and what to change to improve the device.',1,'A cartoon tells what happens. An engineer who designs, sizes or diagnoses needs the mechanisms and their equations.'],
       ['What the device is used for.',0,'A good video tells that very well. The course even recommends such pictures as a first contact.'],
       ['The general mechanism of the device.',0,'The cartoon gives exactly this, qualitatively. What it lacks is quantity and limits.'],
       ['Nothing: a good video is enough for an engineer.',0,'This is the belief the course argues against: a first layer is not the full picture.']] }),

  F({ id:'0-04', t:'E', l:[L('a-framework-not-a-catalogue','§ 0.4 A framework, not a catalogue')],
    q:'In 21 hours the course cannot cover every device. What does it give instead?',
    o:[['A framework: a way of asking the questions and the tools to answer them, built on two prototype devices.',1,'Once acquired, the framework applies to devices the course never mentions.'],
       ['A short summary of each device.',0,'That would be a catalogue, which is precisely what the course refuses to be.'],
       ['The most recent devices only, because older ones are obsolete.',0,'The course keeps the devices whose ideas last: technology changes fast, the mechanisms much less.'],
       ['A list of formulas to memorise.',0,'The formulas are not to be memorised; what matters is how they are derived.']] }),

  F({ id:'0-05', t:'E', l:[L('a-framework-not-a-catalogue','§ 0.4 A framework, not a catalogue')],
    q:'Which two devices serve as prototypes in this course?',
    o:[['The PN junction and the bipolar transistor.',1,'The PN junction holds all the ideas of the framework, and the bipolar transistor is two junctions sharing a base.'],
       ['The MOS transistor and the LED.',0,'The MOS transistor is deliberately not treated; the LED appears as an application of the junction.'],
       ['The vacuum diode and the triode.',0,'They belong to the history told in Chapter 0, not to the course itself.'],
       ['The solar cell and the flash memory.',0,'Both are applications or context; neither is a prototype of the course.']] }),

  F({ id:'0-06', t:'A', l:[L('a-framework-not-a-catalogue','§ 0.4 A framework, not a catalogue')],
    q:'The MOS transistor runs almost all digital circuits, yet the course does not treat it. Why?',
    o:[['It is a choice: with carriers, currents, junctions and the continuity equation mastered, the MOS becomes accessible later.',1,'The course says it plainly: this is a choice, not a gap.'],
       ['Because the MOS transistor is obsolete.',0,'Quite the reverse: it is the daily tool of microelectronics.'],
       ['Because its physics is unknown.',0,'Its physics is well known; it simply lies outside the 21 hours.'],
       ['Because it is not made of a semiconductor.',0,'It is made of silicon, with an oxide on top.']] }),

  /* ---------- 0.5 Cornerstones ---------- */
  F({ id:'0-07', t:'E', l:[L('the-three-cornerstones-of-the-course','§ 0.5 The three cornerstones')],
    q:'Which three questions, the cornerstones of the course, are asked of every device?',
    o:[['Which currents flow, how many carriers there are, and which equation links them in time and space.',1,'Currents, carrier concentrations and the continuity equation: every chapter builds one of them or uses them.'],
       ['Which material, which size, which price.',0,'These are technological and market questions, told as context in Chapter 0.'],
       ['Which voltage, which power, which efficiency.',0,'These are circuit-level questions. The course goes beneath them, to the carriers.'],
       ['Who invented it, when, and where.',0,'History is the context of Chapter 0, not the framework.']] }),

  F({ id:'0-08', t:'A', l:[L('the-three-cornerstones-of-the-course','§ 0.5 The three cornerstones')],
    q:'Which chapters deliver the three cornerstones?',
    o:[['Currents in Chapter 1; carrier concentrations in Chapters 2 and 3; the continuity equation in Chapter 1, developed into the ambipolar equation in Chapter 4.',1,'Once the three are in place, Chapters 5 to 8 apply them to the junction and the transistor.'],
       ['All three in Chapter 0.',0,'Chapter 0 only names them; the next chapters build them.'],
       ['Currents in Chapter 5, concentrations in Chapter 6, the equation in Chapter 8.',0,'Those chapters use the cornerstones; they do not build them.'],
       ['Only in the annexes.',0,'The annexes go beyond the program; the cornerstones are the core of it.']] }),

  /* ---------- 0.6 History ---------- */
  F({ id:'0-09', t:'E', l:[L('from-vacuum-tubes-to-transistors-a-short-history','§ 0.6 A short history')],
    q:'Before the transistor, which device performed the two basic electronic functions, switching and amplifying?',
    o:[['The vacuum tube: the triode, whose grid controls a large current with a small voltage.',1,'De Forest’s triode (1906) switched for the computing machines and amplified for the telephone network.'],
       ['The relay alone.',0,'Relays switch, but they do not amplify a signal continuously.'],
       ['The incandescent lamp.',0,'Edison’s lamp (1879) led to the Edison effect, the starting point; it is not itself a switch or an amplifier.'],
       ['The cat’s whisker crystal.',0,'It rectified radio signals, but it could neither amplify nor be designed, since nobody understood it.']] }),

  F({ id:'0-10', t:'A', l:[L('from-vacuum-tubes-to-transistors-a-short-history','§ 0.6 A short history')],
    q:'The crystal detector (“cat’s whisker”) worked in early radios. Why is it a lesson for an engineer?',
    o:[['It rectified, but nobody understood why, so nobody could design or improve it.',1,'A device that is not understood cannot be designed: this is the motivation of the whole course.'],
       ['It was too expensive to make.',0,'It was cheap; its problem was that it was not understood.'],
       ['It worked only at very low temperature.',0,'It worked at room temperature.'],
       ['It was patented and could not be copied.',0,'Its limit was understanding, not law.']] }),

  F({ id:'0-11', t:'E', l:[L('from-vacuum-tubes-to-transistors-a-short-history','§ 0.6 A short history')],
    q:'At Bell Labs, Shockley’s group tried to build a solid-state version of the vacuum-tube grid. What came out in December 1947?',
    o:[['Studying the failure of that field effect, Bardeen and Brattain found another effect: the point-contact transistor, with power gain.',1,'The first transistor came from understanding a failure. Shockley then worked out the junction transistor (1948–1949, realised in 1951).'],
       ['The first MOS transistor, exactly as planned.',0,'The field effect failed in 1947; the MOS transistor came in 1959–1960, from Atalla and Kahng.'],
       ['The first integrated circuit.',0,'That was Kilby in 1958 and Noyce in 1959.'],
       ['The first LED.',0,'The LED has a separate history; 1947 is the year of the transistor.']] }),

  F({ id:'0-12', t:'A', l:[L('from-vacuum-tubes-to-transistors-a-short-history','§ 0.6 A short history')],
    q:'Which statement about the MOS transistor’s history is correct?',
    o:[['Atalla and Kahng made the first working MOS transistor at Bell Labs in 1959, thanks to the clean silicon–oxide interface.',1,'It realised the field effect that had failed in 1947: a solid-state version of the vacuum-tube grid. CMOS followed in 1963.'],
       ['Shockley invented it in 1947.',0,'In 1947 the field effect failed; Bardeen and Brattain found the point-contact transistor instead.'],
       ['It came before the bipolar transistor.',0,'It came about twelve years after the point-contact transistor.'],
       ['It was invented for solar cells.',0,'It was invented as an amplifying and switching device.']] }),

  /* ---------- 0.7–0.8 Technology ---------- */
  F({ id:'0-13', t:'E', l:[L('modern-devices-technologies-and-markets','§ 0.7 Modern devices')],
    q:'Which are the four building blocks on which semiconductor devices rest?',
    o:[['The metal–semiconductor contact, the PN junction, the heterojunction and the MOS structure.',1,'The course develops one of them in depth, the PN junction; the others are named.'],
       ['The resistor, the capacitor, the inductor and the diode.',0,'These are circuit components, not the physical building blocks of devices.'],
       ['Silicon, germanium, gallium arsenide and carbon.',0,'These are materials. The building blocks are the junctions and structures made from them.'],
       ['The emitter, the base, the collector and the substrate.',0,'These are the regions of a bipolar transistor.']] }),

  F({ id:'0-14', t:'E', l:[L('how-a-chip-is-made','§ 0.8 How a chip is made')],
    q:'In chip manufacturing, what does an EUV machine do?',
    o:[['The lithography: it prints the pattern of the circuit, with 13.5 nm light.',1,'Etching, doping and deposition are separate steps. EUV is the printing step.'],
       ['The etching of the silicon.',0,'A common confusion: etching is a separate step that follows the lithography.'],
       ['The growth of the silicon crystal.',0,'The crystal is grown by the Czochralski method, long before any lithography.'],
       ['The doping of the wafer.',0,'Doping is done by diffusion or ion implantation, not by the EUV machine.']] }),

  F({ id:'0-15', t:'E', l:[L('how-a-chip-is-made','§ 0.8 How a chip is made')],
    q:'A manufacturer announces a “3 nm” technology. What does “3 nm” mean?',
    o:[['The name of a technology generation (a node); no dimension of the transistor is 3 nm.',1,'Since about 2010, node names have followed the historical sequence rather than a physical length.'],
       ['The length of the transistor gate.',0,'That was roughly true decades ago; today the real dimensions are larger than the node name.'],
       ['The thickness of the wafer.',0,'A wafer is a fraction of a millimetre thick.'],
       ['The wavelength of the lithography light.',0,'EUV light is 13.5 nm, not 3 nm.']] }),

  F({ id:'0-16', t:'A', l:[L('how-a-chip-is-made','§ 0.8 How a chip is made')],
    q:'Which order of steps is correct for making chips?',
    o:[['Sand → polysilicon → Czochralski ingot → wafers → front end (oxidation, lithography, etching, doping, deposition) → back end (interconnects) → chips.',1,'This is the flow Chapter 0 describes, as context for the engineer.'],
       ['Wafers → ingot → sand → chips.',0,'This reverses the flow: the ingot is grown first, then sliced into wafers.'],
       ['Lithography → crystal growth → doping → wafers.',0,'Lithography works on a finished wafer; the crystal is grown first.'],
       ['Interconnects first, then the transistors.',0,'The transistors are made first (front end), the interconnects last (back end).']] }),

  F({ id:'0-17', t:'A', l:[L('physics-as-a-tool-devices-as-the-goal','§ 0.1 Physics as a tool')],
    q:'Technology changes very fast. What, according to the course, changes much less?',
    o:[['The underlying physics: the mechanisms and ideas behind the devices.',1,'This is why the course aims at an understanding of devices that does not age.'],
       ['The names of the technology nodes.',0,'They change with every generation.'],
       ['The size of the transistors.',0,'Feature sizes have been divided by more than 100 since 1971.'],
       ['The market leaders.',0,'Markets change quickly; the course leaves them as context.']] })
  ];

  SDP.bank(0, {
    title:'Why semiconductor devices?',
    idea:'The goal is the devices, not physics: physics is the tool. The course cannot cover every device, so it builds a framework on two prototypes, the PN junction and the bipolar transistor, and three cornerstones: currents, carrier concentrations and the continuity equation. A cartoon tells what happens; an engineer needs how much, how fast and when it stops being true.',
    minutes:10, draw:8, items:items });
})();
