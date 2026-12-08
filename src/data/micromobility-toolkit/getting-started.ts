import type { ToolkitSection } from './types'

/**
 * Getting Started: the toolkit's opening section, for schools new to Safe
 * Routes to School. Text supplied by Healthy Community Lifespaces, in their
 * words and order.
 *
 * The introduction names toolkit sections that do not exist (Curriculum
 * Integration, Health Equity, Community Benefits). They stay plain text.
 */
export const gettingStarted: ToolkitSection = {
  id: 'getting-started',
  title: 'Getting Started',
  // The label printed on the student's cover.
  button: { label: 'Getting Started', detail: '(How Schools & Communities can get Involved)' },
  googleDoc:
    'https://docs.google.com/document/d/10B7_LoX3JBkoaNXFXIFdZ4chvxRsl5pxrACpI7Vk_CM/edit?usp=sharing',
  summary:
    'First steps for schools: building safety skills early, connecting to existing priorities, and including student voice.',
  intro: [
    'Before implementation, review the toolkit sections on Safe Routes to School (SRTS), Safety, Curriculum Integration, Health Equity, Community Benefits, and Supporting Evidence. These sections provide the foundation for planning, policy development, educational programming, and community engagement.',
    'Safe Routes to School is more than a transportation program. It is a wellness, safety, health equity, and student engagement strategy that helps schools create healthier and safer communities. Using a Design-Lead-Flourish approach and a Funds of Knowledge lens, schools can build on existing community strengths while promoting evidence-based safety practices.',
  ],
  subsections: [
    {
      title: 'Consider Your School’s Starting Point',
      blocks: [
        { type: 'paragraph', text: 'As you begin, consider:' },
        {
          type: 'list',
          items: [
            'How transportation safety concepts can be incorporated into existing curriculum and wellness initiatives.',
            'How Safe Routes to School aligns with PBIS, school safety, & student wellness.',
            'What community assets already exist, such as trails, parks, sidewalks, recreation programs, and local partners.',
            'What strengths and experiences students and families bring related to transportation and community mobility.',
            'Whether a Safe Routes to School task force or a subcommittee of an existing wellness or safety committee should be established to guide implementation.',
          ],
        },
      ],
    },
    {
      title: 'Build Safety Skills Early',
      blocks: [
        {
          type: 'paragraph',
          text: 'Safe mobility begins long before a student is old enough to drive or independently use more advanced forms of transportation. Schools can support lifelong safety habits by teaching:',
        },
        {
          type: 'list',
          items: [
            'Traffic awareness',
            'Pedestrian safety',
            'Bicycle safety and helmet use',
            'Trail and pathway etiquette',
            'Safe decision-making',
            'Respect for shared community spaces',
          ],
        },
        {
          type: 'paragraph',
          text: 'These concepts can be reinforced through health education, physical education, PBIS programs, and school wellness initiatives.',
        },
      ],
    },
    {
      title: 'Connect to Existing School Priorities',
      blocks: [
        { type: 'paragraph', text: 'Safe Routes to School can be integrated into:' },
        {
          type: 'list',
          items: [
            'School Wellness Committees',
            'School Safety Teams',
            'PBIS initiatives',
            'Health and Physical Education programs',
            'Family engagement efforts',
            'Community wellness partnerships',
          ],
        },
        {
          type: 'paragraph',
          text: 'Transportation safety education supports broader goals related to injury prevention, student wellness, health equity, self-regulation, community connectedness, and lifelong healthy habits.',
        },
      ],
    },
    {
      title: 'Stay Informed',
      blocks: [
        {
          type: 'paragraph',
          text: 'School leaders should ensure that staff have access to current, evidence-based transportation safety information and understand applicable state and local laws. Consistent messaging helps students and families make informed decisions and supports a culture of safety throughout the school community.',
        },
        {
          type: 'paragraph',
          text: [
            'The ',
            { text: 'Safety section', href: '#micromobility-safety' },
            ' of this toolkit contains guidance on developing school policies related to micromobility, safe operating practices, campus procedures, and safety equipment expectations. Policies requiring appropriate safety gear and establishing clear expectations for device use on school property help reinforce safe behaviors and support student well-being.',
          ],
        },
      ],
    },
    {
      title: 'Make Safe Routes to School Visible',
      blocks: [
        {
          type: 'paragraph',
          text: 'To be successful, Safe Routes to School should extend beyond the written wellness policy and become part of ongoing school communication, planning, and engagement efforts.',
        },
        { type: 'paragraph', text: 'Consider:' },
        {
          type: 'list',
          items: [
            'Creating a Safe Routes to School webpage within the district or school website.',
            'Including transportation safety resources for students, staff, and families.',
            'Highlighting walking, bicycling, and rolling safety during wellness and safety initiatives.',
            'Sharing local trails, community resources, and partner organizations.',
            'Communicating school expectations regarding transportation safety and safety equipment.',
            'Showcasing student projects, leadership activities, and safety campaigns.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Making Safe Routes to School visible helps reinforce consistent messaging, increases family awareness, and supports a culture where transportation safety is recognized as part of student wellness, injury prevention, and school safety. These pages require updating as information changes and micromobility has increased.',
        },
        {
          type: 'resources',
          resources: [
            {
              title: 'Safe Walk Routes (Pottstown School District)',
              href: 'https://www.pottstownschools.org/SafeWalkRoutes.aspx',
              description: 'Starter sample of an SRTS school webpage.',
              kind: 'external',
            },
            {
              title: 'Safe Routes to School Pottstown (DVRPC)',
              href: 'https://publicparticipation.dvrpc.org/srts-pottstown',
              description: 'Sample matching partner webpage.',
              kind: 'external',
            },
          ],
        },
      ],
    },
    {
      title: 'Include Student Voice',
      blocks: [
        {
          type: 'paragraph',
          text: 'Students provide valuable insight into how they travel, where they feel safe, and what barriers exist in their communities. Their participation helps ensure that Safe Routes to School initiatives are meaningful, practical, and sustainable.',
        },
        {
          type: 'paragraph',
          text: 'Schools are encouraged to involve students in identifying concerns, developing solutions, participating in awareness campaigns, and sharing their perspectives with peers, families, and community leaders. Student-created projects and articles can provide powerful examples of youth leadership while helping promote a culture of transportation safety.',
        },
        {
          type: 'resources',
          resources: [
            {
              title: 'The Hidden Dangers of E-bikes',
              href: '/hidden-dangers-of-e-bikes/',
              description: 'Student perspective on e-bike safety.',
              kind: 'internal',
            },
          ],
        },
      ],
    },
    {
      title: 'Moving Forward',
      blocks: [
        {
          type: 'paragraph',
          text: 'When schools intentionally design supportive environments, lead with evidence-based practices, and engage students, families, and community partners, they create the conditions for all students to flourish while building a lasting culture of safety and wellness.',
        },
      ],
    },
  ],
}
