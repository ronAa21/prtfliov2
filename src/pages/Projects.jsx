import { Link } from 'react-router-dom';
import { ArrowRight, House } from '@phosphor-icons/react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Projects() {
  // Scroll animation refs for each project
  const [project1Ref, project1Visible] = useScrollAnimation();
  const [project2Ref, project2Visible] = useScrollAnimation();
  const [project3Ref, project3Visible] = useScrollAnimation();

  const projectRefs = [project1Ref, project2Ref, project3Ref];
  const projectVisibility = [project1Visible, project2Visible, project3Visible];

  const projects = [
    {
      title: 'Thread',
      subtitle: 'Full-stack order management system',
      description: 'Comprehensive system for tailoring businesses with manager dashboards, customer portals, and real-time order tracking.',
      category: 'Featured Project',
      href: '/projects/tailoring-tracker',
      github: 'https://github.com/ronAa21/Project-CashFlow',
      image: '/projects/threads.png',
      tags: ['JavaScript', 'Node.js', 'MySQL', 'Full-Stack'],
      features: [
        'Manager dashboard with order analytics',
        'Customer portal for order tracking',
        'Real-time status updates',
      ],
    },
    {
      title: 'Pet Adoption Recommender',
      subtitle: 'ML-powered matching system',
      description: 'Intelligent recommendation system that matches potential adopters with pets based on lifestyle, preferences, and compatibility using machine learning algorithms.',
      category: 'ML Project',
      href: '/projects/pet-adoption',
      github: 'https://github.com/ronAa21/Pet-Adoption',
      image: '/projects/pet-society.png',
      tags: ['Python', 'Machine Learning', 'React', 'scikit-learn'],
      features: [
        'ML-based recommendation engine',
        'User preference profiling',
        'Pet compatibility scoring',
        'Interactive results visualization',
      ],
    },
    {
      title: 'Weighted Decision App',
      subtitle: 'Smart decision-making tool',
      description: 'Application that helps users make complex decisions by applying weighted criteria and scoring logic to multiple options. Features customizable weights and visual comparison.',
      category: 'Architecture Project',
      href: '/projects/decision-app',
      github: 'https://github.com/ronAa21/Decision-app',
      image: '/projects/decision-app.png',
      tags: ['React', 'MVC Backend', 'Node.js'],
      features: [
        'Customizable criteria weighting',
        'Multi-option comparison',
        'Visual scoring representation',
        'Export decision reports',
      ],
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

      <section className="py-20 bg-gradient-to-b from-dark-primary to-dark-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-poppins font-bold mb-6">
              Selected Work
            </h1>
            <p className="text-xl text-light-primary/70">
              Full-stack applications with ML integration
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {projects.map((project, index) => (
            <div
              key={project.title}
              ref={projectRefs[index]}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center group/project transition-all duration-1000 ${
                projectVisibility[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              } ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <span className="text-teal-400 text-sm font-inter tracking-wider uppercase">
                  {project.category}
                </span>
                
                <h2 className="text-4xl font-poppins font-bold mt-2 mb-3">
                  {project.title}
                </h2>
                
                <p className="text-lg text-light-primary/50 mb-6">
                  {project.subtitle}
                </p>
                
                <p className="text-light-primary/70 leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="mb-6">
                  <h3 className="font-poppins font-semibold mb-3">Key Features:</h3>
                  <ul className="space-y-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="text-teal-400 mt-1">→</span>
                        <span className="text-light-primary/70">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-teal-500/10 text-teal-400 text-sm rounded-full border border-teal-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <Link
                    to={project.href}
                    className="inline-flex items-center gap-2 bg-teal-500 text-dark-primary px-6 py-3 rounded-lg font-inter font-semibold hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95"
                  >
                    View Case Study
                    <ArrowRight size={18} weight="bold" />
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-teal-500/30 text-teal-400 px-6 py-3 rounded-lg font-inter font-semibold hover:bg-teal-500/10 transition-all"
                  >
                    View GitHub
                    <ArrowRight size={18} weight="bold" />
                  </a>
                </div>
              </div>
              
              <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                {/* Teal Glow Effect on Hover - Picture Side */}
                <div className={`absolute top-0 ${index % 2 === 1 ? 'left-0' : 'right-0'} w-1 h-0 bg-teal-500 transition-all duration-500 ease-out group-hover/project:h-full z-10`}
                  style={{
                    boxShadow: '0 0 20px 3px rgba(20, 184, 166, 0.6), 0 0 40px 6px rgba(20, 184, 166, 0.3)'
                  }}
                ></div>
                
                <div className="aspect-video bg-dark-secondary rounded-2xl border border-light-primary/10 hover:border-teal-500/30 transition-all overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
