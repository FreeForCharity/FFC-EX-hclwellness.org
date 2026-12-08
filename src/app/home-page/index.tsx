import React from 'react'
import Link from 'next/link'
import MicromobilityToolkit from '@/components/MicromobilityToolkit'
import { TOOLKIT_SECTIONS } from '@/data/micromobility-toolkit'
import {
  BRINGING_SRTS_PAGE,
  BRINGING_SRTS_SLUG,
} from '@/data/micromobility-toolkit/bringing-srts-to-life'
import { assetPath } from '@/lib/assetPath'
import SiteContent from '@/components/SiteContent'
import { CONTEST_FEATURE_HEADING_ID, CONTEST_FEATURE_HTML } from './contestFeature'
import LegacyToolkitAnchorRedirect from './LegacyToolkitAnchorRedirect'
import OpenToolkitLink from './OpenToolkitLink'
import ToolkitCover from './ToolkitCover'

/**
 * Homepage, in the order HCL gave on 4 Dec 2026: the top photo of children
 * (with HCL's 5 Dec tagline on it and their one-sentence introduction below),
 * a short toolkit block (the student's cover, each of its six panels opening
 * that section's own page), the project's story,
 * feedback, Our Goal and acknowledgments, the Pennsylvania State Vegetable
 * Contest & Community Innovation feature, the Ruby Bridges StoryWalk and Join
 * the Conversation. The old homepage's About text is on /about-us/ and its
 * contest material on /contest/.
 */
// "Open the Toolkit" (OpenToolkitLink) goes to the toolkit cover further down this page.
const CONTEST_PATH = '/contest/'

// The children's photo at the top of the current public homepage, shown whole.
const TOP_PHOTO = '/wp-content/uploads/2026/04/image.jpeg'
const TOP_PHOTO_ALT = 'Children at an outdoor table filled with containers of fruit and vegetables.'
// HCL's words for on the photo and right below it (5 Dec 2026).
const TOP_PHOTO_TAGLINE = 'Safe streets, healthy eating, and thriving communities.'
const HCL_INTRO =
  'Healthy Community Lifespaces partners with students, schools, and communities to promote active transportation, healthy eating, gardens, and wellness initiatives that help people of all ages live healthier lives.'

// Ruby Bridges StoryWalk: a short item and a button to Bringing Safe Routes to School
// to Life. Its heading and first sentence come from that page's own data.
const RUBY = BRINGING_SRTS_PAGE.sections.find((s) => s.title.startsWith('Ruby Bridges'))
const RUBY_FIRST_SENTENCE = (() => {
  const block = RUBY?.blocks.find((b) => b.type === 'paragraph')
  if (!block || block.type !== 'paragraph') return ''
  const text =
    typeof block.text === 'string'
      ? block.text
      : block.text.map((part) => (typeof part === 'string' ? part : part.text)).join('')
  return text.split('. ')[0] + '.'
})()

const BTN =
  'inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-3 text-base font-bold no-underline!'
const PRIMARY = `${BTN} bg-green-700 text-white! hover:bg-green-800`
const SECONDARY = `${BTN} border-2 border-green-700 bg-white text-green-800! hover:bg-green-50`
// Phones: stacked, full width. 640 px and up: side by side.
const BUTTON_ROW = 'flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4'
const EACH = 'w-full sm:w-auto'

// HCL's public contact address, the same one the site's other email links use.
const FEEDBACK_HREF = 'mailto:healthycommunitylifespaces@gmail.com'

function FeedbackButton({ className = '' }: { className?: string }) {
  return (
    <a href={FEEDBACK_HREF} className={`${SECONDARY} ${className}`}>
      Provide Feedback
    </a>
  )
}

const H2 = 'text-3xl font-bold text-gray-900'
const P = 'mt-4 max-w-3xl text-lg text-gray-700'
const LIST = 'mt-3 list-disc space-y-1 pl-6 text-lg text-gray-700'
const RULE = <hr className="mx-auto my-12 max-w-5xl border-gray-200" />

const HomePage = () => (
  <article className="pb-16">
    <LegacyToolkitAnchorRedirect />
    <section aria-labelledby="hero-title" className="bg-green-50 pb-10">
      {/* The photo and its dark tagline band span the full page width. The tagline is
          text over the photo's lower edge (below the children's faces), and the photo
          itself is not cropped. */}
      <div className="relative w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, like the site's other images */}
        <img
          src={assetPath(TOP_PHOTO)}
          alt={TOP_PHOTO_ALT}
          width={780}
          height={351}
          className="block h-auto w-full"
        />
        <p className="absolute inset-x-0 bottom-0 bg-black/70 px-4 py-2 text-center text-base leading-snug font-bold text-balance text-white sm:px-6 sm:py-3 sm:text-2xl lg:text-3xl">
          {TOP_PHOTO_TAGLINE}
        </p>
      </div>
      <div className="mx-auto max-w-5xl px-4">
        <p className="mt-4 max-w-3xl text-lg text-gray-800">{HCL_INTRO}</p>
        <h1 id="hero-title" className="mt-8 text-4xl font-bold text-gray-900">
          Safe Routes to School &amp; Micromobility Safety Toolkit
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-gray-700">
          Evidence-based resources helping schools, families, and communities create safer,
          healthier environments for students.
        </p>
        <div className={`mt-6 ${BUTTON_ROW}`}>
          <OpenToolkitLink className={`${PRIMARY} ${EACH}`} />
          <FeedbackButton className={EACH} />
        </div>
      </div>
    </section>

    {/* Short toolkit block: the student's cover, each panel opening its section's page. */}
    <div className="px-4">
      <div className="mx-auto mt-10 max-w-5xl">
        <MicromobilityToolkit
          sections={TOOLKIT_SECTIONS}
          cover={<ToolkitCover sections={TOOLKIT_SECTIONS} className="mx-auto max-w-4xl" />}
        />
      </div>
    </div>

    {RULE}

    <div className="px-4">
      <section aria-labelledby="why" className="mx-auto max-w-5xl">
        <h2 id="why" className={H2}>
          Why This Project Matters
        </h2>
        <p className={P}>Healthy Community Lifespaces began with a student&rsquo;s question:</p>
        <blockquote className="mt-4 max-w-3xl border-l-4 border-green-600 pl-4 text-2xl font-semibold text-gray-900">
          &ldquo;Why can&rsquo;t I ride my bike to school?&rdquo;
        </blockquote>
        <p className={P}>
          That question led to research on Safe Routes to School, transportation safety, wellness
          policy, health equity, and micromobility. Today, students, educators, health
          professionals, and community partners are working together to provide accurate,
          evidence-based information and reduce transportation-related injuries.
        </p>
      </section>

      {RULE}

      <section aria-labelledby="feedback" className="mx-auto max-w-5xl">
        <h2 id="feedback" className={H2}>
          We Need Your Feedback
        </h2>
        <p className={P}>
          We are sharing this toolkit with educators, administrators, students, health
          professionals, and community partners and welcome:
        </p>
        <ul className={LIST}>
          <li>Feedback</li>
          <li>Resources</li>
          <li>Lesson plans</li>
          <li>Research</li>
          <li>Best practices</li>
          <li>Partnership opportunities</li>
        </ul>
        <p className={P}>
          <strong className="text-gray-900">Our Goal:</strong> Accurate information. Evidence-based
          practice. Safer students. Healthier communities.
        </p>

        <h2 id="acknowledgments" className={`${H2} mt-10`}>
          Acknowledgments
        </h2>
        <p className={P}>Special thanks to:</p>
        <ul className={LIST}>
          <li>
            Dr. Mary Justis and Jennette Ziemba, Misericordia University Public Health Program.
          </li>
          <li>Jeff Kazzee, Free for Charity.</li>
          <li>Lalitha Maddirevula, Student Board Member, Healthy Community Lifespaces.</li>
        </ul>
      </section>

      {RULE}

      <section aria-labelledby={CONTEST_FEATURE_HEADING_ID} className="mx-auto max-w-5xl">
        <SiteContent html={CONTEST_FEATURE_HTML} />
        <div className="mt-6">
          <Link href={CONTEST_PATH} className={`${PRIMARY} ${EACH}`}>
            Learn More About the Contest
          </Link>
        </div>
      </section>

      {RULE}

      {RUBY && (
        <section aria-labelledby="ruby-bridges" className="mx-auto max-w-5xl">
          <div>
            <h2 id="ruby-bridges" className="text-2xl font-bold text-gray-900">
              {RUBY.title}
            </h2>
            <p className="mt-3 max-w-xl text-lg text-gray-700">{RUBY_FIRST_SENTENCE}</p>
            <div className="mt-4">
              <Link
                href={`/${BRINGING_SRTS_SLUG}/`}
                className={`${SECONDARY.replace('whitespace-nowrap ', '')} w-full text-center sm:w-auto`}
              >
                {BRINGING_SRTS_PAGE.title}
              </Link>
            </div>
          </div>
        </section>
      )}

      {RUBY && RULE}

      <section aria-labelledby="join" className="mx-auto max-w-5xl">
        <h2 id="join" className={H2}>
          Join the Conversation
        </h2>
        <p className={P}>
          Together we can create safer routes, healthier communities, and more opportunities for
          students to flourish.
        </p>
        <div className={`mt-6 ${BUTTON_ROW}`}>
          <OpenToolkitLink className={`${PRIMARY} ${EACH}`} />
          <FeedbackButton className={EACH} />
          <Link href={CONTEST_PATH} className={`${SECONDARY} ${EACH}`}>
            State Vegetable Contest
          </Link>
        </div>
      </section>
    </div>
  </article>
)

export default HomePage
