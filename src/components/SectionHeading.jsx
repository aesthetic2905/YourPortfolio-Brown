export default function SectionHeading({ children, centered = false }) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      <h2 className="font-serif text-3xl md:text-4xl text-text-light">{children}</h2>
      <span
        className={`section-heading-line w-20 ${centered ? 'mx-auto' : ''}`}
      />
    </div>
  )
}
