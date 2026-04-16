export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  slo: string;
}

export interface ShortQuestion {
  id: string;
  question: string;
  slo: string;
}

export interface LongQuestion {
  id: string;
  question: string;
  slo: string;
}

export const mcqs: MCQ[] = [
  {
    id: "mcq1",
    question: "Which process involves a gas changing directly into a solid?",
    options: ["Sublimation", "Deposition", "Condensation", "Freezing"],
    correctAnswer: 1,
    slo: "Kinetic particle theory"
  },
  {
    id: "mcq2",
    question: "According to Boyle's Law, if the volume of a gas is halved at constant temperature, the pressure will:",
    options: ["Be halved", "Remain the same", "Double", "Quadruple"],
    correctAnswer: 2,
    slo: "Gas laws"
  },
  {
    id: "mcq3",
    question: "Which gas will diffuse the fastest at the same temperature?",
    options: ["CO2 (Mr=44)", "O2 (Mr=32)", "CH4 (Mr=16)", "NH3 (Mr=17)"],
    correctAnswer: 2,
    slo: "Diffusion"
  },
  {
    id: "mcq4",
    question: "What is the volume of 2 moles of an ideal gas at RTP?",
    options: ["24 dm3", "48 dm3", "22.4 dm3", "44.8 dm3"],
    correctAnswer: 1,
    slo: "Molar gas volume"
  },
  {
    id: "mcq5",
    question: "During the electrolysis of molten sodium chloride, what is produced at the cathode?",
    options: ["Chlorine gas", "Hydrogen gas", "Sodium metal", "Oxygen gas"],
    correctAnswer: 2,
    slo: "Electrolysis"
  },
  {
    id: "mcq6",
    question: "Increasing the surface area of a solid reactant increases the rate of reaction because:",
    options: ["Activation energy decreases", "Collision frequency increases", "Average kinetic energy increases", "Catalytic effect increases"],
    correctAnswer: 1,
    slo: "Chemical kinetics"
  },
  {
    id: "mcq7",
    question: "Which of the following salts is insoluble in water?",
    options: ["Sodium chloride", "Barium sulfate", "Potassium nitrate", "Ammonium carbonate"],
    correctAnswer: 1,
    slo: "Salts"
  },
  {
    id: "mcq8",
    question: "The main gas responsible for acid rain is:",
    options: ["Carbon dioxide", "Nitrogen", "Sulfur dioxide", "Methane"],
    correctAnswer: 2,
    slo: "Environmental chemistry"
  },
  {
    id: "mcq9",
    question: "Which functional group is present in alcohols?",
    options: ["-COOH", "-OH", "-CHO", "-COO-"],
    correctAnswer: 1,
    slo: "Organic Chemistry"
  },
  {
    id: "mcq10",
    question: "Terylene is an example of a:",
    options: ["Addition polymer", "Polyamide", "Polyester", "Polyalkene"],
    correctAnswer: 2,
    slo: "Macromolecules"
  },
  {
    id: "mcq11",
    question: "The catalyst used in the Haber process is:",
    options: ["Vanadium(V) oxide", "Finely divided iron", "Platinum", "Nickel"],
    correctAnswer: 1,
    slo: "Environmental chemistry"
  },
  {
    id: "mcq12",
    question: "Which hydrocarbon belongs to the alkene homologous series?",
    options: ["C2H2", "C2H4", "C2H6", "CH4"],
    correctAnswer: 1,
    slo: "Organic Chemistry"
  },
  {
    id: "mcq13",
    question: "In a voltaic cell, the anode is the electrode where:",
    options: ["Reduction occurs", "Oxidation occurs", "Electrons enter the cell", "Cations are discharged"],
    correctAnswer: 1,
    slo: "Electrolysis"
  },
  {
    id: "mcq14",
    question: "The empirical formula of benzene (C6H6) is:",
    options: ["CH", "C2H2", "C3H3", "C6H6"],
    correctAnswer: 0,
    slo: "Stoichiometry"
  },
  {
    id: "mcq15",
    question: "Which law states that V is directly proportional to T at constant pressure?",
    options: ["Boyle's Law", "Charles's Law", "Avogadro's Law", "Graham's Law"],
    correctAnswer: 1,
    slo: "Gas laws"
  },
  {
    id: "mcq16",
    question: "The process of breaking down long-chain hydrocarbons into smaller ones is called:",
    options: ["Polymerization", "Cracking", "Fractional distillation", "Fermentation"],
    correctAnswer: 1,
    slo: "Organic Chemistry"
  },
  {
    id: "mcq17",
    question: "Which of these is a condensation polymer?",
    options: ["Poly(ethene)", "Poly(propene)", "Nylon", "Poly(vinyl chloride)"],
    correctAnswer: 2,
    slo: "Macromolecules"
  },
  {
    id: "mcq18",
    question: "What is the concentration in mol/dm3 of a solution containing 4g of NaOH in 100cm3? (Mr of NaOH = 40)",
    options: ["0.1", "1.0", "0.4", "4.0"],
    correctAnswer: 1,
    slo: "Stoichiometry"
  },
  {
    id: "mcq19",
    question: "Which electrode reaction occurs at the anode during the electrolysis of aqueous copper(II) sulfate using inert electrodes?",
    options: ["Cu2+ + 2e- -> Cu", "4OH- -> 2H2O + O2 + 4e-", "2H+ + 2e- -> H2", "SO4 2- -> SO2 + O2 + 2e-"],
    correctAnswer: 1,
    slo: "Electrolysis"
  },
  {
    id: "mcq20",
    question: "A catalyst increases the rate of reaction by:",
    options: ["Increasing temperature", "Increasing pressure", "Providing an alternative pathway with lower activation energy", "Increasing the number of reactant molecules"],
    correctAnswer: 2,
    slo: "Chemical kinetics"
  }
];

export const shortQuestions: ShortQuestion[] = [
  { id: "sq1", question: "Explain the kinetic particle theory in terms of the arrangement and movement of particles in solids, liquids, and gases.", slo: "Kinetic particle theory" },
  { id: "sq2", question: "State Boyle's Law and derive its mathematical expression.", slo: "Gas laws" },
  { id: "sq3", question: "Describe how temperature affects the rate of diffusion of gases.", slo: "Diffusion" },
  { id: "sq4", question: "Define molar gas volume and calculate the volume occupied by 0.5 moles of CO2 at RTP.", slo: "Molar gas volume" },
  { id: "sq5", question: "Differentiate between electrolytic and voltaic cells.", slo: "Electrolysis" },
  { id: "sq6", question: "How does concentration affect the rate of reaction? Explain using collision theory.", slo: "Chemical kinetics" },
  { id: "sq7", question: "Describe the general properties of salts and their lattice structures.", slo: "Salts" },
  { id: "sq8", question: "Explain the formation of acid rain and its harmful effects on the environment.", slo: "Environmental chemistry" },
  { id: "sq9", question: "What are homologous series? List three characteristics of alkanes.", slo: "Organic Chemistry" },
  { id: "sq10", question: "Explain addition polymerization with the example of poly(ethene).", slo: "Macromolecules" },
  { id: "sq11", question: "Describe the process of electroplating and its significance.", slo: "Electrolysis" },
  { id: "sq12", question: "Define limiting reactant and explain its importance in stoichiometric calculations.", slo: "Stoichiometry" },
  { id: "sq13", question: "State Charles's Law and explain it using the kinetic molecular theory.", slo: "Gas laws" },
  { id: "sq14", question: "How can you distinguish between saturated and unsaturated hydrocarbons using bromine water?", slo: "Organic Chemistry" },
  { id: "sq15", question: "Describe the preparation of an insoluble salt by precipitation.", slo: "Salts" },
  { id: "sq16", question: "Explain the role of a catalyst in the Contact process.", slo: "Environmental chemistry" },
  { id: "sq17", question: "What is fractional distillation? How is it used in the petroleum industry?", slo: "Organic Chemistry" },
  { id: "sq18", question: "Describe the structure and uses of terylene.", slo: "Macromolecules" },
  { id: "sq19", question: "Explain why the rate of reaction increases with an increase in temperature.", slo: "Chemical kinetics" },
  { id: "sq20", question: "Calculate the percentage yield if 10g of a product is obtained from a reaction where the theoretical yield was 12.5g.", slo: "Stoichiometry" }
];

export const longQuestions: LongQuestion[] = [
  { id: "lq1", question: "Discuss the electrolysis of aqueous sodium chloride using a diaphragm cell. Include anode and cathode reactions.", slo: "Electrolysis" },
  { id: "lq2", question: "Explain the Haber process for the industrial manufacture of ammonia. Discuss the optimum conditions and the role of the catalyst.", slo: "Environmental chemistry" },
  { id: "lq3", question: "Describe the Contact process for the manufacture of sulfuric acid. Include all chemical equations and conditions.", slo: "Environmental chemistry" },
  { id: "lq4", question: "Explain the concept of dynamic equilibrium and the factors affecting the position of equilibrium (Le Chatelier's Principle).", slo: "Chemical kinetics" },
  { id: "lq5", question: "Discuss the properties, preparation, and uses of alcohols and carboxylic acids. Include the formation of esters.", slo: "Organic Chemistry" },
  { id: "lq6", question: "Explain the difference between addition and condensation polymerization with suitable examples and structures.", slo: "Macromolecules" },
  { id: "lq7", question: "Describe the extraction of iron from its ore in the Blast Furnace. Include all chemical reactions involved.", slo: "Electrolysis/Metals" },
  { id: "lq8", question: "Discuss the environmental impact of plastic waste and the importance of recycling polymers.", slo: "Macromolecules/Environmental" },
  { id: "lq9", question: "Explain the stoichiometry of a chemical reaction. How do you calculate empirical and molecular formulas from percentage composition?", slo: "Stoichiometry" },
  { id: "lq10", question: "Describe the properties of gases and the derivation of the Ideal Gas Equation (PV=nRT).", slo: "Gas laws" }
];
