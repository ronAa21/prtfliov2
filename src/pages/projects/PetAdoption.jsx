import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, House } from '@phosphor-icons/react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function PetAdoption() {
  // Scroll animation refs
  const [heroImageRef, heroImageVisible] = useScrollAnimation();
  const [originRef, originVisible] = useScrollAnimation();
  const [builtRef, builtVisible] = useScrollAnimation();
  const [mlRef, mlVisible] = useScrollAnimation();
  const [archRef, archVisible] = useScrollAnimation();
  const [challengesRef, challengesVisible] = useScrollAnimation();
  const [evalRef, evalVisible] = useScrollAnimation();
  const [limitationsRef, limitationsVisible] = useScrollAnimation();
  const [learnedRef, learnedVisible] = useScrollAnimation();
  const [outcomeRef, outcomeVisible] = useScrollAnimation();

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
            Pet Adoption Recommender
          </h1>
          <p className="text-xl text-light-primary/70">
            A learning project for hands-on ML workflow experience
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
              src="/pet-society/image.png"
              alt="Pet Adoption Recommender Demo"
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
                Like my decision app, this project didn't start from a validated real-world problem — it was a deliberate choice to get hands-on experience with machine learning, specifically a recommendation-style problem. I'm stating that plainly rather than dressing it up as solving a real adoption-matching need, because it wasn't built for or tested by real shelters or adopters.
              </p>
              <p>
                <strong className="text-light-primary">The goal was concrete:</strong> build something where a user answers a short preference test, and the system recommends a pet based on how closely the user's answers match a pet's attributes — using an actual ML technique rather than hardcoded if/else logic.
              </p>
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
                A website where a user takes a <strong className="text-teal-400">5-question preference test</strong> (3 multiple-choice options per question — e.g., activity level, tolerance for shedding, living situation) and receives a recommended pet in return, pulled from a dataset of 30+ mock pet profiles I created myself for this project.
              </p>
              
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-xl mb-3 text-teal-400">Current Scope</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">✓</span>
                    <span>5-question preference test with recommendation engine</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">✓</span>
                    <span>Like/reject functionality with user history tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-light-primary/40">✗</span>
                    <span className="text-light-primary/40">No admin panel or real pet data integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-light-primary/40">✗</span>
                    <span className="text-light-primary/40">Likes/rejects stored but don't influence recommendations yet</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* The ML Approach */}
          <div 
            ref={mlRef}
            className={`transition-all duration-1000 ${
              mlVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">The ML Approach</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                I used <strong className="text-teal-400">unsupervised nearest-neighbor matching</strong> via scikit-learn's NearestNeighbors, and it's important to be precise about what that means here:
              </p>
              
              <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6 mb-4">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">How It Works</h3>
                <ol className="space-y-3 list-decimal list-inside">
                  <li>The user's preference-test answers are converted into a vector</li>
                  <li>Each mock pet has a corresponding attribute vector (e.g., "low shedding" score, "energy level" score)</li>
                  <li>The model computes distance between vectors and returns the closest match(es)</li>
                </ol>
              </div>

              <div className="bg-dark-secondary/50 border-l-4 border-teal-500 p-6 rounded-r-xl">
                <p className="text-sm mb-2 font-semibold text-teal-400">Important Distinction</p>
                <p>
                  This is <strong>not</strong> a trained classifier predicting a learned "correct" label — there's no labeled dataset of "this user profile should match this pet" to train on, and I didn't build one. It's a direct distance comparison, which was the right call given that no such labeled data exists.
                </p>
              </div>

              <p className="pt-4">
                <strong className="text-light-primary">Feature-scoring logic:</strong> How each user answer maps to pet attribute weights (e.g., someone who doesn't mind pet fur scores compatible with lower-grooming-need pets) was AI-assisted rather than something I derived myself from domain research. I can walk through and justify the mappings I've tested, but I'm not claiming this scoring system reflects real animal-behavior or adoption-matching expertise — it reflects a mock exercise for practicing the ML pipeline.
              </p>
            </div>
          </div>

          {/* Architecture */}
          <div 
            ref={archRef}
            className={`transition-all duration-1000 ${
              archVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Architecture</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4 mb-6">
              <p>
                This project involved coordinating <strong className="text-teal-400">three separately deployed pieces</strong>, which was new for me:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold mb-3 text-teal-400">Frontend</h3>
                <ul className="space-y-2 text-light-primary/70 text-sm">
                  <li>React</li>
                  <li>Preference test UI</li>
                  <li>Results display</li>
                  <li>Like/reject interface</li>
                </ul>
              </div>
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold mb-3 text-teal-400">Backend (Node.js)</h3>
                <ul className="space-y-2 text-light-primary/70 text-sm">
                  <li>Express server</li>
                  <li>User profile management</li>
                  <li>Like/reject history</li>
                  <li>Calls ML service via HTTP</li>
                </ul>
              </div>
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold mb-3 text-teal-400">ML Service (Python)</h3>
                <ul className="space-y-2 text-light-primary/70 text-sm">
                  <li>Flask API</li>
                  <li>scikit-learn model</li>
                  <li>Nearest-neighbor matching</li>
                  <li>Isolated from main backend</li>
                </ul>
              </div>
            </div>

            <div className="bg-dark-secondary rounded-xl border border-light-primary/10 overflow-hidden p-8 mb-4">
              <img 
                src="/pet-society/pet_adoption_architecture.svg"
                alt="Pet Adoption System Architecture"
                className="w-full h-auto"
              />
            </div>

            <p className="text-light-primary/70 leading-relaxed">
              Wrapping the Python model in a small Flask API and calling it from Node, instead of forcing everything into one language, turned out to be the right pattern — it kept the ML logic isolated and testable on its own, separate from the rest of the application.
            </p>
          </div>

          {/* Challenges */}
          <div 
            ref={challengesRef}
            className={`transition-all duration-1000 ${
              challengesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Challenges</h2>
            <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
              <h3 className="font-poppins font-semibold text-xl mb-3 text-teal-400">Connecting Python and Node for the First Time</h3>
              <p className="text-light-primary/70 leading-relaxed mb-4">
                This was the main technical hurdle. Getting the Node backend to correctly call the Flask service (matching routes/ports, handling the request/response cycle between two separate servers) took real trial and error, since I hadn't built a multi-language service architecture before.
              </p>
              <p className="text-light-primary/70 leading-relaxed">
                Once the Flask API was correctly exposed and the Node backend was pointed at the right route, the integration worked reliably.
              </p>
            </div>
          </div>

          {/* Evaluation */}
          <div 
            ref={evalRef}
            className={`transition-all duration-1000 ${
              evalVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Evaluation — An Honest Account</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                I tested the recommender with a handful of manual spot-checks — trying different combinations of answers and checking whether the resulting pet recommendation felt sensible. Some results were clearly reasonable (e.g., answering "doesn't mind pet fur" plus "enjoys long walks" and working from home returned a dog, which tracks with the scoring logic). Others didn't feel as sensible.
              </p>
              
              <div className="bg-dark-secondary/50 border-l-4 border-orange-500 p-6 rounded-r-xl">
                <p className="text-sm mb-2 font-semibold text-orange-400">Being Direct</p>
                <p>
                  This was <strong>informal spot-checking</strong>, not systematic validation. With only 5 questions (3 choices each) and a 30+ item mock dataset, the input space is small and the model hasn't been rigorously tested across all possible answer combinations. I don't have an accuracy metric, and I'm not claiming reliability I haven't measured.
                </p>
              </div>
            </div>
          </div>

          {/* Known Limitations */}
          <div 
            ref={limitationsRef}
            className={`transition-all duration-1000 ${
              limitationsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Known Limitations</h2>
            <div className="space-y-3">
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-4 flex items-start gap-3">
                <span className="text-orange-400 mt-1">⚠</span>
                <div>
                  <p className="font-semibold text-light-primary mb-1">Mock data only</p>
                  <p className="text-light-primary/70 text-sm">Pet dataset was manually created for this project, not sourced from a real shelter</p>
                </div>
              </div>
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-4 flex items-start gap-3">
                <span className="text-orange-400 mt-1">⚠</span>
                <div>
                  <p className="font-semibold text-light-primary mb-1">No systematic accuracy testing</p>
                  <p className="text-light-primary/70 text-sm">Only informal spot-checks with mixed results</p>
                </div>
              </div>
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-4 flex items-start gap-3">
                <span className="text-orange-400 mt-1">⚠</span>
                <div>
                  <p className="font-semibold text-light-primary mb-1">AI-assisted scoring logic</p>
                  <p className="text-light-primary/70 text-sm">Not derived from personal domain research — defensible for tested examples, but not validated as a whole</p>
                </div>
              </div>
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-4 flex items-start gap-3">
                <span className="text-orange-400 mt-1">⚠</span>
                <div>
                  <p className="font-semibold text-light-primary mb-1">User-side functionality only</p>
                  <p className="text-light-primary/70 text-sm">No admin tools, no way to expand pet dataset, likes/rejects don't influence recommendations yet</p>
                </div>
              </div>
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-4 flex items-start gap-3">
                <span className="text-orange-400 mt-1">⚠</span>
                <div>
                  <p className="font-semibold text-light-primary mb-1">Demo deployment only</p>
                  <p className="text-light-primary/70 text-sm">Used by me for testing, not by real users or shelters</p>
                </div>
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
              <p>
                This project gave me practical experience with two things I hadn't done before:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">ML Implementation</h3>
                  <p className="text-sm">
                    Implementing a basic ML recommendation approach (nearest-neighbor distance matching) end-to-end, from feature vectors to actual recommendations.
                  </p>
                </div>
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Multi-Service Architecture</h3>
                  <p className="text-sm">
                    Deploying a system made of multiple independently running services — frontend, backend, and a separate ML API — rather than one monolithic app.
                  </p>
                </div>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6 mt-6">
                <p className="text-light-primary leading-relaxed">
                  <strong className="text-teal-400">Key Pattern Learned:</strong> Wrapping a Python model in a Flask API and calling it from a Node backend is a pattern I can now reuse anywhere I need ML logic inside a JS-based application, without forcing the whole stack into one language.
                </p>
              </div>
            </div>
          </div>

          {/* Outcome */}
          <div 
            ref={outcomeRef}
            className={`transition-all duration-1000 ${
              outcomeVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Outcome</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                The app is deployed and functional as a demo, covering the full flow from preference test to recommendation to a basic like/reject profile history.
              </p>
              
              <div className="bg-dark-secondary/50 border-l-4 border-teal-500 p-6 rounded-r-xl">
                <p>
                  It has <strong>not been used by real users</strong> or tested against real adoption scenarios — the value of this project is the ML and multi-service architecture experience it provided, not a validated product.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">3</div>
                  <div className="text-sm">Separate deployed services</div>
                </div>
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">30+</div>
                  <div className="text-sm">Mock pet profiles created</div>
                </div>
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">5Q</div>
                  <div className="text-sm">Preference test questions</div>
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
              href="https://pet-adoption-recommender.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-teal-500 text-dark-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95 glass-hover"
            >
              View Live Demo
              <ArrowRight size={20} weight="bold" />
            </a>
            <a
              href="https://github.com/ronAa21/Pet-Adoption"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-teal-500/30 text-teal-400 px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-500/10 transition-all glass-hover"
            >
              View GitHub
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
