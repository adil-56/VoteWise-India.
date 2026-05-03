/**
 * Election Process Steps Data - India
 * Organized into ECI-aligned phases.
 */

export const ELECTION_PHASES = [
  {
    id: 'registration',
    title: 'Voter Registration',
    icon: '📋',
    description: 'Ensure your name is on the electoral roll to exercise your democratic right.',
    typicalTimeline: 'Ongoing — Updates allowed until the last date of filing nominations.',
    steps: [
      {
        id: 'reg-check',
        title: 'Check Your Name on Voter List',
        detail: 'Visit the Voters\' Service Portal (voters.eci.gov.in) to verify your name on the Electoral Roll. You can search by your details or your EPIC number.',
        actionUrl: 'https://voters.eci.gov.in/',
        forContext: ['first-time', 'moved', 'registered'],
      },
      {
        id: 'reg-form6',
        title: 'Fill Form 6 for New Registration',
        detail: 'If you are an Indian citizen, 18 years or older on January 1st of the qualifying year, you must fill Form 6 to register. You need an address proof and an age proof.',
        forContext: ['first-time'],
      },
      {
        id: 'reg-form8',
        title: 'Fill Form 8 for Shifting/Correction',
        detail: 'If you have moved to a new constituency or need corrections in your Voter ID (EPIC), fill Form 8 online via the Voters\' Service Portal or Voter Helpline App.',
        forContext: ['moved'],
      },
      {
        id: 'reg-verification',
        title: 'BLO Verification',
        detail: 'After applying, a Booth Level Officer (BLO) may visit your residence to verify your address. Once verified, your application will be approved.',
        forContext: ['first-time', 'moved'],
      },
      {
        id: 'reg-epic',
        title: 'Get Your EPIC (Voter ID)',
        detail: 'Once approved, your physical Electors Photo Identity Card (EPIC) will be mailed to you via Speed Post. You can also download the digital e-EPIC from the portal.',
        forContext: ['first-time', 'moved', 'registered'],
      },
    ],
  },
  {
    id: 'know-election',
    title: 'Know Your Election',
    icon: '🔍',
    description: 'Understand the type of election and the candidates contesting in your area.',
    typicalTimeline: 'Following the Model Code of Conduct (MCC) announcement.',
    steps: [
      {
        id: 'know-type',
        title: 'Understand Election Types',
        detail: 'India has Lok Sabha (General Elections for MPs), Vidhan Sabha (State Assembly for MLAs), and Local Body elections (Panchayat/Municipal).',
        forContext: ['first-time', 'learning'],
      },
      {
        id: 'know-candidates',
        title: 'Know Your Candidate (KYC)',
        detail: 'Use the official KYC App from ECI or the Affidavits portal (affidavit.eci.gov.in) to see the criminal antecedents, assets, and liabilities of the contesting candidates.',
        forContext: ['first-time', 'registered', 'moved', 'learning'],
      },
      {
        id: 'know-mcc',
        title: 'Model Code of Conduct (MCC)',
        detail: 'The MCC comes into force immediately upon the announcement of the election schedule. It regulates the conduct of political parties and candidates to ensure free and fair elections.',
        forContext: ['learning'],
      },
      {
        id: 'know-cvigil',
        title: 'Report Violations using cVIGIL',
        detail: 'If you witness any MCC violations (like distribution of money/liquor or hate speech), report it using the ECI\'s cVIGIL app. Action is taken within 100 minutes.',
        forContext: ['first-time', 'registered', 'learning'],
      },
    ],
  },
  {
    id: 'preparation',
    title: 'Prepare to Vote',
    icon: '✅',
    description: 'Get ready for Poll Day with your booth details and ID.',
    typicalTimeline: '1–2 weeks before Poll Day',
    steps: [
      {
        id: 'prep-slip',
        title: 'Get Your Voter Information Slip',
        detail: 'BLO distributes Voter Information Slips containing your polling station details and serial number. This slip is NOT valid as an identity proof for voting.',
        forContext: ['first-time', 'registered', 'moved'],
      },
      {
        id: 'prep-id',
        title: 'Valid ID Documents',
        detail: 'You MUST carry your EPIC. If you don\'t have EPIC, ECI allows 12 other alternative photo identity documents (like Aadhaar, PAN Card, Driving License, Passport, etc.).',
        forContext: ['first-time', 'registered', 'moved'],
      },
      {
        id: 'prep-booth',
        title: 'Find Your Polling Booth',
        detail: 'Use the Voter Helpline App or the ECI portal to find the exact location of your polling booth using your EPIC number.',
        forContext: ['first-time', 'moved'],
      },
      {
        id: 'prep-pwd',
        title: 'Facilities for PwD and Senior Citizens',
        detail: 'Polling stations have ramps, wheelchairs, and volunteers. PwD voters and those above 85 years can also opt for the Home Voting facility (Form 12D).',
        forContext: ['first-time', 'registered'],
      },
    ],
  },
  {
    id: 'voting',
    title: 'Voting Day',
    icon: '🗳️',
    description: 'The process inside the polling booth using EVM and VVPAT.',
    typicalTimeline: 'Poll Day (typically 7:00 AM to 6:00 PM)',
    steps: [
      {
        id: 'vote-queue',
        title: 'Join the Queue',
        detail: 'Go to your designated polling booth. There are separate queues for men and women. Senior citizens and PwD voters get priority.',
        forContext: ['first-time'],
      },
      {
        id: 'vote-verify',
        title: 'Identity Verification',
        detail: 'The First Polling Officer will check your name on the electoral roll and verify your ID (EPIC or alternate document).',
        forContext: ['first-time'],
      },
      {
        id: 'vote-ink',
        title: 'Indelible Ink and Register',
        detail: 'The Second Polling Officer will mark your left forefinger with indelible ink, take your signature/thumb impression in the register, and give you a voter\'s slip.',
        forContext: ['first-time'],
      },
      {
        id: 'vote-evm',
        title: 'Cast Your Vote on EVM',
        detail: 'Proceed to the voting compartment. Press the blue button on the Ballot Unit (BU) against the name/symbol of your chosen candidate. A red light will glow.',
        forContext: ['first-time', 'registered', 'learning'],
      },
      {
        id: 'vote-vvpat',
        title: 'Verify on VVPAT',
        detail: 'Look at the Voter Verifiable Paper Audit Trail (VVPAT) machine. A printed slip showing the serial number, name, and symbol of your chosen candidate will be visible for 7 seconds before dropping into the sealed box.',
        forContext: ['first-time', 'registered', 'learning'],
      },
      {
        id: 'vote-nota',
        title: 'None of the Above (NOTA)',
        detail: 'If you do not wish to vote for any of the contesting candidates, you can press the NOTA button provided at the end of the candidate list on the EVM.',
        forContext: ['first-time', 'registered', 'learning'],
      },
    ],
  },
  {
    id: 'results',
    title: 'After the Election',
    icon: '📊',
    description: 'Counting of votes and declaration of results.',
    typicalTimeline: 'Counting Day',
    steps: [
      {
        id: 'res-counting',
        title: 'Counting Day',
        detail: 'Votes from all EVMs are counted in the presence of candidates/their agents at designated counting centers under heavy security and CCTV surveillance.',
        forContext: ['first-time', 'learning'],
      },
      {
        id: 'res-results',
        title: 'Declaration of Results',
        detail: 'The Returning Officer declares the result. Real-time trends and results are available on the ECI Results portal and the Voter Helpline App.',
        forContext: ['first-time', 'registered', 'learning'],
      },
      {
        id: 'res-oath',
        title: 'Government Formation',
        detail: 'The party or coalition with a majority (more than 50% of seats) stakes claim to form the government.',
        forContext: ['learning'],
      },
    ],
  },
];

/**
 * Get steps filtered by user context.
 * @param {string} contextType - 'first-time' | 'registered' | 'moved' | 'learning'
 * @returns {Array} Phases with steps filtered by context
 */
export function getStepsForContext(contextType) {
  if (contextType === 'learning') {
    return ELECTION_PHASES;
  }

  return ELECTION_PHASES.map((phase) => ({
    ...phase,
    steps: phase.steps.filter(
      (step) => step.forContext.includes(contextType)
    ),
  }));
}

/**
 * Get a specific phase by ID.
 * @param {string} phaseId
 * @returns {object|undefined}
 */
export function getPhaseById(phaseId) {
  return ELECTION_PHASES.find((p) => p.id === phaseId);
}

/**
 * Get a flat list of all steps across all phases.
 * @returns {Array}
 */
export function getAllSteps() {
  return ELECTION_PHASES.flatMap((phase) =>
    phase.steps.map((step) => ({ ...step, phaseId: phase.id, phaseTitle: phase.title }))
  );
}
