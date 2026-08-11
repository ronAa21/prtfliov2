import { Link } from 'react-router-dom';
import { ArrowRight, Code, Database, Brain, Sparkle, GithubLogo, House } from '@phosphor-icons/react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  // Scroll animation refs
  const [techStackRef, techStackVisible] = useScrollAnimation();
  const [bioRef, bioVisible] = useScrollAnimation();
  const [journeyRef, journeyVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();
  
  const techStack = {
    'Frontend': {
      icon: <Code size={32} weight="duotone" />,
      skills: [
        { name: 'React', level: 'Intermediate' },
        { name: 'JavaScript', level: 'Intermediate' },
        { name: 'HTML/CSS', level: 'Advanced' },
        { name: 'Tailwind CSS', level: 'Intermediate' },
      ]
    },
    'Backend': {
      icon: <Database size={32} weight="duotone" />,
      skills: [
        { name: 'Node.js', level: 'Intermediate' },
        { name: 'Express', level: 'Intermediate' },
        { name: 'REST APIs', level: 'Intermediate' },
        { name: 'Socket.io', level: 'Beginner' },
      ]
    },
    'Database': {
      icon: <Database size={32} weight="duotone" />,
      skills: [
        { name: 'MySQL', level: 'Intermediate' },
        { name: 'Database Design', level: 'Intermediate' },
        { name: 'SQL', level: 'Intermediate' },
      ]
    },
    'ML/AI': {
      icon: <Brain size={32} weight="duotone" />,
      skills: [
        { name: 'Python', level: 'Intermediate' },
        { name: 'scikit-learn', level: 'Beginner' },
        { name: 'Flask API', level: 'Beginner' },
        { name: 'ML Algorithms', level: 'Beginner' },
      ]
    },
    'Tools & Other': {
      icon: <Sparkle size={32} weight="duotone" />,
      skills: [
        { name: 'Git & GitHub', level: 'Intermediate' },
        { name: 'VS Code', level: 'Advanced' },
        { name: 'npm', level: 'Intermediate' },
        { name: 'Postman', level: 'Beginner' },
      ]
    },
  };

  const journey = [
    {
      phase: 'Discovery',
      description: 'Started with web development fundamentals, building simple sites and learning JavaScript.',
    },
    {
      phase: 'Full-Stack',
      description: 'Expanded into backend development with Node.js and databases, creating complete applications.',
    },
    {
      phase: 'Machine Learning',
      description: 'Dove into ML with Python, applying algorithms to real-world problems like the Pet Adoption Recommender.',
    },
    {
      phase: 'Integration',
      description: 'Now combining full-stack skills with ML to build intelligent, practical applications.',
    },
  ];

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

      {/* Hero */}
      <section className="py-20 bg-gradient-to-b from-dark-primary to-dark-secondary/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            <div className="md:col-span-1">
              <div className="aspect-square bg-gradient-to-br from-teal-500/20 to-dark-primary rounded-2xl border border-teal-500/30 overflow-hidden glass-hover">
                <img 
                  src="/pfp.jpg"
                  alt="Aaron Pagente"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="md:col-span-2">
              <h1 className="text-5xl md:text-6xl font-poppins font-bold mb-4">
                Aaron Pagente
              </h1>
              <p className="text-xl text-teal-400 glow-text-teal mb-6">
                Aspiring Full-Stack Developer | Backend-Focused
              </p>
              <p className="text-light-primary/70 leading-relaxed mb-4">
                Building practical full-stack applications with a focus on backend architecture and clean separation of concerns.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-teal-500/10 text-teal-400 text-sm font-semibold rounded-full border border-teal-500/20">
                  Node.js
                </span>
                <span className="px-4 py-2 bg-teal-500/10 text-teal-400 text-sm font-semibold rounded-full border border-teal-500/20">
                  React
                </span>
                <span className="px-4 py-2 bg-teal-500/10 text-teal-400 text-sm font-semibold rounded-full border border-teal-500/20">
                  MySQL
                </span>
                <span className="px-4 py-2 bg-teal-500/10 text-teal-400 text-sm font-semibold rounded-full border border-teal-500/20">
                  Python
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section 
        ref={bioRef}
        className={`py-20 transition-all duration-1000 ${
          bioVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-poppins font-bold mb-8">About Me</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6 text-light-primary/70 leading-relaxed">
                <p>
                  I'm an aspiring full-stack developer with a focus on backend architecture. My learning approach is hands-on: I build projects that solve real problems or teach me specific technical skills.
                </p>
                
                <p>
                  What drives me is architectural discipline — understanding where logic belongs in a system, how to structure code for maintainability, and how to separate concerns properly. This came from hitting real limitations in early projects and learning to fix them systematically.
                </p>
              </div>

              <div className="space-y-6 text-light-primary/70 leading-relaxed">
                <p>
                  My projects range from solving actual business problems (like my family's tailoring shop order tracker) to focused learning exercises (like practicing layered backend architecture with a decision-scoring app).
                </p>
                
                <p>
                  I'm currently expanding into machine learning, integrating ML workflows with traditional full-stack patterns — specifically building multi-service architectures that combine Python ML models with Node.js backends.
                </p>
            </div>

          </div>

          {/* What I'm Looking For */}
          <div className="mt-12 bg-dark-secondary border border-teal-500/20 rounded-xl p-8">
            <h3 className="font-poppins font-semibold text-2xl mb-4 text-teal-400">What I'm Looking For</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-light-primary/70">
              <div>
                <p className="mb-3"><strong className="text-light-primary">Backend-focused roles</strong> where I can work on system architecture, API design, and database structure</p>
                <p>I'm drawn to backend because it feels more direct — query the right data, structure it correctly, return it — compared to frontend rendering complexity</p>
              </div>
              <div>
                <p className="mb-3"><strong className="text-light-primary">Opportunities to learn</strong> from experienced developers and contribute to real codebases</p>
                <p>I value environments where code reviews are thorough, architectural decisions are explained, and I can see how senior engineers approach problems</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack - Primary Section */}
      <section 
        ref={techStackRef}
        className={`py-20 bg-dark-secondary/50 transition-all duration-1000 ${
          techStackVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">Tech Stack</h2>
            <p className="text-lg text-light-primary/70 max-w-2xl mx-auto">
              Technologies I've used to build real projects, with honest proficiency levels
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(techStack).map(([category, data]) => (
              <div key={category} className="bg-dark-secondary border border-light-primary/10 rounded-2xl p-6 hover:border-teal-500/30 transition-all glass-hover group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-teal-400 group-hover:scale-110 transition-transform">
                    {data.icon}
                  </div>
                  <h3 className="font-poppins font-semibold text-xl text-light-primary">
                    {category}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {data.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center justify-between">
                      <span className="text-light-primary/80">{skill.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        skill.level === 'Advanced' 
                          ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' 
                          : skill.level === 'Intermediate'
                          ? 'bg-teal-500/10 text-teal-400/80 border border-teal-500/20'
                          : 'bg-light-primary/5 text-light-primary/50 border border-light-primary/10'
                      }`}>
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6 text-center">
              <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">3</div>
              <div className="text-sm text-light-primary/70">Full-Stack Projects</div>
            </div>
            <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6 text-center">
              <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">5+</div>
              <div className="text-sm text-light-primary/70">Technologies</div>
            </div>
            <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6 text-center">
              <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">Backend</div>
              <div className="text-sm text-light-primary/70">Primary Focus</div>
            </div>
            <div className="bg-dark-secondary border border-teal-500/20 rounded-xl p-6 text-center">
              <div className="text-3xl font-poppins font-bold text-teal-400 mb-2">ML</div>
              <div className="text-sm text-light-primary/70">Exploring</div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Journey */}
      <section 
        ref={journeyRef}
        className={`py-20 transition-all duration-1000 ${
          journeyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-poppins font-bold mb-12">Learning Journey</h2>
          
          <div className="space-y-8">
            {journey.map((milestone, index) => (
              <div key={milestone.phase} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-teal-500/20 border-2 border-teal-500 flex items-center justify-center font-poppins font-bold text-teal-400">
                    {index + 1}
                  </div>
                  {index < journey.length - 1 && (
                    <div className="w-0.5 h-full bg-teal-500/20 mt-2"></div>
                  )}
                </div>
                
                <div className="flex-1 pb-12">
                  <h3 className="font-poppins font-semibold text-2xl mb-2 text-teal-400">
                    {milestone.phase}
                  </h3>
                  <p className="text-light-primary/70 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section 
        ref={ctaRef}
        className={`py-20 bg-dark-secondary/50 transition-all duration-1000 ${
          ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-poppins font-bold mb-6">Let's Connect</h2>
          <p className="text-xl text-light-primary/70 mb-8 max-w-2xl mx-auto">
            I'm always eager to learn from others and collaborate on interesting projects
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-teal-500 text-dark-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95"
          >
            Contact Me
            <ArrowRight size={20} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
}
