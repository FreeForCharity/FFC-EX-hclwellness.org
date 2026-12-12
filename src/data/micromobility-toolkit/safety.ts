import type { ToolkitSection } from './types'

/**
 * Micromobility Safety: campus safety steps and policies, sample policies,
 * resources for families, and community partnerships. Text supplied by
 * Healthy Community Lifespaces, in their words and order.
 *
 * Held until HCL confirms (see the pull request and the open-questions issue):
 * - "Be Pro-active" starts at "Policies must be aligned…". The opening
 *   sentence about PBIS is incomplete in the source and is added once HCL
 *   approves a corrected wording.
 * - The Pennsylvania certificate trainings are marked "Coming soon".
 */
export const micromobilitySafety: ToolkitSection = {
  id: 'micromobility-safety',
  title: 'Micromobility Safety',
  // The label printed on the student's cover.
  button: { label: 'Micromobility Safety Guidance' },
  googleDoc:
    'https://docs.google.com/document/d/18xd1CjaBoGZZq-_HSsgTvs4T0n9wh-1KdIbcz23igwM/edit?usp=sharing',
  summary:
    'Steps for campus safety and policy, sample school policies, resources for families, and ideas for community partnerships.',
  subsections: [
    {
      title: 'Create Safety for Students',
      blocks: [
        {
          type: 'paragraph',
          lead: 'Be Pro-active',
          text: 'Policies must be aligned with a MOU with local police this helps police and school to work together, AI-powered school surveillance systems can detect and send real-time alerts for micromobility devices—such as bicycles, e-bikes, and e-scooters—entering or operating on campus. Police report they cannot catch and identify underage micromobility riders, thus, working together with a MOU helps keep the community and school campus safe.',
        },
        {
          type: 'resources',
          resources: [
            {
              title: 'Memorandum of Understanding Template',
              href: 'https://www.ed.gov/sites/ed/files/2023/07/Memorandum-of-Understanding-Template.pdf',
              kind: 'external',
            },
          ],
        },
        {
          type: 'paragraph',
          lead: 'Mandatory Training & Permit Programs',
          text: 'Schools can require students to complete a certified bike and e-bike safety course before they are allowed to bring their devices on campus or to after school events',
        },
        {
          type: 'note',
          label: 'Coming soon',
          text: 'Specific PA bike trainings with certificates will be added at later date',
        },
        {
          type: 'paragraph',
          lead: 'Clear School Campus-Specific Policies',
          text: 'Establish definitive rules for school grounds. This includes strictly enforcing "dismount zones" where students must walk their vehicles across crosswalks or crowded sidewalks. Schools should also enforce no-tandem riding (one person per scooter), helmets School can decide if they permit micromobility or bikes on campus. They can require devices to be registered with campus security and parent permission. If there is an adjacent park collaborate with municipalities for having Bike racks away from bus and car areas when possible.',
        },
      ],
    },
    {
      title: 'Sample policies',
      blocks: [
        {
          type: 'resources',
          resources: [
            {
              title: 'Villanova University Powered Personal Transportation Devices (June 2024)',
              href: '/documents/powered-personal-transportation-devices/',
              kind: 'document',
            },
            {
              title: 'Draft Model K-12 Micromobility Policy',
              href: '/documents/draft-model-k12-micromobility-policy/',
              kind: 'document',
            },
            {
              title: 'Wilson School District Board Policy 223',
              href: '/documents/wilson-school-district-policy-223/',
              kind: 'document',
            },
          ],
        },
      ],
    },
    {
      title: 'Keep Students and Parents Informed on Updated Safety, Laws and Policies',
      blocks: [
        {
          type: 'paragraph',
          text: 'National Walk to School Day in the school year’s start, Ruby Bridges Walk to School Day in November, and the spring season are great times to remind students and families of school policies, Safe Routes to School resources, and updated Pennsylvania laws.',
        },
        { type: 'paragraph', text: 'Resources below:' },
        {
          type: 'paragraph',
          lead: 'PA Department of Transportation Micromobility Information Sheet',
          text: 'The PennDOT Publication 944 is the Pennsylvania Micromobility Information Sheet, outlines Pennsylvania’s legal definition and classifications for devices like e-bikes, electric scooters, and mopeds, A quick reference guide to the PA Vehicle Code, clarifying operational rules',
        },
        {
          type: 'resources',
          resources: [
            {
              title: 'PA Micromobility Information Sheet, PennDOT Pub. 944',
              href: 'https://www.pa.gov/content/dam/copapwp-pagov/en/penndot/documents/public/pubsforms/publications/pub%20944.pdf',
              kind: 'external',
            },
            {
              title: 'Boost Your E-bike Knowledge, PennDOT Pub. 885',
              href: 'https://www.pa.gov/content/dam/copapwp-pagov/en/penndot/documents/public/pubsforms/publications/pub%20885.pdf',
              kind: 'external',
            },
            {
              title: 'Safety Tips | Safe Kids Worldwide',
              href: 'https://www.safekids.org/bike',
              description: 'Safe Kids Worldwide provides research and handouts on bike safety.',
              kind: 'external',
            },
            {
              title: 'Bicycle Safety - Helmets - Avoid Crashes - Drivers: Share the Road',
              href: 'https://www.nhtsa.gov/road-safety/bicycle-safety',
              description:
                'NHTSA bicycle safety page outlines essential guidelines for cyclists. Wearing properly fitted helmets, increasing visibility, and following the exact same traffic laws as motor vehicles. While also providing critical advice for motorists, emphasizing the need to drive defensively yield to cyclists, and share the road safety to prevent fatal crashes.',
              kind: 'external',
            },
            {
              title: 'May is National Bike Safety Month',
              href: 'https://www.trafficsafetymarketing.gov/safety-topics/bicycle-safety',
              description:
                "The U.S. Department of Transportation's Traffic Safety Marketing page provides community organizations with free, downloadable campaign materials to promote bicycle safety. These bilingual resources include social media graphics, talking points, and videos designed to encourage critical habits like proper helmet use, cyclist visibility, and safe driving around bicycles.",
              kind: 'external',
            },
          ],
        },
      ],
    },
    {
      title: 'Partnerships - Working with Community Involvement',
      blocks: [
        {
          type: 'paragraph',
          text: 'It takes the whole community in partnership with local schools to create safe routes to school. Parents, municipalities and police cannot do it alone.',
        },
        {
          type: 'paragraph',
          lead: 'Hands-On Safety "Rodeos"',
          text: 'Move beyond classroom lectures by hosting hands-on obstacle courses. Schools can partner with municipalities and county/city health departments who offer and can set up traffic gardens or Rodeos to teach bike and pedestrian safety.',
        },
        {
          type: 'paragraph',
          lead: 'Subsidized Safety Gear Programs',
          text: 'Communities, PTA, student run walking and biking clubs can host safety fairs where they distribute free or heavily discounted helmets, reflective clothing, and front/rear lights for nighttime riding. Free helmets in Pennsylvania are typically distributed through community safety workshops, local bike programs, school safety initiatives can partner with and municipal or health department such as In Montgomery County PA the department of health health promotion and Children’s Hospitals, CHOP.',
        },
        {
          type: 'paragraph',
          lead: 'Community Safety Audits',
          text: 'Safe Routes to School committees or local task forces—made up of planners, PTA members, students, and daily riders—can audit neighborhood routes to flag hazards for walkers and cyclists, such as potholes, blind driveways, poor lighting, or missing sidewalks and bike lanes. Share local Public Works links so families and students know how to report problems directly.',
        },
      ],
    },
    {
      title: 'Other resources',
      blocks: [
        {
          type: 'resources',
          resources: [
            {
              title: 'Road Safety Audits (RSA) | FHWA',
              href: 'https://highways.dot.gov/safety/data-analysis-tools/rsa/road-safety-audits-rsa',
              kind: 'external',
            },
            {
              title: 'Free Publication: AARP Walk Audit Tool Kit',
              href: 'https://www.aarp.org/livable-communities/getting-around/aarp-walk-audit-tool-kit/',
              kind: 'external',
            },
          ],
        },
      ],
    },
  ],
}
