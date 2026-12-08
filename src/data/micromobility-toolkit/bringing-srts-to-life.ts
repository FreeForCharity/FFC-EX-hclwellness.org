import type { ToolkitSubsection } from './types'
import { toolkitSectionHref } from './index'

/**
 * "Bringing Safe Routes to School to Life": Healthy Community Lifespaces' own
 * Safe Routes to School programs, linked from the toolkit's Safe Routes
 * section. Text supplied by HCL, in their words and order.
 *
 * Awaiting HCL's confirmation before this goes upstream: the reservation school
 * years, how to reserve (the contact line is a placeholder pointing at the
 * existing Contact Us page), and the page address. No image is used until
 * permission and credit are confirmed.
 */
export const BRINGING_SRTS_SLUG = 'bringing-safe-routes-to-school-to-life'

export const BRINGING_SRTS_PAGE: {
  title: string
  intro: string
  backLink: { text: string; href: string }
  sections: ToolkitSubsection[]
} = {
  title: 'Bringing Safe Routes to School to Life',
  intro:
    'Healthy Community Lifespaces (HCL) helps schools, municipalities, and community partners build safer, healthier environments for children and families through active transportation, safety education, and youth leadership.',
  backLink: {
    text: 'Back to the Micromobility & Safety Toolkit',
    href: toolkitSectionHref('safe-routes-to-school'),
  },
  sections: [
    {
      title: 'Safe Routes to School (SRTS) & Safety Support',
      blocks: [
        {
          type: 'paragraph',
          text: 'We partner with local stakeholders to support active transportation and injury prevention through:',
        },
        {
          type: 'list',
          items: [
            {
              lead: 'School Events',
              text: 'Planning, volunteer coordination, and activity support for International Walk to School Day, Ruby Bridges Walk to School Day, and Bike to School Day.',
            },
            {
              lead: 'Safety & Micromobility Education',
              text: 'Pedestrian, bike, and helmet safety resources, plus evidence-based education resources and policy guidance for e-bikes and e-scooters.',
            },
            {
              lead: 'Coalition & Resource Building',
              text: 'Connecting schools, families, municipalities, and local partners to identify funding, outreach materials, and wellness initiatives.',
            },
          ],
        },
      ],
    },
    {
      title: 'Ruby Bridges Walk to School Day StoryWalk®',
      blocks: [
        {
          type: 'paragraph',
          text: 'HCL is now accepting reservations for the 2027–2028, 2028–2029, and 2029–2030 school years. Combining literacy, physical activity, and civic leadership, this program inspires students to become changemakers and health promoters in their communities.',
        },
        {
          type: 'list',
          items: [
            {
              lead: 'What’s Included',
              text: '23 yard signs featuring I Am Ruby Bridges (with permissions coordinated), setup and event support, SRTS wellness resources, and optional volunteer coordination.',
            },
            {
              lead: 'Program Enhancements',
              text: 'Guided walks, Walking School Buses, pedestrian safety lessons, student art/writing reflections, and service-learning projects.',
            },
          ],
        },
        {
          type: 'paragraph',
          text: [
            'To ask about a reservation, ',
            { text: 'contact Healthy Community Lifespaces', href: '/contact-us/' },
            '.',
          ],
        },
      ],
    },
    {
      title: 'See Results of Partnership',
      blocks: [
        {
          type: 'paragraph',
          text: [
            'Here is an example of our recent partnership with the ',
            {
              text: 'Pottstown School District',
              href: 'https://www.facebook.com/PottstownSchoolDistrict/posts/the-pottstown-school-district-partnered-with-healthy-community-lifespaces-hcl-to/1753577220109659/',
            },
            '.',
          ],
        },
      ],
    },
  ],
}
