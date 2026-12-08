import { escooterFacts } from './escooter-facts'
import { helmetEvidence } from './helmet-evidence'
import type { ToolkitSection } from './types'

/**
 * Evidence and More: expert guidance, youth helmet evidence, health equity
 * research, e-scooter facts and sustainability. Resource links are Healthy Community
 * Lifespaces', in the order they gave. The table sources were checked and, where
 * needed, replaced with specific pages.
 */
export const evidenceAndMore: ToolkitSection = {
  id: 'evidence-and-more',
  title: 'Evidence and More',
  // The label printed on the student's cover.
  button: { label: 'Evidence, Articles & More' },
  googleDoc:
    'https://docs.google.com/document/d/1Tj7PuoZFdoLmJbTHsdw8tpf5L0etxwDhhvvlJxivQfg/edit?usp=sharing',
  summary:
    'Expert guidance on children, e-bikes and e-scooters, plus helmet evidence, health equity and sustainability.',
  subsections: [
    {
      title: 'National experts on e-scooters, e-bikes and children',
      blocks: [
        {
          type: 'resources',
          resources: [
            {
              title: 'Are Electric Bikes (E-Bikes) Safe for Kids?',
              href: 'https://www.healthychildren.org/English/tips-tools/ask-the-pediatrician/Pages/are-electric-bikes-e-bikes-safe-for-children.aspx',
              description:
                'Risks, age guidelines, safety training, helmet recommendations and riding rules from pediatricians.',
              kind: 'external',
            },
            {
              title: 'Electric Scooter Safety (Nemours KidsHealth)',
              href: 'https://kidshealth.org/en/parents/escooter-safe.html',
              description:
                'What parents need to know, and how to decide whether an e-scooter is a good idea for their child.',
              kind: 'external',
            },
            {
              title: 'Why Children Should Not Ride E-Scooters',
              href: 'https://www.healthychildren.org/English/safety-prevention/on-the-go/Pages/E-Scooters.aspx',
              description:
                'The American Academy of Pediatrics recommends that children under 16 not operate or ride on motorized scooters or e-scooters.',
              kind: 'external',
            },
            {
              title:
                'The Medical Minute: E-bike and e-scooter injuries are on the rise in kids (Penn State Health)',
              href: 'https://pennstatehealthnews.org/2025/10/the-medical-minute-e-bike-and-e-scooter-injuries-are-on-the-rise-in-kids-what-every-parent-should-know/',
              description: 'A pediatric trauma expert on what every parent should know.',
              kind: 'external',
            },
            {
              title: 'Consumer Reports advocacy on e-scooters',
              href: 'https://advocacy.consumerreports.org/our-work/?the_keywords=e-scooters',
              description:
                'Press releases and letters on e-scooter, e-bike and lithium-ion battery safety.',
              kind: 'external',
            },
            // The next two are new in HCL's Doc (4 Dec 2026), in its order, with
            // its link text as written.
            {
              title:
                'Crash Related Protective and Risky Behaviors Among Micromobilty Riders: A National Representative Survey',
              href: 'https://pubmed.ncbi.nlm.nih.gov/41042400/',
              kind: 'external',
            },
            {
              title:
                'Neurosurgery Position Statement on Safety of Electric Bicycles and Scooters - AANS',
              href: 'https://www.aans.org/advocacy/articles/neurosurgery-position-statement-on-safety-of-electric-bicycles-and-scooters/',
              kind: 'external',
            },
            {
              title: 'Countermeasures That Work: Bicycle Safety (NHTSA)',
              href: 'https://www.nhtsa.gov/book/countermeasures-that-work/bicycle-safety',
              description:
                'Federal data and research on bicycle safety strategies. Its page “Promote Bicycle Helmet Use with Education” reports that helmet promotion increases helmet use among children, that programs offering free helmets in schools and communities were more effective, and that promotions must teach proper fitting.',
              kind: 'external',
            },
          ],
        },
      ],
    },
    {
      // New in HCL's Doc (4 Dec 2026), placed where the Doc has it.
      title: 'Youth Perspective on E-Bike Safety',
      blocks: [
        {
          type: 'resources',
          resources: [
            {
              title: 'The Hidden Dangers of E-bikes',
              href: '/hidden-dangers-of-e-bikes/',
              kind: 'internal',
            },
          ],
        },
      ],
    },
    {
      title: 'Youth helmet use and micromobility safety',
      blocks: [{ type: 'table', table: helmetEvidence }],
    },
    {
      title: 'Health equity',
      // HCL asked for this section to stand out (5 Dec 2026).
      callout: true,
      blocks: [
        {
          type: 'resources',
          resources: [
            {
              title:
                'Study Finds Rising Rates of Electric Scooter Injuries, with Racial and Ethnic Disparities Among Those Harmed',
              href: 'https://www.hopkinsmedicine.org/news/newsroom/news-releases/2026/04/study-finds-rising-rates-of-electric-scooter-injuries-with-racial-and-ethnic-disparities-among-those-harmed',
              description: 'Johns Hopkins Medicine news release, April 2026.',
              kind: 'external',
            },
          ],
        },
      ],
    },
    {
      title: 'E-scooter facts',
      blocks: [{ type: 'table', table: escooterFacts }],
    },
    {
      title: 'Sustainability',
      blocks: [
        {
          type: 'paragraph',
          text: 'This table is a summary. Its last column names types of sources, not specific studies.',
        },
        {
          type: 'table',
          table: {
            id: 'emissions-and-batteries',
            caption: 'E-scooter emissions and batteries',
            columns: ['Claim', 'Framing', 'What the full picture shows', 'References'],
            rows: [
              {
                header: '“E-scooters reduce emissions”',
                cells: [
                  'Compared only to car trips',
                  'True only when replacing car trips; walking, regular bikes, and transit often have lower or near-zero operational emissions',
                  'Life-cycle analyses of micromobility vs cars; transit emissions studies',
                ],
              },
              {
                header: '“Green / eco-friendly”',
                cells: [
                  'Marketing uses “sustainable,” “green mobility” language',
                  'Battery production (mining, manufacturing), shipping, and disposal all create emissions; short device lifespans reduce benefits',
                  'Academic LCA studies; industry reports on scooter lifespans',
                ],
              },
              {
                header: 'Battery risks',
                cells: [
                  'Rarely mentioned in consumer marketing',
                  'Lithium-ion batteries have documented fire risks in homes, apartments, and warehouses',
                  'Fire department incident reports; CPSC battery-fire advisories',
                ],
              },
              {
                header: 'Comparison baseline',
                cells: [
                  'Often implicitly “better than cars”',
                  'If baseline is walking, biking, or transit, e-scooters do not reduce emissions',
                  'Same LCA and modal-shift research',
                ],
              },
            ],
            notes: [],
          },
        },
        {
          type: 'resources',
          resources: [
            {
              title: 'View the original sustainability chart',
              href: '/wp-content/uploads/2026/05/image-1.png',
              description: 'Opens as an image. The table above has the same text.',
              kind: 'internal',
            },
          ],
        },
      ],
    },
  ],
}
