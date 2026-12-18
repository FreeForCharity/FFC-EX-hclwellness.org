import { activeTransportationResources } from './active-transportation'
import type { ToolkitSection } from './types'

/**
 * Training and Education Continuum: grade-by-grade guidance for transportation
 * safety education. Text supplied by Healthy Community Lifespaces, in their
 * words and order. Sample lessons are added once their author's permission and
 * sources are confirmed; the Pennsylvania certificate courses and updated
 * PennDOT education resources are marked "Coming soon" until HCL supplies them.
 */
export const trainingAndEducation: ToolkitSection = {
  id: 'training-and-education',
  title: 'Training and Education Continuum',
  // The label printed on the student's cover.
  button: { label: 'Safety Education & Training' },
  googleDoc:
    'https://docs.google.com/document/d/1Lzc40ZlQthN7qpZjCr2rAo7XUeTsEcXcNPEUAq5BOPs/edit?usp=sharing',
  summary:
    'Grade-by-grade guidance for teaching walking, bicycling and micromobility safety, with ideas for student participation.',
  intro: [
    "Transportation safety education should be developmentally appropriate and reinforced throughout a student's school experience. Safe habits are not learned in a single lesson but through ongoing instruction, practice, and positive reinforcement. As transportation options continue to evolve, schools have an important role in providing accurate, evidence-based information about walking, bicycling, and micromobility devices while helping students and families make informed decisions.",
  ],
  subsections: [
    {
      title: 'Elementary School: Build Foundational Skills',
      blocks: [
        { type: 'paragraph', text: 'Elementary students benefit from learning:' },
        {
          type: 'list',
          items: [
            'Pedestrian safety',
            'Street-crossing skills',
            'Traffic awareness',
            'Bicycle safety and helmet use',
            'Trail and pathway etiquette',
            'Safe decision-making',
          ],
        },
        {
          type: 'paragraph',
          text: 'While Safe Routes to School has traditionally focused on walking and bicycling, schools are increasingly encountering questions about e-bikes, e-scooters, and other micromobility devices. Some younger students may be exposed to these devices through siblings, family members, friends, social media, or advertising before they understand the risks and responsibilities associated with their use.',
        },
        {
          type: 'paragraph',
          text: 'Transportation safety education should help students understand:',
        },
        {
          type: 'list',
          items: [
            'The difference between bicycles and motorized transportation devices.',
            'Why age recommendations, laws, and safety guidelines exist.',
            'The importance of helmets and other protective equipment.',
            'That roads and traffic environments are not places for play.',
            'How to make safe transportation choices as they grow older.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Providing accurate information early can help counter misinformation and establish a foundation for safe lifelong transportation habits.',
        },
      ],
    },
    {
      title: 'Middle School: Reinforce and Expand Skills',
      blocks: [
        {
          type: 'paragraph',
          text: 'Transportation safety remains important as students gain independence. Pedestrian training continues to be valuable during adolescence, particularly as distracted walking and mobile device use become more common.',
        },
        { type: 'paragraph', text: 'Schools may reinforce:' },
        {
          type: 'list',
          items: [
            'Defensive walking skills',
            'Situational awareness',
            'Safe bicycle operation',
            'Trail and pathway safety',
            'Peer leadership',
            'Responsible decision-making',
          ],
        },
        {
          type: 'paragraph',
          text: 'Where resources are available, schools may incorporate bicycle education into physical education classes. Bicycle fleets, helmets, and structured riding experiences provide opportunities for students to practice safe riding skills in a supervised environment.',
        },
        {
          type: 'paragraph',
          text: 'Schools may also consider bicycle clubs as part of PBIS, wellness, or after-school programming. Bicycle clubs promote physical activity, positive peer interactions, and transportation safety while encouraging age-appropriate riding skills. In communities with trails and shared-use paths, these programs can provide students with healthy and safe alternatives to the inappropriate use of motorized devices.',
        },
      ],
    },
    {
      title: 'High School: Preparing for Independent Transportation',
      blocks: [
        {
          type: 'paragraph',
          text: 'As students approach driving age, transportation safety education can expand to include:',
        },
        {
          type: 'list',
          items: [
            'Sharing roads and trails safely',
            'Driver awareness of pedestrians and bicyclists',
            'Transportation laws and responsibilities',
            'Micromobility awareness and safety',
            'Injury prevention',
            'Community mobility and transportation planning',
          ],
        },
        {
          type: 'paragraph',
          text: 'Schools may consider introducing micromobility safety education in grades 9-10 as part of a progression toward driver education and independent transportation. This approach helps students understand that motorized transportation devices, like motor vehicles, require maturity, training, responsibility, and compliance with applicable laws and school policies.',
        },
      ],
    },
    {
      title: 'Create Opportunities for Participation',
      blocks: [
        {
          type: 'paragraph',
          text: 'Schools with access to trails, parks, or community resources may consider:',
        },
        {
          type: 'list',
          items: [
            'Bicycle clubs',
            'Walking clubs',
            'Safe Routes to School activities',
            'Student safety ambassadors',
            'Community riding events',
          ],
        },
        {
          type: 'paragraph',
          text: 'These activities promote wellness, social connection, leadership, and transportation safety.',
        },
        {
          type: 'paragraph',
          text: 'Bicycling programs can also be highly inclusive. Students with disabilities may participate through adaptive bicycles and other mobility options, creating opportunities for engagement that align with wellness, equity, and inclusion goals. Well-designed bicycle programs often reach a broader range of students than traditional competitive athletics and support lifelong physical activity.',
        },
      ],
    },
    {
      title: 'Additional Resources',
      blocks: [
        {
          type: 'paragraph',
          text: 'Transportation safety education continues to evolve as communities experience changes in pedestrian, bicycle, and micromobility travel. Schools are encouraged to use current, evidence-based resources and update instruction as new materials become available.',
        },
        {
          type: 'note',
          label: 'Coming soon',
          text: 'Updated PennDOT Vulnerable Road User (VRU) Safety Education resources will be added to this toolkit to support elementary, middle, and high school transportation safety education.',
        },
        {
          type: 'note',
          label: 'Coming soon',
          text: 'Pennsylvania-specific bicycle and e-bike safety training courses, including certificate-based programs, will be added to this toolkit. Schools may choose to incorporate these resources into existing safety education efforts. Some districts may also consider completion certificates and signed parent or guardian acknowledgments as part of local procedures for students permitted to ride bicycles to school, as discussed in the Safety section of this toolkit.',
        },
        {
          type: 'resources',
          resources: [
            {
              title: 'Riding a Bike (PennDOT)',
              href: 'https://www.pa.gov/agencies/penndot/traveling-in-pa/riding-a-bike',
              kind: 'external',
            },
          ],
        },
        {
          type: 'paragraph',
          text: [
            'Additional instructional resources and lesson plans can also be found within the ',
            { text: 'Safe Routes to School', href: '#safe-routes-to-school' },
            ' sections of this toolkit.',
          ],
        },
        ...activeTransportationResources,
        {
          type: 'paragraph',
          text: [
            'Have a lesson or activity to share? Educators, community partners, and students are encouraged to submit transportation safety lessons, activities, and best practices for consideration in future toolkit updates. Sharing resources helps strengthen transportation safety education across Pennsylvania and supports continuous improvement through educator collaboration. ',
            { text: 'Contact Healthy Community Lifespaces', href: '/contact-us/' },
            '.',
          ],
        },
      ],
    },
  ],
}
