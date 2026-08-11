export default function SkillBadge({ name, icon: IconComponent }) {
  return (
    <div className="bg-dark-secondary border border-light-primary/10 rounded-xl p-6 hover:border-teal-500/30 transition-all group hover:glow-teal-sm">
      <div className="flex flex-col items-center text-center gap-3">
        <div className="text-teal-400 group-hover:scale-110 transition-transform">
          <IconComponent size={40} weight="duotone" />
        </div>
        <span className="font-inter font-medium text-sm">
          {name}
        </span>
      </div>
    </div>
  );
}
