import type { EvidenceTableData } from './evidence-table'

/**
 * E-scooter facts, from the "Real Time Facts on E-Scooters" table on the old
 * landing page.
 *
 * Every row matches its cited source, and some are reworded to do so. Rows
 * without a supporting source are left out until HCL supplies one.
 */
export const escooterFacts: EvidenceTableData = {
  id: 'escooter-facts',
  caption: 'E-scooter evidence',
  columns: ['Claim', 'Evidence', 'Sources'],
  rows: [
    {
      header: 'Small wheels handle cracks and bumps poorly',
      cells: [
        'Small wheels fall deeper into cracks and potholes and hit curbs and edges at a steeper angle',
        [
          { text: 'Go Grava (scooter parts retailer)', cites: ['go-grava'] },
          { text: 'Levy Electric (scooter company)', cites: ['levy'] },
        ],
      ],
    },
    {
      header: 'U.S. battery safety standards for e-scooters are voluntary',
      cells: [
        'Voluntary standards exist. In June 2026 the CPSC proposed a mandatory standard for lithium-ion batteries in micromobility products',
        [{ text: 'CPSC', cites: ['cpsc'] }],
      ],
    },
    {
      header: 'Some Pennsylvania universities ban e-scooters',
      cells: [
        'Villanova bans their use and storage on campus; Penn State prohibits them on University property',
        [
          { text: 'Villanova policy', cites: ['villanova'] },
          { text: 'Penn State', cites: ['penn-state'] },
        ],
      ],
    },
    {
      header: 'Federal guidance recommends a broad approach to Safe Routes to School',
      cells: [
        'FHWA recommends engineering, education, enforcement, encouragement and evaluation',
        [{ text: 'FHWA', cites: ['fhwa'] }],
      ],
    },
  ],
  notes: [
    {
      key: 'go-grava',
      citation: 'Go Grava. (2026). Why E-Scooter Tires and Tubes Fail Faster Than Bike Tires.',
      href: 'https://gograva.com/blogs/guides/why-e-scooter-tires-fail-faster',
    },
    {
      key: 'levy',
      citation:
        'Levy Electric. (2024). Troubleshooting Electric Scooter Wheel Problems: A Step-by-Step Guide.',
      href: 'https://www.levyelectric.com/resources/troubleshooting-electric-scooter-wheel-problems-a-step-by-step-guide',
    },
    {
      key: 'cpsc',
      citation:
        'CPSC. (2026). Safety Standard for Lithium-Ion Batteries Used in Micromobility Products (proposed rule). Federal Register, June 24, 2026.',
      href: 'https://www.federalregister.gov/documents/2026/06/24/2026-12749/safety-standard-for-lithium-ion-batteries-used-in-micromobility-products-and-electrical-systems-of',
    },
    {
      key: 'villanova',
      citation:
        'Villanova University Public Safety Department. Policy 507: Powered Personal Transportation Devices. Effective August 1, 2023.',
      href: 'https://www.villanova.edu/content/dam/villanova/conferenceservices/documents/Powered%20Personal%20Transportation%20Devices%20as%20of%20June%202024.pdf',
    },
    {
      key: 'penn-state',
      citation:
        'Penn State. (2026). Transportation Safety Remains a Shared Responsibility Across Penn State Campuses.',
      href: 'https://www.psu.edu/news/university-police-and-public-safety/story/transportation-safety-remains-shared-responsibility',
    },
    {
      key: 'fhwa',
      citation: 'FHWA. Safe Routes to School Program Guidance.',
      href: 'https://www.fhwa.dot.gov/environment/safe_routes_to_school/guidance/',
    },
  ],
}
