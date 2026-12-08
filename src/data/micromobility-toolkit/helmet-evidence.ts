import type { EvidenceTableData } from './evidence-table'

/**
 * Youth helmet evidence, from the chart supplied by Healthy Community
 * Lifespaces (`public/wp-content/uploads/2026/05/helmet-chart-1.jpg`).
 *
 * Every row matches its cited source, and some are reworded to do so. Rows
 * without a supporting source are left out until HCL supplies one.
 */
export const helmetEvidence: EvidenceTableData = {
  id: 'youth-helmet-evidence',
  caption: 'Youth helmet evidence',
  columns: ['Claim', 'Evidence', 'Sources'],
  rows: [
    {
      header: 'Helmets reduce head and brain injury risk',
      cells: [
        'Helmets can significantly decrease the risk of fatal and nonfatal head injury, including severe traumatic brain injury (TBI)',
        [{ text: 'AAP', cites: ['aap'] }],
      ],
    },
    {
      header: 'Ages 10–14 have the highest bicycle injury rate',
      cells: [
        'Adolescents 10–14 have the highest rates of bicycle-related injuries treated in emergency departments',
        [{ text: 'CDC', cites: ['cdc'] }],
      ],
    },
    {
      header: 'E-scooter injuries in children surged',
      cells: [
        'E-scooter injuries among children and teens increased 71% from 2020 to 2021',
        [{ text: 'CHOP', cites: ['chop'] }],
      ],
    },
    {
      header: 'Most young e-scooter riders with head injuries were not wearing helmets',
      cells: [
        'Nearly 67% of children and teens with e-scooter head injuries were not wearing helmets',
        [{ text: 'CHOP', cites: ['chop'] }],
      ],
    },
    {
      header: 'Children are disproportionately injured',
      cells: [
        'Children 14 and younger accounted for about 36% of micromobility injuries from 2017 to 2022, but only 18% of the U.S. population',
        [{ text: 'CPSC', cites: ['cpsc'] }],
      ],
    },
    {
      header: 'Youth helmet use was low and declining at one trauma center',
      cells: [
        'Among 285 pediatric TBI cases at a New Jersey trauma center, overall helmet compliance was 23.5%; it declined from 31.1% (2020) to 23.4% (2024)',
        [{ text: 'Pediatric Trauma Society', cites: ['pts'] }],
      ],
    },
    {
      header: 'Helmet laws increase helmet use',
      cells: [
        'Helmet laws are effective for increasing helmet use and reducing crash-related injuries and deaths among children and adults',
        [{ text: 'CDC', cites: ['cdc'] }],
      ],
    },
    {
      header: '21 states + D.C. have child bicycle helmet laws',
      cells: [
        'Age thresholds vary by state (typically under 16); no state has a universal all-ages law',
        [{ text: 'IIHS', cites: ['iihs'] }],
      ],
    },
    {
      header: '17 states + D.C. require motorcycle helmets for all riders',
      cells: [
        'These are motorcycle laws, not bicycle or e-scooter laws. Motorcycle helmet laws that apply to all riders have been shown to reduce deaths and injuries',
        [{ text: 'IIHS', cites: ['iihs-motorcycle'] }],
      ],
    },
    {
      header: 'Neurosurgeons support helmets for all e-bike and e-scooter riders',
      cells: [
        'The AANS and CNS joint position statement cites a study of e-scooter patients who needed neurosurgical care: 22% required craniotomy or craniectomy, 8% died and none wore helmets. Their average age was 37.',
        [
          { text: 'AANS / CNS', cites: ['aans'] },
          { text: 'McKay et al.', cites: ['mckay'] },
        ],
      ],
    },
    {
      header: 'School programs with peer goal-setting increase youth helmet use',
      cells: [
        'Peer goal-setting, data collection and public posting increased correct helmet use in all 3 middle schools tested; students were still wearing helmets about half a mile from school',
        [{ text: 'Van Houten et al.', cites: ['van-houten'] }],
      ],
    },
    {
      header: 'Student-oriented education can increase helmet use',
      cells: [
        'In a study of two elementary schools, student-oriented helmet education raised use from 0% to 5% at first and 17% by the start of the next school year; a parent-oriented program had no effect. The authors cautioned that education alone may not be enough',
        [{ text: 'Murray & Linscheid', cites: ['murray'] }],
      ],
    },
  ],
  notes: [
    {
      key: 'aap',
      citation:
        'AAP. (2022). Helmet Use in Preventing Head Injuries in Bicycling, Snow Sports, and Other Recreational Activities and Sports. Pediatrics, 150(3).',
      href: 'https://doi.org/10.1542/peds.2022-058877',
    },
    {
      key: 'cdc',
      citation: 'CDC. (2025). Bicycle Safety.',
      href: 'https://www.cdc.gov/pedestrian-bike-safety/about/bicycle-safety.html',
    },
    {
      key: 'chop',
      citation:
        'CHOP. (2023). CHOP Researchers Find Pediatric E-Scooter Injuries Rose More than 70% from 2020 to 2021. Presented at the AAP National Conference.',
      href: 'https://www.chop.edu/news/chop-researchers-find-pediatric-e-scooter-injuries-rose-more-70-2020-2021',
    },
    {
      key: 'cpsc',
      citation:
        'CPSC. (2023). E-Scooter and E-Bike Injuries Soar: 2022 Injuries Increased Nearly 21%.',
      href: 'https://www.cpsc.gov/Newsroom/News-Releases/2024/E-Scooter-and-E-Bike-Injuries-Soar-2022-Injuries-Increased-Nearly-21',
    },
    {
      key: 'pts',
      citation:
        'Henrich, M., Blatt, M., Zielonka, T., & Tashiro, J. (2025). Headed for Trouble: Trends and Disparities in Helmet Use Among Pediatric Riders. Pediatric Trauma Society annual meeting.',
      href: 'https://pediatrictraumasociety.org/meeting/program/2025/PC12.cgi',
    },
    {
      key: 'iihs',
      citation: 'IIHS. (2026). Bicycle Helmet Use Laws.',
      href: 'https://www.iihs.org/research-areas/pedestrians-and-bicyclists/bicycle-helmet-use-laws-table',
    },
    {
      key: 'iihs-motorcycle',
      citation: 'IIHS. (2026). Motorcycle Helmet Use Laws.',
      href: 'https://www.iihs.org/research-areas/motorcycles/motorcycle-helmet-laws-table',
    },
    {
      key: 'aans',
      citation:
        'AANS & CNS. (2025). Position Statement on Safety of Electric Bicycles and Scooters.',
      href: 'https://www.aans.org/advocacy/articles/neurosurgery-position-statement-on-safety-of-electric-bicycles-and-scooters/',
    },
    {
      key: 'mckay',
      citation:
        'McKay et al. (2023). Neurosurgical Consequences of e-Scooter Use: Strategies to Prevent Neurological Injury. Neurotrauma Reports.',
      href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10122265/',
    },
    {
      key: 'van-houten',
      citation:
        'Van Houten, R., Van Houten, J., & Malenfant, J. E. L. (2007). Impact of a Comprehensive Safety Program on Bicycle Helmet Use Among Middle-School Children. Journal of Applied Behavior Analysis, 40(2), 239–247.',
      href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1885409/',
    },
    {
      key: 'murray',
      citation:
        'Murray, R. D., & Linscheid, T. R. (1991). Effectiveness of Bicycle Helmet Safety Intervention in Schools: A Comparison of Student vs. Parent-Oriented Strategies. Children’s Environments Quarterly, 8(3/4).',
      href: 'https://www.journals.uc.edu/index.php/cye/article/view/7544',
    },
  ],
}
