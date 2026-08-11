import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, House } from '@phosphor-icons/react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function TailoringTracker() {
  // Scroll animation refs
  const [heroImageRef, heroImageVisible] = useScrollAnimation();
  const [problemRef, problemVisible] = useScrollAnimation();
  const [whoRef, whoVisible] = useScrollAnimation();
  const [builtRef, builtVisible] = useScrollAnimation();
  const [decisionsRef, decisionsVisible] = useScrollAnimation();
  const [screenshotsRef, screenshotsVisible] = useScrollAnimation();
  const [challengesRef, challengesVisible] = useScrollAnimation();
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
            Tailoring Order Tracker
          </h1>
          <p className="text-xl text-light-primary/70">
            A full-stack order management system built to fix a real, recurring problem in my family's tailoring business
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
              src="/tailoring-tracker/hero.png"
              alt="Tailoring Tracker Hero"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* The Problem */}
          <div 
            ref={problemRef}
            className={`transition-all duration-1000 ${
              problemVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">The Problem</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                My family runs a small tailoring shop. Order tracking, customer records, and cash flow were all handled manually — a notebook for customer measurements and orders, and mental math (or a calculator) for change and expenses at the register.
              </p>
              
              <p>This created <strong className="text-light-primary">two concrete, recurring issues:</strong></p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                  <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">1. Money Discrepancies</h3>
                  <p className="text-sm">
                    Because change and daily totals were calculated by hand, small errors crept in regularly — sometimes a peso, sometimes a hundred. Not catastrophic on any single day, but consistent enough to matter over time, especially since the person handling money varied — me, my parents, or a relative, depending on who was on shift.
                  </p>
                </div>
                <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                  <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">2. Repetitive Customer Data Entry</h3>
                  <p className="text-sm">
                    Returning customers had their measurements and order history written in a notebook. Every time they came back, staff had to search through it or, often, just rewrite their info from scratch. It wasn't costing us customers, but it was a consistent, avoidable hassle.
                  </p>
                </div>
              </div>

              <div className="bg-dark-secondary/50 border-l-4 border-teal-500 p-6 rounded-r-xl">
                <p>
                  There was <strong>no single moment of crisis</strong> — no lost customer, no dramatic loss. It was friction: small errors and repeated manual work that added up, and that a basic system could reasonably eliminate.
                </p>
              </div>
            </div>
          </div>

          {/* Who This Was For */}
          <div 
            ref={whoRef}
            className={`transition-all duration-1000 ${
              whoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Who This Was For</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4">
              <p>
                The direct users are my family members who run the shop, in two roles:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Manager Side</h3>
                  <p className="text-sm">
                    Whoever is handling orders and money that day (parent, relative, or me)
                  </p>
                </div>
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Customer Side</h3>
                  <p className="text-sm">
                    Shop customers, particularly returning ones, checking on order status without needing to call or visit in person
                  </p>
                </div>
              </div>

              <p className="pt-4">
                Because staffing on the manager side rotates between multiple people, the problem wasn't really about any one person's carelessness — it was about <strong className="text-light-primary">the shop not having a consistent system</strong> regardless of who was working.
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
                A full-stack web application with <strong className="text-teal-400">two distinct interfaces:</strong>
              </p>
              
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6 mb-4">
                <h3 className="font-poppins font-semibold text-xl mb-4 text-teal-400">Manager Side</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 mt-1">→</span>
                    <span><strong>Customer directory with search</strong> — click a customer to see their measurements and order history instantly, instead of flipping through a notebook</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 mt-1">→</span>
                    <span><strong>Order creation</strong> supporting three garment types (short sleeve, long sleeve, pants), each with a different set of measurement fields</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 mt-1">→</span>
                    <span><strong>Cash flow section</strong> for tracking income and expenses, with calculations (totals, running balance) automated instead of done by hand</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 mt-1">→</span>
                    <span><strong>Live messaging inbox</strong> to respond to customer order-status questions in real time</span>
                  </li>
                </ul>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-xl mb-4 text-teal-400">Customer Side</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 mt-1">→</span>
                    <span><strong>Login to view</strong> their own order status and measurement history</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400 mt-1">→</span>
                    <span><strong>Messaging feature</strong> to ask the shop about order status directly, without a phone call</span>
                  </li>
                </ul>
              </div>

              <div className="bg-dark-secondary/50 border-l-4 border-teal-500 p-6 rounded-r-xl mt-6">
                <p className="text-sm mb-2 font-semibold text-teal-400">Core Idea</p>
                <p>
                  Replace the notebook with a searchable record system, and replace hand calculations with automated ones — attacking the two specific root causes identified above, rather than just digitizing the notebook as-is.
                </p>
              </div>
            </div>
          </div>

          {/* Key Technical Decisions */}
          <div 
            ref={decisionsRef}
            className={`transition-all duration-1000 ${
              decisionsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Key Technical Decisions</h2>
            <div className="space-y-6">
              
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Stack: HTML/CSS/JS frontend, Node.js + MySQL backend</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  This was a <strong>deliberate learning-stack choice</strong>, not a scalability-driven one — this was my first full-stack project, and I chose tools I was actively learning at the time rather than optimizing for "correct" architecture. I'm noting this plainly rather than dressing it up as something it wasn't.
                </p>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Relational structure: shared customer table, role-based views</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  Manager and customer sides read from the same <code className="text-teal-400 bg-dark-primary px-2 py-1 rounded">customers</code> and <code className="text-teal-400 bg-dark-primary px-2 py-1 rounded">orders</code> tables — <code className="text-teal-400 bg-dark-primary px-2 py-1 rounded">orders</code> links to <code className="text-teal-400 bg-dark-primary px-2 py-1 rounded">customers</code> via <code className="text-teal-400 bg-dark-primary px-2 py-1 rounded">customer_id</code>, and each user only sees data scoped to their own account. Rather than building separate systems for each role, access is controlled by what each <code className="text-teal-400 bg-dark-primary px-2 py-1 rounded">user_id</code> is permitted to query, not by duplicating data.
                </p>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Config-driven measurement forms, not hardcoded ones</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed mb-3">
                  Short sleeve and long sleeve orders each need 9 measurement inputs; pants need 7 — all with different labels. Instead of building three separate hardcoded forms, I built one function that loops over an array of labels sized to the selected garment type.
                </p>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  This means <strong>one place to fix bugs or add a new garment type later</strong>, instead of three forms that could quietly drift out of sync with each other.
                </p>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Token-based authentication over client-sent IDs</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  Passwords are hashed with bcrypt. After login, the authenticated user's ID is stored in a token on the client and used to identify the user on later requests — the backend doesn't trust a client-sent ID directly. This closes a common beginner security gap where the frontend hides another user's data but the backend would still return it if asked directly.
                </p>
              </div>

            </div>
          </div>

          {/* Screenshots */}
          <div 
            ref={screenshotsRef}
            className={`transition-all duration-1000 ${
              screenshotsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Screenshots</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Manager Dashboard', image: '/tailoring-tracker/manager_dashboard.png' },
                { title: 'Customer Portal', image: '/tailoring-tracker/customer_portal.png' },
                { title: 'Order Details', image: '/tailoring-tracker/order_details.png' },
                { title: 'Analytics View', image: '/tailoring-tracker/analytics.png' }
              ].map((item) => (
                <div key={item.title} className="group relative aspect-video bg-dark-secondary rounded-xl border border-light-primary/10 overflow-hidden hover:border-teal-500/30 transition-all cursor-pointer">
                  <img 
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Hover Overlay with Text */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-950/80 via-dark-primary/90 to-dark-secondary/95 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end">
                    <div className="p-6">
                      <p className="text-lg font-poppins font-semibold text-teal-400 glow-text-teal">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div 
            ref={challengesRef}
            className={`transition-all duration-1000 ${
              challengesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Challenges</h2>
            <div className="space-y-4">
              
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Duplicate Real-Time Messages</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  Implementing live chat between customer and manager with Socket.io was the easier part; the UI showed every sent message twice. Debugging led to the cause: my send function was triggering the render logic twice for a single message. Removing the redundant call fixed it — a small bug, but a useful lesson in tracing UI state issues back to a single line rather than guessing at the socket layer first.
                </p>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Dynamic Measurement UI</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  Rendering three different measurement forms cleanly, each with different field counts and labels, was confusing to get right on the frontend. I landed on a loop-driven, config-based rendering approach (a shared function iterating over a labels array per garment type) instead of three separate hardcoded forms.
                </p>
              </div>

              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3 text-teal-400">Deployment Breakage from Hardcoded Routes</h3>
                <p className="text-light-primary/70 text-sm leading-relaxed">
                  Every fix meant a GitHub push and a Render redeploy — slow, and error-prone. The recurring failure was a mismatch between local API routes and the deployed backend's actual URL. I resolved this by switching to the connection URL provided by Aiven instead of hardcoded local addresses, which removed that entire class of error going forward.
                </p>
              </div>

            </div>
          </div>

          {/* Tradeoffs and Known Limitations */}
          <div 
            ref={limitationsRef}
            className={`transition-all duration-1000 ${
              limitationsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">Tradeoffs and Known Limitations</h2>
            <div className="text-light-primary/70 leading-relaxed space-y-4 mb-6">
              <p>Being direct about what this app does <strong className="text-light-primary">not</strong> do yet:</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-4 flex items-start gap-3">
                <span className="text-orange-400 mt-1">⚠</span>
                <div>
                  <p className="font-semibold text-light-primary mb-1">Cash flow entries are still manual</p>
                  <p className="text-light-primary/70 text-sm">The app automates the math (totals, balances) but doesn't yet pull payment data automatically from orders — someone still has to enter the amount. This solves the arithmetic-error problem but not duplicate data entry.</p>
                </div>
              </div>
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-4 flex items-start gap-3">
                <span className="text-orange-400 mt-1">⚠</span>
                <div>
                  <p className="font-semibold text-light-primary mb-1">No pattern/template generation for orders</p>
                  <p className="text-light-primary/70 text-sm">Garment patterns are still handled manually outside the app; this was out of scope for this build</p>
                </div>
              </div>
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-4 flex items-start gap-3">
                <span className="text-orange-400 mt-1">⚠</span>
                <div>
                  <p className="font-semibold text-light-primary mb-1">Not yet in daily use</p>
                  <p className="text-light-primary/70 text-sm">The app is fully built and deployed for demo and testing purposes. Real-world rollout to the shop is the next step, not something that's happened yet — so there's no production usage data to report.</p>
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
              <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6">
                <p className="leading-relaxed">
                  Building this project made <strong className="text-teal-400">backend development click for me</strong> in a way frontend hadn't. Backend felt more direct — it's fundamentally about querying and returning the right data. Frontend, by contrast, involves a layer of rendering logic reacting to backend state that I found harder to reason about, especially under the UI bugs I ran into (like the duplicate message issue).
                </p>
                <p className="leading-relaxed mt-4">
                  That distinction is part of why I'm now <strong className="text-teal-400">leaning toward backend-focused work</strong> going forward.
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
                The application is <strong className="text-teal-400">fully built and deployed</strong> for demo and testing — covering authenticated manager/customer roles, real-time messaging, dynamic multi-type order forms, and an automated cash-flow calculator.
              </p>
              
              <div className="bg-dark-secondary/50 border-l-4 border-orange-500 p-6 rounded-r-xl">
                <p>
                  It is <strong>not yet in daily use</strong> at the shop; that rollout is the planned next step, alongside deciding how to close the remaining manual gaps (payment entry linkage, pattern/template support).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">2</div>
                  <div className="text-sm">User roles (Manager & Customer)</div>
                </div>
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">3</div>
                  <div className="text-sm">Garment types supported</div>
                </div>
                <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6">
                  <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">Real-time</div>
                  <div className="text-sm">Customer-manager messaging</div>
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
              href="https://project-s-nhsi.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-teal-500 text-dark-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95 glass-hover"
            >
              View Live Demo
              <ArrowRight size={20} weight="bold" />
            </a>
            <a
              href="https://github.com/ronAa21/Project-CashFlow"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-teal-500/30 text-teal-400 px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-500/10 transition-all glass-hover"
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
