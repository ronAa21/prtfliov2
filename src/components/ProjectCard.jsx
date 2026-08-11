import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';

export default function ProjectCard({ title, description, category, href, tags }) {
  return (
    <Link
      to={href}
      className="group bg-dark-secondary border border-light-primary/10 rounded-2xl overflow-hidden hover:border-teal-500/30 transition-all"
    >
      <div className="aspect-video bg-gradient-to-br from-teal-500/10 to-dark-primary relative flex items-center justify-center">
        <div className="text-light-primary/20 font-poppins text-4xl font-bold">
          SCREENSHOT
        </div>
      </div>
      
      <div className="p-6">
        <span className="text-teal-400 text-xs font-inter tracking-wider uppercase">
          {category}
        </span>
        
        <h3 className="text-2xl font-poppins font-bold mt-2 mb-3 group-hover:text-teal-400 transition-colors">
          {title}
        </h3>
        
        <p className="text-light-primary/70 leading-relaxed mb-4">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-teal-500/10 text-teal-400 text-xs rounded-full border border-teal-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="inline-flex items-center gap-2 text-teal-400 font-inter text-sm">
          View Details
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
