import { GraduationCap, BookOpen } from 'lucide-react'
import { useFadeIn } from '../hooks/useFadeIn'
import SectionHeading from './SectionHeading'

const education = [
  {
    icon: GraduationCap,
    accent: 'education-card-accent-pink',
    badge: 'In Progress',
    badgeColor: 'bg-accent-pink/15 text-accent-pink border-accent-pink/30',
    degree: 'Bachelor of Management Studies (BMS)',
    institution: 'Deen Dayal Upadhyaya College, University of Delhi',
    period: 'Enrolled | 2026',
  },
  {
    icon: BookOpen,
    accent: 'education-card-accent-green',
    badge: 'Completed',
    badgeColor: 'bg-accent-green/15 text-accent-green border-accent-green/30',
    degree: 'Class 12 (Senior Secondary) · Commerce',
    institution: 'Delhi Public School, Dwarka, New Delhi',
    period: 'Completed | 2023',
  },
]

function About() {
  const { ref, isVisible } = useFadeIn()

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 px-6 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading>About Me</SectionHeading>

        <div className="profile-card mb-12">
          <p className="text-accent-pink italic text-sm tracking-widest uppercase mb-5">
            PROFILE
          </p>
          <div className="space-y-5 text-text-muted leading-relaxed relative z-10">
            <p>
              Hi, I&apos;m Your Name. I&apos;m a curious and detail-oriented person who enjoys
              understanding why things work the way they do. I naturally pay attention to small
              inconsistencies, context, wording, and patterns, and I genuinely enjoy tasks that
              require careful observation and judgment.
            </p>
            <p>
              I&apos;m currently building my skills in AI data annotation and LLM evaluation through
              self-directed projects, while preparing for SSC CGL and pursuing further studies in
              public administration. My interest in AI comes from the human side of it: evaluating,
              improving, and making AI outputs more accurate, useful, safe, and reliable.
            </p>
            <p>
              I value accuracy, consistency, curiosity, and continuous learning, and I enjoy
              challenging myself with problems where there isn&apos;t always an obvious answer.
            </p>
          </div>
        </div>

        <p className="text-accent-pink italic text-sm tracking-widest uppercase mb-6">
          EDUCATION
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.degree} className={`education-card ${item.accent}`}>
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-background/60 border border-white/5 text-accent-pink">
                      <Icon size={18} />
                    </div>
                    <span
                      className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="font-bold text-text-light mb-2 leading-snug">{item.degree}</p>
                  <p className="text-text-muted text-sm mb-3 leading-relaxed">{item.institution}</p>
                  <p className="text-accent-pink/80 text-sm font-medium">{item.period}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
