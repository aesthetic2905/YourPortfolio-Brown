import { Mail, MapPin } from 'lucide-react'
import { useFadeIn } from '../hooks/useFadeIn'
import SectionHeading from './SectionHeading'

function LinkedInIcon({ size = 18, className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

const contactLinks = [
  {
    icon: Mail,
    label: 'officialYour Name@gmail.com',
    href: 'mailto:officialYour Name@gmail.com',
  },
  {
    icon: LinkedInIcon,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/Your Name/',
  },
  {
    icon: MapPin,
    label: 'New Delhi, India',
    href: 'https://www.google.com/maps/place/New+Delhi,+India',
  },
]

function Contact() {
  const { ref, isVisible } = useFadeIn()

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 px-6 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading>Get in touch</SectionHeading>

        <div className="profile-card mb-10">
          <p className="font-bold text-text-light text-lg mb-4 relative z-10">
            I&apos;m always curious about what&apos;s behind the output.
          </p>
          <p className="text-text-muted leading-relaxed mb-4 relative z-10">
            From evaluating AI responses to spotting the smallest inconsistencies, I enjoy work
            that makes me think, question, and look closer.
          </p>
          <p className="text-text-light mb-2 relative z-10">
            Have an opportunity worth exploring?
          </p>
          <p className="text-accent-pink italic relative z-10">Let&apos;s connect.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
          {contactLinks.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="contact-chip group"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent-pink/10 text-accent-pink shrink-0 transition-colors group-hover:bg-accent-pink/20">
                <Icon size={16} />
              </span>
              <span className="text-xs sm:text-sm leading-snug group-hover:underline">{label}</span>
            </a>
          ))}
        </div>

        <footer className="text-center border-t border-white/5 pt-10">
          <p className="font-serif italic text-text-muted text-lg">Thank you.</p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
