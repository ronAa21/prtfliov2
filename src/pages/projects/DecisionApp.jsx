import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, House } from '@phosphor-icons/react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function DecisionApp() {
  // Scroll animation refs
  const [heroImageRef, heroImageVisible] = useScrollAnimation();
  const [originRef, originVisible] = useScrollAnimation();
  const [builtRef, builtVisible] = useScrollAnimation();
  const [archRef, archVisible] = useScrollAnimation();
  const [challengesRef, challengesVisible] = useScrollAnimation();
  const [evidenceRef, evidenceVisible] = useScrollAnimation();
  const [learnedRef, learnedVisible] = useScrollAnimation();
  const [summaryRef, summaryVisible] = useScrollAnimation();

  return (
    <div>
      {/* Floating Home Button */}
      <Link
        to="/"
        className="fixed top-6 left-6 z-[9999] w-12 h-12 bg-dark-secondary border border-teal-500/30 rounded-full flex items-center justify-center text-teal-400 hover:bg-teal-500/10 hover:border-teal-500 hover:scale-110 transition-all glass-hover group"
        aria-label="Go to Home"
      >
        <House size={24} weight="duotone" className="group-hover:scale-110 transition-transform" />
      </Link>

      <section className="py-12 bg-dark-secondary/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-teal-400 hover:underline mb-8"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
          
          <h1 className="text-5xl md:text-6xl font-poppins font-bold mb-4">
            Weighted Decision App
          </h1>
          <p className="text-xl text-light-primary/70">
            A backend-architecture learning project for practicing proper separation of concerns
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            ref={heroImageRef}
            className={`aspect-video bg-dark-secondary rounded-2xl border border-light-primary/10 overflow-hidden mb-12 transition-all duration-1000 ${
              heroImageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <img 
              src="/projects/decision-app.png"
              alt="Weighted Decision App"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Origin and Goal */}
          <div 
            ref={originRef}
            className={`transition-all duration-1000 ${
              originVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Origin and Goal</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                Unlike my tailoring order tracker, this project didn't start from a real-world problem someone brought to me. I was looking for a project idea to practice a specific technical skill — <strong className="text-teal-400">structuring a backend properly</strong> instead of writing everything into one large file — and landed on a decision-scoring concept.
              </p>
              
              <div className="bg-dark-secondary/50 border-l-4 border-teal-500 p-6 rounded-r-xl">
                <p className="text-sm mb-2 font-semibold text-teal-400">Being Honest About Purpose</p>
                <p>
                  The <strong>goal of this project was architectural</strong>, not a business problem. The "who is this for" here is honestly closer to "myself, as a way to practice backend design patterns" than a validated external user. What makes it worth including in a portfolio isn't the idea — it's what I built and learned architecting it.
                </p>
              </div>
            </div>
          </div>

          {/* What I Built */}
          <div 
            ref={builtRef}
            className={`transition-all duration-1000 ${
              builtVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">What I Built</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                A full-stack app for making decisions using a <strong className="text-teal-400">weighted, multi-criteria scoring system:</strong>
              </p>
              
              <div className="space-y-4">
                <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-teal-400">1</span>
                    <div>
                      <h3 className="font-poppins font-semibold text-lg mb-2 text-light-primary">Decisions</h3>
                      <p className="text-sm">A user creates a decision with a title (e.g., "Which car should I buy?")</p>
                    </div>
                  </div>
                </div>

                <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-teal-400">2</span>
                    <div>
                      <h3 className="font-poppins font-semibold text-lg mb-2 text-light-primary">Criteria</h3>
                      <p className="text-sm mb-2">The user defines the factors that matter for that decision (e.g., Price, Fuel Efficiency, Safety) and assigns each one a weight (1–10, higher = more important).</p>
                      <p className="text-sm text-teal-400">Critically, criteria and weights are <strong>user-defined per decision</strong>, not fixed categories.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-teal-400">3</span>
                    <div>
                      <h3 className="font-poppins font-semibold text-lg mb-2 text-light-primary">Options</h3>
                      <p className="text-sm">The user adds the choices being compared (e.g., specific car models) and scores each option against every criterion (1–10)</p>
                    </div>
                  </div>
                </div>

                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl font-bold text-teal-400">4</span>
                    <div>
                      <h3 className="font-poppins font-semibold text-lg mb-2 text-light-primary">Result</h3>
                      <p className="text-sm mb-3">The app calculates each option's total score as:</p>
                      <div className="bg-dark-primary p-4 rounded-lg font-mono text-sm text-teal-400">
                        Total Score = Σ (Criterion Weight × Criterion Score)
                      </div>
                      <p className="text-sm mt-3">The option with the highest total is suggested as the winner.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6 mt-6">
                <h3 className="font-poppins font-semibold mb-3 text-teal-400">Design Choice: User-Defined vs. Fixed Categories</h3>
                <p className="text-sm leading-relaxed">
                  I chose to let users define their own criteria and weights instead of hardcoding fixed categories (like a generic "want vs. need" score) because a fixed formula can't capture what actually matters for different kinds of decisions — fuel efficiency doesn't map cleanly onto "want" or "need" for a car purchase, for example. A flexible, user-defined system generalizes to any decision instead of forcing every choice into the same two buckets.
                </p>
              </div>
            </div>
          </div>

          {/* Architecture: The Real Focus */}
          <div 
            ref={archRef}
            className={`transition-all duration-1000 ${
              archVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Architecture: The Real Focus of This Project</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                This project is where I moved beyond basic MVC into a <strong className="text-teal-400">layered backend structure:</strong>
              </p>
              
              <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6 mb-6">
                <div className="font-mono text-center text-lg mb-6 text-teal-400">
                  Routes → Controllers → Services → Models → Database
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-teal-400 font-bold min-w-[120px]">Routes</span>
                    <p className="text-sm">Map incoming requests to the right controller</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-teal-400 font-bold min-w-[120px]">Controllers</span>
                    <p className="text-sm">Handle request/response only — receive input (e.g., <code className="text-teal-400 bg-dark-primary px-2 py-1 rounded text-xs">req.body</code>) and pass it along, without containing business logic themselves</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-teal-400 font-bold min-w-[120px]">Services</span>
                    <p className="text-sm">Own the actual logic — this is where the weighted scoring calculation lives, separate from both the HTTP layer and the database layer</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-teal-400 font-bold min-w-[120px]">Models</span>
                    <p className="text-sm">Responsible only for talking to the database — no business logic, no request handling</p>
                  </div>
                </div>
              </div>

              <div className="bg-dark-secondary/50 border-l-4 border-teal-500 p-6 rounded-r-xl">
                <p className="text-sm mb-2 font-semibold text-teal-400">Why This Mattered</p>
                <p className="mb-3">
                  This was a direct response to a problem I hit on my previous project (the tailoring order tracker), where the entire backend lived in a single, long, crowded file. Separating these concerns means:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">→</span>
                    <span>Each file has one job</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">→</span>
                    <span>Bugs are easier to isolate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">→</span>
                    <span>The scoring logic doesn't have to be untangled from database queries or HTTP handling to be tested or changed</span>
                  </li>
                </ul>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6 mt-6">
                <p className="text-light-primary leading-relaxed">
                  <strong className="text-teal-400">This pattern stuck:</strong> I now use controller/service/model separation as my default backend structure on every project since, not just this one.
                </p>
              </div>
            </div>
          </div>

          {/* Challenges and Design Tradeoffs */}
          <div 
            ref={challengesRef}
            className={`transition-all duration-1000 ${
              challengesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Challenges and Design Tradeoffs</h2>
            <div className="space-y-4">
              
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">No Forced Weighting Budget</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed mb-3">
                  Weights and scores are each capped individually at 10, but there's no constraint forcing the <em>total</em> weight across criteria to sum to a fixed budget. In practice, this means a user could rate every criterion a 10, which flattens the weighting and defeats the point of prioritizing one factor over another.
                </p>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  If I revisited this, I'd consider normalizing weights (e.g., forcing them to sum to 100, so increasing one criterion's importance means decreasing another's) to force genuine tradeoffs rather than allowing every factor to be "maximally important."
                </p>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Feature Scope is Intentionally Minimal</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  The app currently supports basic CRUD for decisions, criteria, and options, and the weighted-scoring calculation — but nothing beyond that. There's no ability to edit criteria after a decision is created, no way to revisit or compare past decisions, and no visual breakdown of <em>why</em> an option won beyond the raw numbers. It's functional, not polished.
                </p>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-orange-400">Not Deployed</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  The app currently runs locally only; it hasn't been deployed for outside use or testing.
                </p>
              </div>

            </div>
          </div>

          {/* Evidence It Works */}
          <div 
            ref={evidenceRef}
            className={`transition-all duration-1000 ${
              evidenceVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Evidence It Works</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                <p className="leading-relaxed mb-3">
                  I used the app myself on a real decision with genuine personal stakes — not a demo scenario. I defined the criteria that actually mattered to me, scored the options honestly, and let the weighted result inform my choice rather than second-guessing it.
                </p>
                <p className="leading-relaxed">
                  Seeing the decision broken into explicit, weighted factors — instead of going back and forth in my head — made the choice noticeably clearer. That's a <strong className="text-teal-400">small sample size</strong> (one use case, one user: me), but it's real usage, not a hypothetical.
                </p>
              </div>
            </div>
          </div>

          {/* What I Learned */}
          <div 
            ref={learnedRef}
            className={`transition-all duration-1000 ${
              learnedVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">What I Learned</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <p className="leading-relaxed mb-4">
                  The real value of this project wasn't the decision-scoring concept — it was the <strong className="text-teal-400">architectural discipline</strong>. Splitting responsibilities across routes, controllers, services, and models forced me to think about <em>where logic belongs</em> instead of just making code work.
                </p>
                <p className="leading-relaxed">
                  That distinction has carried into every project I've built since: I now default to this layered structure rather than writing backend logic into a single file, which was exactly the problem this project set out to fix.
                </p>
              </div>
            </div>
          </div>

          {/* Honest Summary */}
          <div 
            ref={summaryRef}
            className={`transition-all duration-1000 ${
              summaryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Honest Summary</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                This is a <strong className="text-teal-400">learning-focused project</strong>, not a problem-solving one, and I'm presenting it that way rather than manufacturing a business case it doesn't have.
              </p>
              
              <div className="bg-dark-secondary/50 border-l-4 border-teal-500 p-6 rounded-r-xl">
                <p className="mb-3">
                  Its value in a portfolio is demonstrating <strong>backend architecture discipline</strong>:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">✓</span>
                    <span>Clean separation of concerns</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">✓</span>
                    <span>A defensible design decision (user-defined weighting over fixed categories)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">✓</span>
                    <span>The ability to recognize and fix a structural weakness from an earlier project</span>
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">5</div>
                  <div className="text-sm">Layers of separation</div>
                </div>
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">User</div>
                  <div className="text-sm">Defined criteria & weights</div>
                </div>
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">Real</div>
                  <div className="text-sm">Personal usage tested</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-dark-secondary/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://github.com/ronAa21/Decision-app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-teal-500 text-dark-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95 glass-hover"
            >
              View Source Code
              <ArrowRight size={20} weight="bold" />
            </a>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-teal-500/30 text-teal-400 px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-500/10 transition-all glass-hover"
            >
              <ArrowLeft size={20} weight="bold" />
              Back to Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
