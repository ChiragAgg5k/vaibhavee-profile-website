export type Paper = {
  title: string
  source: string
  summary?: string
  href?: string
}

export const PAPERS: Array<Paper> = [
  {
    title: 'NETRA: cybercrime reporting and analysis',
    source: 'Singh, Aggarwal and Nigam. Peer reviewed, IEEE, March 2026',
    summary:
      'An ML and deep learning ensemble that classifies cybercrime complaints into fraud, phishing, identity theft and ransomware, evaluated on real complaint data with a focus on where the model is still wrong.',
    href: 'https://ieeexplore.ieee.org/abstract/document/11413391',
  },
  {
    title: 'Identifying spam accounts on Instagram',
    source: 'Conference paper, IEEE IC3SE 2024',
  },
  {
    title: 'Predicting DDoS attacks in the cloud',
    source:
      'Co-authored book chapter, “Threat Intelligence and Prediction for DDoS Attacks in Cloud Computing”, CRC Press, March 2025',
    summary:
      'How modern threat-intelligence feeds can be folded into DDoS prediction pipelines for cloud workloads.',
  },
]
