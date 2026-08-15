import { useFadeIn } from "../hooks/useFadeIn";

const tags = ["LLM Evaluation", "Image Annotation", "NLP", "Search", "QA"];

function Hero() {
  const { ref, isVisible } = useFadeIn();

  return (
    <section
      id="hero"
      ref={ref}
      className={`relative py-20 px-6 overflow-hidden transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* ambient glow */}
      <div
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent-pink/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-green/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative">
        <p className="text-right text-sm tracking-[0.35em] text-text-light/80 uppercase mb-10 md:mb-16">
          Your Name
        </p>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">
          {/* Portrait */}
          <div className="w-full max-w-xs md:w-2/5 shrink-0 group">
            <div className="relative">
              <div
                className="absolute -inset-1 rounded-xl bg-gradient-to-br from-accent-pink/30 to-accent-green/20 blur-sm opacity-60 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />
              <div className="relative aspect-[3/4] rounded-xl border-4 border-accent-pink bg-surface overflow-hidden shadow-glow transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  src="/pfp.png"
                  alt="Your Name"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 md:pt-8 text-center md:text-left">
            <div className="mb-6">
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-text-light leading-none">
                My
              </h1>
              <div className="flex items-center gap-4 mt-1 justify-center md:justify-start">
                <span className="block w-12 md:w-20 h-px bg-gradient-to-r from-accent-pink to-accent-pink/30 shrink-0" />
                <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-text-light leading-none">
                  Portfolio
                </h1>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-text-light mb-3">
              AI Data Annotation &amp; Evaluation
            </p>
            <p className="text-text-muted text-sm md:text-base mb-6">
              LLM Evaluation · Image Annotation · NLP · Search · QA
            </p>

            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
