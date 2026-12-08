import type { ToolkitBlock, ToolkitSection } from './types'

// Healthy Community Lifespaces' "PA School Regulations" Doc (text unchanged
// since 2 Dec 2026), in its words and order. The citation is kept as the Doc
// gives it; its official source link is still to be confirmed with HCL.
const CITATION: ToolkitBlock = {
  type: 'paragraph',
  text: '(Pennsylvania Department of Education, n.d.)',
}

/** PA School Regulations: Pennsylvania's academic standards for safety. */
export const paSchoolRegulations: ToolkitSection = {
  id: 'pa-school-regulations',
  title: 'Academic Standards for Safety by the Commonwealth of PA',
  // The label printed on the student's cover.
  button: { label: 'PA School Regulations' },
  googleDoc:
    'https://docs.google.com/document/d/10dJa7EaJ45655b7_1NapkTPmIqQ25CWyZa3gqKmdk_U/edit?usp=sharing',
  summary:
    'Pennsylvania academic standards for safety and injury prevention (10.3) at grades 3, 6, 9 and 12.',
  subsections: [
    {
      title: '10.3. Safety and Injury Prevention',
      blocks: [
        {
          type: 'paragraph',
          text: '“Pennsylvania’s public schools shall teach, challenge and support every student to realize his or her maximum potential and acquire the knowledge and skills needed to”:',
        },
      ],
    },
    {
      title: 'Grade 3 (10.3.3)',
      blocks: [
        {
          type: 'paragraph',
          text: 'A. Recognize safe/unsafe practices in the home, school and community.',
        },
        {
          type: 'list',
          items: [
            'General (e.g., fire, electrical, animals)',
            'Modes of Transportation (e.g., pedestrian, bicycle, vehicular)',
            'Outdoor (e.g., play, weather, water)',
            'Safe Around People (e.g., safe/unsafe touch, abuse, stranger, bully)',
          ],
        },
        CITATION,
      ],
    },
    {
      title: 'Grade 6 (10.3.6)',
      blocks: [
        {
          type: 'paragraph',
          text: 'A. Explain and apply safe practices in the home, school and community.',
        },
        {
          type: 'list',
          items: [
            'Emergencies (e.g., fire, natural disasters)',
            'Personal Safety (e.g., home alone, latch key, harassment)',
            'Communication (e.g., telephone, Internet)',
            'Violence Prevention (e.g., gangs, weapons)',
          ],
        },
        CITATION,
      ],
    },
    {
      title: 'Grade 9 (10.3.9)',
      blocks: [
        {
          type: 'paragraph',
          text: 'A. Analyze the role of individual responsibility for safe practices and injury prevention in the home, school and community.',
        },
        {
          type: 'list',
          items: [
            'Modes of Transportation (e.g., pedestrian, bicycle, vehicular, passenger, farm vehicle, all-terrain vehicle)',
            'Violence Prevention in School',
            'Self-Protection in the Home',
            'Self-Protection in Public Places',
          ],
        },
        CITATION,
      ],
    },
    {
      title: 'Grade 12 (10.3.12)',
      blocks: [
        {
          type: 'paragraph',
          text: 'A. Assess the personal and legal consequences of unsafe practices in the home, school or community.',
        },
        {
          type: 'list',
          items: [
            'Loss of Personal Freedom',
            'Personal Injury',
            'Loss of Income',
            'Impact on Others',
            'Loss of Motor Vehicle Operator’s License',
          ],
        },
        CITATION,
      ],
    },
  ],
}
