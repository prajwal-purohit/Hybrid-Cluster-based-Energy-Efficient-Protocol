export const repo =
  'https://github.com/prajwal-purohit/Hybrid-Cluster-Based-Energy-Efficient-Protocol'
export const papers = [
  [
    '1965',
    'Fuzzy sets',
    'L. A. Zadeh',
    'A sensor can belong partly to two categories, such as low and high energy. These degrees of membership form the basis of the scheduler.',
  ],
  [
    '2000',
    'LEACH',
    'W. R. Heinzelman, A. Chandrakasan & H. Balakrishnan',
    'Rotating the cluster head shares the cost of forwarding packets. The project uses a simplified implementation as its baseline.',
  ],
  [
    '2001',
    'TEEN',
    'A. Manjeshwar & D. P. Agrawal',
    'Thresholds can prevent redundant reports. HC-EEP also limits transmissions, using a fuzzy decision about when a sensor should sleep.',
  ],
  [
    '2002',
    'PEGASIS',
    'S. Lindsey & C. S. Raghavendra',
    'Chain-based forwarding lets sensors communicate with nearby peers. This motivated the team to explore relays between cluster heads.',
  ],
  [
    '2004',
    'HEED',
    'O. Younis & S. Fahmy',
    'Residual energy can guide cluster formation. HC-EEP ranks sensors by their remaining battery charge before assigning the forwarding role.',
  ],
  [
    '2010',
    'Data clustering, 50 years beyond K-means',
    'A. K. Jain',
    'This review provides context for the spatial clustering approach proposed in the project report.',
  ],
]
export const steps = [
  [
    'Form clusters',
    'The report proposes K-means to group sensors by location. The comparison script first selects the highest-energy 10% as cluster heads. Each sensor then joins its nearest head.',
    'comparision.m',
  ],
  [
    'Schedule transmissions',
    'A Mamdani fuzzy system evaluates battery level and distance to the base station. A score above 0.5 lets the sensor transmit. Otherwise it sleeps for the round and spends 10 µJ. The separate scheduling demo uses fuzzy scores to rank head candidates.',
    'aischduling.m',
  ],
  [
    'Aggregate and relay',
    'Each head collects packets from nearby nodes. In the multi-hop experiment it can pass data to a closer head that is nearer the sink. The comparison script sends data directly from each head to the sink.',
    'multihub.m',
  ],
  [
    'Compare network lifetime',
    'After each round, track the number of sensors with energy left. The first failure, halfway point and final failure describe different stages of network lifetime. The simulation stops at the selected round limit.',
    'comparision.m',
  ],
]
export const team = [
  'Biswajit Majhi',
  'Jagadish Prasad Sahu',
  'Pragyan Kumbhakar',
  'Prajwal Purohit',
  'Subhankar Samal',
  'Suryakanta Barik',
]
