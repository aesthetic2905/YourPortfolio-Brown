import { useFadeIn } from '../hooks/useFadeIn'
import SectionHeading from './SectionHeading'

const columns = [
  {
    title: 'AI Annotation & Evaluation',
    items: [
      'Image & Object Annotation',
      'NER / Entity Recognition',
      'Sentiment Analysis',
      'Emotion Classification',
      'Intent Classification',
      'Toxicity & Safety Evaluation',
      'Bias Evaluation',
      'Hallucination Detection',
      'Comparative LLM Response Evaluation',
      'QA / Annotation Review',
      'Search Evaluation',
    ],
  },
  {
    title: 'Professional Skills',
    items: [
      'Attention to Detail',
      'Contextual Reasoning',
      'Critical Thinking',
      'Analytical Thinking',
      'Accuracy & Consistency',
      'Guideline Adherence',
      'Objective Evaluation',
      'Quality Assurance',
    ],
  },
  {
    title: 'My Evaluation Approach',
    flow: [
      'Understand',
      'Interpret Context',
      'Apply Guidelines',
      'Evaluate',
      'Check Edge Cases',
      'Review',
    ],
  },
]

function Skills() {
  const { ref, isVisible } = useFadeIn()

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-20 px-6 bg-surface/40 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading centered>Skills &amp; Methodology</SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0 md:rounded-2xl md:overflow-hidden md:border md:border-white/5 md:shadow-card">
          {columns.map((col, colIndex) => (
            <div
              key={col.title}
              className={`rounded-2xl md:rounded-none p-6 md:p-8 bg-surface/60 border border-white/5 md:border-0 transition-colors hover:bg-surface/80 ${
                colIndex < columns.length - 1 ? 'md:border-r md:border-white/5' : ''
              }`}
            >
              <h3 className="font-bold text-accent-pink text-sm mb-6 pb-3 border-b border-accent-pink/15">
                {col.title}
              </h3>

              {col.items ? (
                <ul className="flex flex-col space-y-3">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="skill-pill block w-full text-text-muted text-sm leading-snug"
                    >
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-green/70 mr-2 align-middle" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-center gap-1.5 py-2">
                  {col.flow.map((step, index) => (
                    <div key={step} className="flex flex-col items-center w-full">
                      <span className="flow-step flex items-center justify-center w-40 py-2.5 px-3 text-center text-sm leading-snug">
                        {step}
                      </span>
                      {index < col.flow.length - 1 && (
                        <span className="text-accent-pink/60 my-1 text-base" aria-hidden="true">
                          ↓
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills