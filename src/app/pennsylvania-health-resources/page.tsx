import type { Metadata } from 'next'
import Link from 'next/link'
import { Apple, ArrowRight, ArrowUpRight, HandHeart, HeartPulse, School } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pennsylvania Health Resources',
  description:
    'Find Pennsylvania school safety tools, dental care guides for caregivers, free health classes and student nutrition projects.',
  alternates: { canonical: '/pennsylvania-health-resources/' },
}

const topics = [
  {
    title: 'Pre-K–12 schools',
    icon: School,
    description:
      'Pennsylvania educators and families can plan safer trips to school on foot, by bike or by scooter. Choose “Open the Toolkit” on the home page to explore routes, safety lessons and school policies.',
    links: [{ label: 'Safe Routes to School & Micromobility Safety Toolkit', href: '/' }],
  },
  {
    title: 'Caregiving',
    icon: HandHeart,
    description:
      'Family caregivers and support professionals can watch Penn Dental Medicine’s free videos on daily oral care for people with disabilities. Use the summary sheets as a quick reference.',
    links: [{ label: 'Caregiver Dental Hub', href: 'https://caregiverdentalhub.org/' }],
  },
  {
    title: 'General health',
    icon: HeartPulse,
    description:
      'Adults and families can explore free classes on nutrition, diabetes prevention and healthy aging. Read the course descriptions and check for an online session or a location near you before enrolling.',
    links: [
      {
        label: 'Jefferson Community Health Collaborative classes',
        href: 'https://www.jeffersonhealth.org/your-health/classes-and-events/community-health-collaborative',
      },
    ],
  },
  {
    title: 'Nutrition education',
    icon: Apple,
    description:
      'Pennsylvania students can research a vegetable or fungus and make the case for it as a state symbol. Teachers can find the rules and a past state fruit essay under “Student Contests” in the Documents Library.',
    links: [
      { label: 'State Fungi and Vegetable Contest', href: '/contest/' },
      { label: 'Documents Library', href: '/documents/' },
    ],
  },
]

export default function PennsylvaniaHealthResourcesPage() {
  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-10">
      <header className="mb-8 border-b-4 border-green-600 pb-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-green-800">
          Healthy Community Lifespaces
        </p>
        <h1 className="mt-1 text-gray-900">Pennsylvania Health Resources</h1>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {topics.map(({ title, icon: Icon, description, links }) => (
          <section
            key={title}
            className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-3 flex items-center gap-3">
              <Icon
                aria-hidden="true"
                className="size-11 shrink-0 rounded-full bg-green-50 p-2.5 text-green-800"
              />
              <h2 className="text-2xl! font-semibold! text-gray-900">{title}</h2>
            </div>
            <p className="mb-4 leading-relaxed text-gray-700">{description}</p>
            <ul className="mt-auto space-y-2">
              {links.map(({ label, href }) => {
                const external = href.startsWith('https://')
                const Arrow = external ? ArrowUpRight : ArrowRight
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      rel={external ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-2 rounded-sm py-1 font-semibold text-green-800! underline-offset-4 hover:text-green-950! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
                    >
                      {label}
                      <Arrow aria-hidden="true" className="size-4 shrink-0" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </article>
  )
}
