import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';
import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Home() {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  
  // Scroll animation refs
  const [projectSectionRef, projectSectionVisible] = useScrollAnimation();
  const [mediaSectionRef, mediaSectionVisible] = useScrollAnimation();
  const [otherProjectsRef, otherProjectsVisible] = useScrollAnimation();
  const [contactSectionRef, contactSectionVisible] = useScrollAnimation();
  
  const fullText = "Aaron";
  const typingSpeed = 150; // milliseconds per character

  // Media items for the project (videos and images)
  const mediaItems = [
    { type: 'video', url: '/threads/threads-vid.mp4', thumbnail: 'Threads Demo Video' },
    { type: 'image', url: '/threads/managervcustomer.png', alt: 'Manager vs Customer View' },
    { type: 'image', url: '/threads/mobileview.jpg', alt: 'Mobile Responsive View' },
    { type: 'image', url: '/threads/backend.jpg', alt: 'Backend Architecture' },
  ];

  // Typing animation effect
  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, typingSpeed);
      return () => clearTimeout(timeout);
    } else {
      setIsTypingComplete(true);
    }
  }, [typedText]);

  // Auto-scroll through media with different timing for video
  useEffect(() => {
    // Determine the interval based on current media type
    const currentInterval = mediaItems[activeMediaIndex].type === 'video' ? 30000 : 4000;
    
    const interval = setInterval(() => {
      setActiveMediaIndex((prev) => (prev + 1) % mediaItems.length);
    }, currentInterval);

    return () => clearInterval(interval);
  }, [mediaItems.length, activeMediaIndex]);

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[90dvh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full">
          <div className="max-w-4xl">
            {/* HELLO! */}
            <div 
              className="opacity-0 animate-fadeInUp mb-6" 
              style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
            >
              <span className="text-light-primary/60 text-xs md:text-sm font-inter tracking-[0.3em] uppercase">
                HELLO!
              </span>
            </div>
            
            {/* Main Heading with Typing */}
            <h1 className="text-5xl md:text-7xl font-poppins font-bold leading-tight mb-6">
              <span className="text-light-primary">I'm </span>
              <span className="text-teal-400 glow-text-teal">
                {typedText}
              </span>
              <span className={`inline-block w-1 h-14 md:h-20 bg-teal-400 ml-2 ${isTypingComplete ? 'animate-blink' : ''}`}></span>
            </h1>
            
            {/* Tagline */}
            <h2 
              className={`text-3xl md:text-5xl font-poppins font-bold text-teal-400 glow-text-teal mb-6 transition-opacity duration-700 ${
                isTypingComplete ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Full Stack Developer
            </h2>
            
            {/* Description */}
            <p 
              className={`text-base md:text-lg text-light-primary/70 max-w-2xl leading-relaxed mb-8 transition-opacity duration-700 ${
                isTypingComplete ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            >
              An aspiring full-stack developer focused on building practical software and machine learning solutions.
            </p>

            {/* About Me Button */}
            <div 
              className={`transition-opacity duration-700 ${
                isTypingComplete ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: '0.5s' }}
            >
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-teal-500 text-dark-primary px-6 py-3 rounded-lg font-inter font-semibold hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95 glass-hover"
              >
                About Me
                <ArrowRight size={18} weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Project - Threads (Play Store Style) */}
      <section 
        ref={projectSectionRef}
        className={`py-20 bg-dark-secondary/50 transition-all duration-1000 ${
          projectSectionVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-teal-400 glow-text-teal text-sm font-inter tracking-wider uppercase">Featured Project</span>
            <h2 className="text-4xl md:text-6xl font-poppins font-bold mt-2">Threads</h2>
            <p className="text-xl text-light-primary/70 mt-4">
              An order tracking platform for our personal tailoring business
            </p>
          </div>

          {/* Play Store Style Media Gallery */}
          <div 
            ref={mediaSectionRef}
            className={`transition-all duration-1000 ${
              mediaSectionVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-20'
            }`}
          >
            {/* Mobile-First Layout: Vertical Stack */}
            <div className="flex flex-col lg:flex-row gap-6">
              
              {/* Left Column: Media Display with Scrolling Gallery */}
              <div className="flex-1 lg:w-7/12">
                {/* Main Large Display */}
                <div className="aspect-video bg-dark-secondary border border-light-primary/10 rounded-2xl overflow-hidden glass-hover transition-all mb-4">
                  {mediaItems[activeMediaIndex].type === 'video' ? (
                    <video 
                      className="w-full h-full object-cover"
                      src={mediaItems[activeMediaIndex].url}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <img 
                      src={mediaItems[activeMediaIndex].url}
                      alt={mediaItems[activeMediaIndex].alt}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Horizontal Scrolling Gallery - Inside Left Column */}
                <div className="overflow-x-auto pb-2 scrollbar-hide">
                  <div className="flex gap-3">
                    {mediaItems.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveMediaIndex(index)}
                        className={`flex-shrink-0 aspect-video w-24 sm:w-32 md:w-40 bg-dark-secondary border rounded-lg overflow-hidden transition-all glass-hover ${
                          activeMediaIndex === index
                            ? 'border-teal-500 ring-2 ring-teal-500/50'
                            : 'border-light-primary/10'
                        }`}
                      >
                        {item.type === 'video' ? (
                          <video 
                            src={item.url}
                            className="w-full h-full object-cover"
                            muted
                          />
                        ) : (
                          <img 
                            src={item.url}
                            alt={item.alt}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Project Details */}
              <div className="flex-1 lg:w-5/12">
                <div className="bg-dark-secondary border border-light-primary/10 rounded-2xl p-4 sm:p-6 h-full flex flex-col glass-hover">
                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 sm:px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20">
                      JavaScript
                    </span>
                    <span className="px-2 sm:px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20">
                      Node.js
                    </span>
                    <span className="px-2 sm:px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20">
                      MySQL
                    </span>
                    <span className="px-2 sm:px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20">
                      Socket.io
                    </span>
                  </div>
                  
                  {/* Description */}
                  <p className="text-light-primary/70 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
                    A full-stack web application, designed for our personal tailoring business. To reduce repetitive tasks and be more efficient in doing the main tasks
                  </p>

                  {/* Key Features */}
                  <div className="mb-4 sm:mb-6 flex-grow">
                    <h3 className="font-poppins font-semibold text-base sm:text-lg mb-3">Key Features:</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-teal-400 mt-1 text-xs sm:text-sm">→</span>
                        <span className="text-light-primary/70 text-xs sm:text-sm">Real-time messaging with Socket.io</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-teal-400 mt-1 text-xs sm:text-sm">→</span>
                        <span className="text-light-primary/70 text-xs sm:text-sm">User authentication & profiles</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-teal-400 mt-1 text-xs sm:text-sm">→</span>
                        <span className="text-light-primary/70 text-xs sm:text-sm">Track your order in an instant</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-teal-400 mt-1 text-xs sm:text-sm">→</span>
                        <span className="text-light-primary/70 text-xs sm:text-sm">Updates status on the manager side</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-teal-400 mt-1 text-xs sm:text-sm">→</span>
                        <span className="text-light-primary/70 text-xs sm:text-sm">Responsive design for all devices</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-teal-400 mt-1 text-xs sm:text-sm">→</span>
                        <span className="text-light-primary/70 text-xs sm:text-sm">Finance tracker</span>
                      </li>
                    </ul>
                  </div>
                  
                  {/* CTA Buttons */}
                  <div className="flex flex-col gap-3 mt-auto">
                    <a
                      href="https://project-s-nhsi.onrender.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-teal-500 text-dark-primary px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-inter font-semibold text-sm sm:text-base hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95 glass-hover"
                    >
                      Visit Live Demo
                      <ArrowRight size={16} weight="bold" className="sm:w-[18px] sm:h-[18px]" />
                    </a>
                    <a
                      href="https://github.com/ronAa21/Project-CashFlow"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-teal-500/30 text-teal-400 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-inter font-semibold text-sm sm:text-base hover:bg-teal-500/10 transition-all glass-hover"
                    >
                      View on GitHub
                      <ArrowRight size={16} weight="bold" className="sm:w-[18px] sm:h-[18px]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Projects Section */}
      <section 
        ref={otherProjectsRef}
        className={`py-20 transition-all duration-1000 ${
          otherProjectsVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
              Other Projects
            </h2>
            <p className="text-lg text-light-primary/70 max-w-2xl mx-auto">
              Explore more of my work in full-stack development and machine learning
            </p>
          </div>

          {/* Pet Society Project Card */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-dark-secondary border border-light-primary/10 rounded-2xl overflow-hidden glass-hover transition-all group">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                {/* Project Image */}
                <div className="aspect-square md:aspect-auto bg-dark-secondary overflow-hidden">
                  <img 
                    src="/pet-society/image.png"
                    alt="Pet Society Project"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Project Details */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <span className="text-teal-400 glow-text-teal text-xs font-inter tracking-wider uppercase">
                      Machine Learning Project
                    </span>
                  </div>

                  <h3 className="text-3xl font-poppins font-bold mb-3 group-hover:text-teal-400 group-hover:glow-text-teal transition-all">
                    Pet Society
                  </h3>

                  <p className="text-light-primary/70 leading-relaxed mb-6">
                    An ML-powered platform connecting pet lovers with their perfect companions. Features intelligent matching algorithms and community-driven insights.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20">
                      Python
                    </span>
                    <span className="px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20">
                      Machine Learning
                    </span>
                    <span className="px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20">
                      React
                    </span>
                    <span className="px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20">
                      Flask
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a
                      href="https://pet-adoption-web-t3i8.onrender.com/login"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-teal-500 text-dark-primary px-6 py-3 rounded-lg font-inter font-semibold hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95 glass-hover"
                    >
                      Visit Live Demo
                      <ArrowRight size={18} weight="bold" />
                    </a>
                    <Link
                      to="/projects/pet-adoption"
                      className="inline-flex items-center justify-center gap-2 border border-teal-500/30 text-teal-400 px-6 py-3 rounded-lg font-inter font-semibold hover:bg-teal-500/10 transition-all glass-hover"
                    >
                      View Project Details
                      <ArrowRight size={18} weight="bold" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* View All Projects Button */}
          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-teal-500/30 text-teal-400 px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-500/10 transition-all hover:scale-105 active:scale-95 glass-hover"
            >
              View All Projects
              <ArrowRight size={20} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section 
        ref={contactSectionRef}
        className={`py-32 transition-all duration-1000 ${
          contactSectionVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-20'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-poppins font-bold mb-6">
            Let's build something together
          </h2>
          <p className="text-xl text-light-primary/70 mb-8 max-w-2xl mx-auto">
            Open to opportunities, collaboration, and conversations about tech
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-teal-500 text-dark-primary px-8 py-4 rounded-lg font-inter font-semibold hover:bg-teal-400 hover:glow-teal transition-all hover:scale-105 active:scale-95 glass-hover"
          >
            Get in Touch
            <ArrowRight size={20} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
}
