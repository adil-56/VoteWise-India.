/**
 * FAQ Knowledge Base - India
 * Pre-validated Q&A for fast-path response routing.
 * Source: Election Commission of India (ECI).
 */

export const FAQ_DATA = [
  {
    id: 'faq-eligible',
    question: 'Who is eligible to vote in India?',
    keywords: ['eligible', 'can i vote', 'who can vote', 'qualifications', 'age', 'nri'],
    answer: 'You are eligible to vote if you are a citizen of India, 18 years of age or older on the qualifying date (January 1st, April 1st, July 1st, or October 1st), and are an ordinary resident of the polling area. NRIs holding an Indian passport can also vote.',
    category: 'eligibility',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-register',
    question: 'How do I register to vote or get my Voter ID?',
    keywords: ['register', 'registration', 'voter id', 'epic', 'form 6', 'apply'],
    answer: 'You can register online via the Voters\' Service Portal (voters.eci.gov.in) or the Voter Helpline App by filling Form 6. You will need proof of age (e.g., birth certificate, 10th marksheet) and proof of address (e.g., Aadhaar, passport, utility bill).',
    category: 'registration',
    source: 'voters.eci.gov.in',
  },
  {
    id: 'faq-deadline',
    question: 'When is the last date to register to vote?',
    keywords: ['deadline', 'last date', 'when to register', 'cutoff'],
    answer: 'Voter registration is a continuous process. However, to vote in an upcoming election, your application must be processed before the last date of filing nominations for that specific election.',
    category: 'registration',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-id',
    question: 'What ID documents do I need to carry to the polling booth?',
    keywords: ['id', 'identification', 'documents', 'what to bring', 'aadhaar', 'pan'],
    answer: 'You must carry your Voter ID (EPIC). If you do not have your EPIC, ECI allows 12 alternative photo IDs, including Aadhaar Card, PAN Card, Driving License, Indian Passport, MNREGA Job Card, or Bank/Post Office Passbook with photo.',
    category: 'preparation',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-polling-place',
    question: 'How can I find my polling booth?',
    keywords: ['polling booth', 'polling place', 'where to vote', 'location', 'part number'],
    answer: 'You can find your polling booth (Part Number and Name) by searching for your name on the electoral roll at voters.eci.gov.in, using the Voter Helpline App, or by calling the Voter Helpline at 1950.',
    category: 'preparation',
    source: 'voters.eci.gov.in',
  },
  {
    id: 'faq-postal',
    question: 'Who can use the postal ballot or home voting facility?',
    keywords: ['postal ballot', 'home voting', 'absentee', 'service voter', 'pwd', 'senior citizen'],
    answer: 'Postal ballots are available to Service Voters (armed forces, government employees posted outside). Home voting (via Form 12D) is available as an option for Senior Citizens (85+ years), Persons with Disabilities (PwD), and COVID-19 suspect/affected persons.',
    category: 'voting',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-evm',
    question: 'What is an EVM and how do I use it?',
    keywords: ['evm', 'machine', 'electronic voting', 'how to vote', 'button'],
    answer: 'EVM stands for Electronic Voting Machine. Inside the voting compartment, press the blue button on the Ballot Unit next to the name and symbol of the candidate you wish to vote for. A red light will glow against that name, accompanied by a long beep sound.',
    category: 'voting',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-vvpat',
    question: 'What is VVPAT? How do I verify my vote?',
    keywords: ['vvpat', 'slip', 'verify', 'paper trail', 'check vote'],
    answer: 'VVPAT (Voter Verifiable Paper Audit Trail) is a machine attached to the EVM. After you press the button on the EVM, the VVPAT will print and display a slip showing the serial number, name, and symbol of your chosen candidate for 7 seconds before it falls into a sealed drop box.',
    category: 'voting',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-nota',
    question: 'What is NOTA?',
    keywords: ['nota', 'none of the above', 'reject', 'don\'t like candidates'],
    answer: 'NOTA stands for "None of the Above". It is an option provided at the end of the candidate list on the EVM. If you do not wish to vote for any of the contesting candidates, you can press the NOTA button.',
    category: 'voting',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-mcc',
    question: 'What is the Model Code of Conduct (MCC)?',
    keywords: ['mcc', 'code of conduct', 'rules', 'violation', 'cvigil', 'guidelines'],
    answer: 'The MCC is a set of guidelines issued by the ECI to regulate political parties and candidates prior to elections, to ensure free and fair elections. It comes into effect as soon as the election schedule is announced. You can report MCC violations using the cVIGIL app.',
    category: 'timeline',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-moved',
    question: 'I changed my address. How do I update my Voter ID?',
    keywords: ['moved', 'shift', 'change address', 'update', 'transfer', 'form 8'],
    answer: 'If you have shifted your residence, you need to fill Form 8 for shifting of residence. You can do this online on the Voters\' Service Portal (voters.eci.gov.in) or the Voter Helpline App. Your EPIC number remains the same, but your polling booth and address will be updated.',
    category: 'registration',
    source: 'voters.eci.gov.in',
  },
  {
    id: 'faq-helpline',
    question: 'What is the Voter Helpline Number?',
    keywords: ['helpline', 'phone', 'contact', 'call', '1950', 'complaint'],
    answer: 'The toll-free Voter Helpline Number is 1950. You can call this number for any queries related to elections, voter registration, finding your polling booth, or to lodge a complaint.',
    category: 'general',
    source: 'Election Commission of India',
  },
  {
    id: 'faq-voter-list',
    question: 'How can I check if my name is on the voter list (electoral roll)?',
    keywords: ['voter list', 'name', 'electoral roll', 'check name', 'search name', 'am i registered'],
    answer: 'You can check if your name is on the voter list by visiting the official ECI Electoral Search portal at voters.eci.gov.in. You can search using your EPIC number or by entering your personal details (Name, State, Constituency). You can also use the Voter Helpline App or call 1950.',
    category: 'registration',
    source: 'voters.eci.gov.in',
  }
];

/** Match FAQs to a user query by keyword hits. */
export function findMatchingFAQs(query, maxResults = 3) {
  const q = query.toLowerCase().trim();
  const scored = FAQ_DATA.map((faq) => {
    const hits = faq.keywords.filter((kw) => q.includes(kw.toLowerCase())).length;
    return { ...faq, score: hits };
  });
  return scored
    .filter((f) => f.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults);
}

/** Get all FAQs in a category. */
export function getFAQsByCategory(category) {
  return FAQ_DATA.filter((faq) => faq.category === category);
}
