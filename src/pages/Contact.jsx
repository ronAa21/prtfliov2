import { GithubLogo, LinkedinLogo, EnvelopeSimple, House } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

export default function Contact() {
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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-poppins font-bold mb-6">
            Let's Connect
          </h1>
          <p className="text-xl text-light-primary/70 max-w-2xl mx-auto">
            Open to opportunities, collaboration, and conversations about tech
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Email */}
            <a
              href="#"
              className="bg-dark-secondary border border-light-primary/10 rounded-2xl p-8 hover:border-teal-500/30 transition-all group text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-teal-500/10 rounded-full flex items-center justify-center group-hover:bg-teal-500/20 transition-colors">
                <EnvelopeSimple size={32} weight="duotone" className="text-teal-400" />
              </div>
              <h3 className="font-poppins font-semibold text-xl mb-2 group-hover:text-teal-400 transition-colors">
                Email
              </h3>
              <p className="text-light-primary/70 text-sm">
                aaronpagente19@gmail.com
              </p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/ronAa21"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-dark-secondary border border-light-primary/10 rounded-2xl p-8 hover:border-teal-500/30 transition-all group text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-teal-500/10 rounded-full flex items-center justify-center group-hover:bg-teal-500/20 transition-colors">
                <GithubLogo size={32} weight="duotone" className="text-teal-400" />
              </div>
              <h3 className="font-poppins font-semibold text-xl mb-2 group-hover:text-teal-400 transition-colors">
                GitHub
              </h3>
              <p className="text-light-primary/70 text-sm">
                Check out my code and projects
              </p>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/aaron-philip-pagente-a606283a5/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-dark-secondary border border-light-primary/10 rounded-2xl p-8 hover:border-teal-500/30 transition-all group text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-teal-500/10 rounded-full flex items-center justify-center group-hover:bg-teal-500/20 transition-colors">
                <LinkedinLogo size={32} weight="duotone" className="text-teal-400" />
              </div>
              <h3 className="font-poppins font-semibold text-xl mb-2 group-hover:text-teal-400 transition-colors">
                LinkedIn
              </h3>
              <p className="text-light-primary/70 text-sm">
                Let's connect professionally
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-dark-secondary/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-poppins font-bold mb-6">
            What I'm Looking For
          </h2>
          <div className="space-y-4 text-light-primary/70 leading-relaxed">
            <p>
              I'm actively seeking opportunities to contribute to meaningful projects where I can apply my full-stack development and machine learning skills.
            </p>
            <p>
              Whether it's a full-time role, freelance work, or collaboration on an open-source project, I'm eager to learn from experienced developers and contribute to building impactful software.
            </p>
            <p>
              Feel free to reach out through any of the channels above. I typically respond within 24 hours.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
