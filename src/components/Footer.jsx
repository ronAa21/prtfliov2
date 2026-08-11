import { Link } from 'react-router-dom';
import { GithubLogo, LinkedinLogo, EnvelopeSimple } from '@phosphor-icons/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-secondary border-t border-light-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-poppins font-bold text-teal-400 mb-2">
              AP
            </h3>
            <p className="text-light-primary/60 text-sm">
              Full-stack developer focused on building practical software and machine learning solutions.
            </p>
          </div>

          <div>
            <h4 className="font-poppins font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/projects"
                  className="text-light-primary/70 hover:text-teal-400 text-sm transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-light-primary/70 hover:text-teal-400 text-sm transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-light-primary/70 hover:text-teal-400 text-sm transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-poppins font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/ronAa21"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light-primary/70 hover:text-teal-400 transition-colors"
                aria-label="GitHub"
              >
                <GithubLogo size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/aaron-philip-pagente-a606283a5"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light-primary/70 hover:text-teal-400 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinLogo size={24} />
              </a>
              <a
                href="mailto:your.email@example.com"
                className="text-light-primary/70 hover:text-teal-400 transition-colors"
                aria-label="Email"
              >
                <EnvelopeSimple size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-light-primary/10 text-center">
          <p className="text-light-primary/50 text-sm">
            © {currentYear} Aaron. Built with Vite, React, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
