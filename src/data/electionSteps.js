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
        detail: 'Visit the Voters\' Service Portal (voters.eci.gov.in) to verify your name on the Electoral Roll. You can search by your details, EPIC number, or your assembly constituency. Ensure your name, age, and address are perfectly accurate.',
        actionUrl: 'https://voters.eci.gov.in/',
        forContext: ['first-time', 'moved', 'registered'],
      },
      {
        id: 'reg-form6',
        title: 'New Voter Registration (Form 6)',
        detail: 'For Indian citizens aged 18 or above (qualifying dates: Jan 1st, Apr 1st, July 1st, Oct 1st). Upload a passport-size photo, address proof (Aadhaar/Electricity bill), and age proof (Birth certificate/Class 10th marksheet).',
        forContext: ['first-time'],
      },
      {
        id: 'reg-form8',
        title: 'Correction & Shifting (Form 8)',
        detail: 'Use Form 8 if you have shifted house (even within the same constituency) or need to replace your damaged Voter ID. You can also use this to mark yourself as a Person with Disability (PwD).',
        forContext: ['moved'],
      },
      {
        id: 'reg-verification',
        title: 'BLO Field Verification',
        detail: 'The Booth Level Officer (BLO) performs a physical verification by visiting your address. Keep your original documents ready for inspection. You can track your application status using the reference ID on the Voter Helpline App.',
        forContext: ['first-time', 'moved'],
      },
      {
        id: 'reg-epic',
        title: 'Digital e-EPIC & Physical Card',
        detail: 'Download your e-EPIC immediately after approval. The physical card is delivered via Speed Post. Note: e-EPIC is as valid as the physical card for identification at the polling station.',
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
        title: 'Election Level & Constituency',
        detail: 'Identify if it is a General Election (MP) or Legislative Assembly (MLA). Locate your Part and Serial Number in the Electoral Roll — this is crucial for a smooth voting experience.',
        forContext: ['first-time', 'learning'],
      },
      {
        id: 'know-candidates',
        title: 'Candidate Affidavits (KYC)',
        detail: 'Check the "Know Your Candidate" (KYC) app to read affidavits. Look for educational qualifications, financial assets, criminal antecedents, and their past performance to make an informed choice.',
        forContext: ['first-time', 'registered', 'moved', 'learning'],
      },
      {
        id: 'know-mcc',
        title: 'Model Code of Conduct Rules',
        detail: 'Parties cannot use government resources for campaigning. Use of religious or communal appeals is prohibited. Campaigning must stop 48 hours before the end of the poll (Silence Period).',
        forContext: ['learning'],
      },
      {
        id: 'know-cvigil',
        title: 'Be an Active Observer (cVIGIL)',
        detail: 'Report any bribery, freebies, or fake news via cVIGIL. Your identity remains confidential. The ECI ensures flying squads arrive and take action within 100 minutes.',
        forContext: ['first-time', 'registered', 'learning'],
      },
    ],
  },
  {
    id: 'ethics',
    title: 'Electoral Ethics',
    icon: '⚖️',
    description: 'Guidelines for responsible and ethical participation in democracy.',
    typicalTimeline: 'During the campaign period.',
    steps: [
      {
        id: 'eth-no-bribe',
        title: 'Reject Inducements',
        detail: 'Say no to cash, gifts, or liquor offered by candidates. Accepting bribes for voting is a punishable offense under the Indian Penal Code.',
        forContext: ['learning', 'first-time', 'registered'],
      },
      {
        id: 'eth-fake-news',
        title: 'Combat Misinformation',
        detail: 'Do not spread unverified news about candidates or the voting process. Use the "Myth vs Reality" section on the ECI website to verify facts.',
        forContext: ['learning', 'first-time', 'registered'],
      },
      {
        id: 'eth-informed',
        title: 'Informed Choice',
        detail: 'Base your decision on policies and track records rather than caste, creed, or community. Participate in local debates or manifestos readings.',
        forContext: ['learning', 'first-time', 'registered'],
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
        title: 'Voter Information Slip (VIS)',
        detail: 'The BLO distributes VIS which contains your photo, part number, and serial number. While helpful, you still need an ID proof. If you don\'t receive it, download it from the ECI portal.',
        forContext: ['first-time', 'registered', 'moved'],
      },
      {
        id: 'prep-id',
        title: 'EPIC and Alternate ID Proofs',
        detail: 'Carry your EPIC. Alternative IDs allowed: Aadhaar Card, MGNREGA Job Card, Passbooks with photo (issued by Bank/Post Office), Health Insurance Smart Card (Ministry of Labour), Driving License, PAN Card, Passport, Pension document with photo, etc.',
        forContext: ['first-time', 'registered', 'moved'],
      },
      {
        id: 'prep-booth',
        title: 'Booth Location & Queue Status',
        detail: 'Locate your booth. Many constituencies now offer a "Queue Status" feature on the Voter Helpline App so you can avoid long waiting times on Poll Day.',
        forContext: ['first-time', 'moved'],
      },
      {
        id: 'prep-pwd',
        title: 'Assistance Facilities',
        detail: 'Wheelchairs and ramps are mandatory at all stations. If you are 85+ or 40%+ PwD, you can apply for Form 12D within 5 days of election notification to vote from home.',
        forContext: ['first-time', 'registered'],
      },
    ],
  },
  {
    id: 'voting',
    title: 'Voting Day Process',
    icon: '🗳️',
    description: 'The standard procedure inside the polling booth.',
    typicalTimeline: 'Poll Day (7:00 AM to 6:00 PM)',
    steps: [
      {
        id: 'vote-queue',
        title: 'Entry & Verification',
        detail: 'Only voters with valid IDs are allowed entry. Cell phones and cameras are strictly prohibited inside the voting compartment.',
        forContext: ['first-time'],
      },
      {
        id: 'vote-ink',
        title: 'Indelible Ink Marking',
        detail: 'The 2nd Polling Officer applies indelible ink on your left forefinger. Ensure the ink is dry before touching any surface. This mark is the proud sign of a participant in democracy.',
        forContext: ['first-time'],
      },
      {
        id: 'vote-evm',
        title: 'Cast Your Vote (EVM)',
        detail: 'Press the blue button on the Ballot Unit next to your candidate\'s symbol. A red light will glow, followed by a long beep, indicating your vote has been recorded.',
        forContext: ['first-time', 'registered', 'learning'],
      },
      {
        id: 'vote-vvpat',
        title: 'Verify via VVPAT',
        detail: 'The VVPAT glass screen will show a slip for 7 seconds with the serial number, name, and symbol of the candidate you voted for. Check this carefully for verification.',
        forContext: ['first-time', 'registered', 'learning'],
      },
      {
        id: 'vote-nota',
        title: 'None of the Above (NOTA)',
        detail: 'If you don\'t support any candidate, press NOTA (the last button). Note: NOTA votes are counted but do not influence the winner (even if NOTA has the highest votes).',
        forContext: ['first-time', 'registered', 'learning'],
      },
    ],
  },
  {
    id: 'results',
    title: 'Results & Formation',
    icon: '📊',
    description: 'Counting of votes and declaration of results.',
    typicalTimeline: 'Counting Day',
    steps: [
      {
        id: 'res-counting',
        title: 'Counting Safeguards',
        detail: 'Counting is done by government employees (Counting Supervisors) in front of Election Observers. VVPAT slips from 5 randomly selected polling stations per assembly are matched with EVM counts.',
        forContext: ['first-time', 'learning'],
      },
      {
        id: 'res-results',
        title: 'Final Declaration',
        detail: 'The Returning Officer signs Form 21C and issues an Election Certificate to the winner. Results are finalized once all counting rounds are complete.',
        forContext: ['first-time', 'registered', 'learning'],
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
