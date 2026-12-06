/**
 * The Collaboration page (/training/) as HCL asked on 5 Dec 2026: the new
 * heading; then, further down, the community garden collaborators and, beside
 * them, the partner image, PA School Districts with the schools in HCL's order,
 * the universities line in HCL's words and the two university logos (moved
 * there on 5 Dec); then the contact path. The partner images
 * are the ones HCL supplied (public/hcl-images/).
 */
export const COLLABORATION_ROUTE = '/training/'
export const COLLABORATION_HEADING = 'Collaboration and Partnerships'

export const PARTNER_IMAGES = {
  heartsOfHumanity: {
    src: '/hcl-images/collaboration-hearts-of-humanity.png',
    width: 236,
    height: 143,
    alt: 'Hearts Of Humanity Community Development Corporation logo over a photo of two smiling children.',
    // HCL, 5 Dec 2026: the logo links to their website.
    href: 'https://hearts-of-humanity.org/',
  },
  easternWashington: {
    src: '/hcl-images/collaboration-eastern-washington-university.png',
    width: 310,
    height: 75,
    alt: 'Eastern Washington University logo.',
  },
  misericordia: {
    src: '/hcl-images/collaboration-misericordia-university.png',
    width: 322,
    height: 72,
    alt: 'Misericordia University logo: Community Realized.',
  },
} as const

export const SCHOOL_DISTRICTS_HEADING = 'PA School Districts'
export const SCHOOLS_INTRO = 'Schools we have partnered with'
export const SCHOOLS = [
  'Upper Merion Area School District',
  'Vida Charter School',
  'Tredyffrin/Easttown School District',
  'Pottstown School District',
  'Students from North Penn High School for the International Spring Festival',
  'and various other students from various Schools',
] as const
// HCL's sentence, as written.
export const UNIVERSITIES_LINE =
  'Universities we have work in partners with their University students'

/** The health department entry that stays on the page. */
export const HEALTH_DEPARTMENT_HEADING =
  'Healthy Community Lifespaces is part of workgroups to collaborate on promoting health in the State of Pennsylvania'
export const SHIP_LINK = {
  name: 'LINK to PA State Health Improvement Plan',
  href: 'https://www.health.pa.gov/topics/Documents/SHIP/SHIP_2023-2028.pdf',
}
export const SHIP_PDF = '/wp-content/uploads/2023/11/SHIP_2023-2028.pdf'
export const SHIP_COVER_SRC = '/wp-content/uploads/2023/08/Screenshot-2023-08-01-202835-607x800.png'

/** The first heading of the page's existing content, right after the banner again. */
export const FIRST_EXISTING_HEADING =
  'Provide Collaborative Health Promoting Activities, Training and Workshops'

/** The community garden collaborators: the group's heading, then each name and link. */
export const GARDENS_HEADING = 'HCL Collaborates to promote health at community gardens with'
export const GARDENS = [
  { name: 'We  Are Better Together', href: 'https://www.werbettertogether.org/' },
  {
    name: 'Upper Merion Community Garden at Sunny Hills Farm',
    href: 'https://www.facebook.com/umcg2018/',
  },
  { name: 'Thistle Hills', href: 'https://www.thistlehills.org/' },
] as const

/** The contact path at the end of the partners. */
export const CONTACT_HEADING =
  'and others…. contact us to join in the collaboration to promote health…'
export const CONTACT_LINK = { name: 'New contact form', href: '/new-contact-form/' }
