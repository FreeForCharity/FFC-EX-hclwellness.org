import type { ToolkitSection } from './types'

/**
 * Safe Routes to School: Pennsylvania programs for schools, and federal
 * guidance for working with municipalities. Content supplied by Healthy
 * Community Lifespaces; resources appear in the order they gave.
 */
export const safeRoutesToSchool: ToolkitSection = {
  id: 'safe-routes-to-school',
  title: 'Safe Routes to School',
  // The label printed on the student's cover.
  button: { label: 'Safe Routes (Schools/Communities)' },
  googleDoc:
    'https://docs.google.com/document/d/1-_we0TgjF8SJTgBNZdwveGaeA98cQPQx09mG7EWnddQ/edit?usp=sharing',
  summary:
    'Pennsylvania programs for schools and federal guidance for working with municipalities.',
  groups: [
    {
      title: 'For Schools in PA',
      resources: [
        {
          title: 'PennDOT Safe Routes to School',
          href: 'https://www.pa.gov/agencies/penndot/research-planning-and-innovation/transportation-alternatives-set-aside-program/safe-routes-to-school',
          description:
            'PennDOT describes Safe Routes to School as “a national and international movement to create safe, convenient, and healthy opportunities for students to walk and bicycle to school.”',
          kind: 'external',
        },
        {
          title: 'Live Healthy PA: Safe Routes to School',
          href: 'https://livehealthy.phmc.org/community/physical-activity/safe-routes-to-school/index.html',
          description:
            'A Safe Routes to School program that promotes student physical activity while reducing traffic and pollution, and outlines the “6 E’s” framework: Evaluation, Engineering, Education, Encouragement, Enforcement and Equity.',
          kind: 'external',
        },
        {
          title: 'Bringing Safe Routes to School to Life',
          href: '/bringing-safe-routes-to-school-to-life/',
          description:
            'HCL Programs, Safety Education & StoryWalk® Reservations. Connecting Safe Routes to School with safety, promoting health equity, being changemakers and youth leadership.',
          kind: 'internal',
        },
        {
          title: 'Safe Routes Philly',
          href: 'https://www.phila.gov/programs/safe-routes-philly/',
          description:
            'Philadelphia’s youth pedestrian and bicycle safety education program. Part of Vision Zero, it provides resources for all schools and communities.',
          kind: 'external',
        },
        {
          title: 'WalkWorks (Pennsylvania Department of Health)',
          href: 'https://www.pa.gov/agencies/health/programs/healthy-living/walkworks',
          description:
            'A Pennsylvania public health and active transportation initiative to make walking and human-powered travel safer, easier and more accessible across the state. Together with partners, it provides funding and other resources.',
          kind: 'external',
        },
      ],
    },
    {
      title: 'For collaborating with Municipalities',
      resources: [
        {
          title: 'Federal Safe Routes to School guidance (FHWA)',
          href: 'https://www.fhwa.dot.gov/environment/safe_routes_to_school/guidance/',
          description:
            'Federal Highway Administration reference guide that outlines comprehensive program strategies to make walking and bicycling to school safer for students.',
          kind: 'external',
        },
        {
          title: 'Engineering Along the School Route: Safe Routes to School Online Guide (FHWA)',
          href: 'https://highways.dot.gov/safety/pedestrian-bicyclist/safety-tools/engineeringalong-school-route-safe-routes-school-online',
          kind: 'external',
        },
      ],
    },
  ],
}
