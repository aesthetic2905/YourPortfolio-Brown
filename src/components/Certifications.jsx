import { useFadeIn } from '../hooks/useFadeIn'
import SectionHeading from './SectionHeading'

const certifications = [
  {
    number: '01.',
    title: 'AI DATA ANNOTATION SKILL ASSESSMENT',
    subtitle: 'Accurate Data Annotator',
    detail: '15 / 15 · Excellent Annotation Potential',
    image: '/cert1.png',
    accent: 'border-t-accent-pink',
  },
  {
    number: '02.',
    title: 'YUVA AI FOR ALL',
    subtitle: 'Certificate of Participation',
    detail: 'IndiaAI · nasscom FutureSkills Prime',
    image: '/cert2.png',
    accent: 'border-t-accent-green',
  },
]

function Certifications() {
  const { ref, isVisible } = useFadeIn()

  return (
    <section
      id="certifications"
      ref={ref}
      className={`py-20 px-6 bg-surface/40 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading centered>Certifications &amp; Assessments</SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert) => (
            <div key={cert.number} className={`cert-card border-t-2 ${cert.accent}`}>
              <p className="text-accent-pink text-sm font-medium mb-3">{cert.number}</p>
              <p className="font-bold text-text-light text-sm tracking-wide mb-2">
                {cert.title}
              </p>
              <p className="text-text-light text-sm mb-1">{cert.subtitle}</p>
              <p className="text-text-muted text-sm mb-6">{cert.detail}</p>
              <div className="w-full aspect-[4/3] rounded-lg overflow-hidden border border-white/5">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="w-full h-full object-contain bg-background/40"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications