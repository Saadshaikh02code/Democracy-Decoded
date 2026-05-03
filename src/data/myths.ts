import type { MythFact } from '../types';

export const mythsFacts: MythFact[] = [
  {
    id: '1',
    myth: 'NOTA votes are counted separately and can win an election.',
    fact: 'NOTA (None Of The Above) votes are counted but cannot win. Even if NOTA gets the most votes, the candidate with the second-highest votes wins the seat.',
    category: 'Voting Process',
    source: 'Election Commission of India, Supreme Court Order (2013)',
  },
  {
    id: '2',
    myth: 'You need a Voter ID card to vote.',
    fact: 'While a Voter ID (EPIC) is preferred, you can vote with any of 12 approved photo identity documents including Aadhaar, passport, driving license, or PAN card.',
    category: 'Documents',
    source: 'Election Commission of India Guidelines',
  },
  {
    id: '3',
    myth: 'EVMs can be hacked or tampered with.',
    fact: 'EVMs are standalone machines not connected to any network. They undergo rigorous testing, mock polls, and VVPAT verification. No proven case of EVM tampering exists in India.',
    category: 'Technology',
    source: 'Election Commission of India, Supreme Court Judgments',
  },
  {
    id: '4',
    myth: 'If you have a criminal case, you cannot contest elections.',
    fact: 'Having a criminal case does not automatically disqualify you. Only a conviction with 2+ years imprisonment disqualifies a candidate. However, candidates must disclose all pending cases.',
    category: 'Eligibility',
    source: 'Representation of People Act, 1951 (Section 8)',
  },
  {
    id: '5',
    myth: 'Your vote is not secret when using EVMs.',
    fact: 'EVMs are designed to ensure absolute ballot secrecy. The machine does not record which button was pressed in what order. VVPAT slips fall into sealed boxes and are only opened during counting or verification.',
    category: 'Voting Process',
    source: 'Election Commission of India Technical Specifications',
  },
  {
    id: '6',
    myth: 'NRIs cannot vote in Indian elections.',
    fact: 'NRIs who are Indian citizens and registered as overseas voters can vote, but they must be physically present at their polling station on election day. There is no proxy or postal voting for NRIs yet.',
    category: 'Eligibility',
    source: 'Representation of People (Amendment) Act, 2010',
  },
  {
    id: '7',
    myth: 'You can vote at any polling station in your city.',
    fact: 'You can only vote at the specific polling station assigned to you based on your registered address. Your polling station is listed on your voter slip and can be checked online.',
    category: 'Logistics',
    source: 'Election Commission of India',
  },
  {
    id: '8',
    myth: 'One person can vote multiple times by going to different booths.',
    fact: 'Each voter\'s left forefinger is marked with indelible ink after voting. The ink cannot be removed for several days, preventing multiple voting. Biometric verification is also being piloted.',
    category: 'Voting Process',
    source: 'Election Commission of India, Conduct of Elections Rules',
  },
];
