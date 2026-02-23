import { LucideIcon, ChevronRight } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  linkText: string;
}

export const FeatureCard = ({ icon: Icon, title, description, linkText }: FeatureCardProps) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-xl border-b-4 border-accent-red group hover:-translate-y-2 transition-all duration-300">
      <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6">
        <Icon size={36} />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 mb-4">{description}</p>
      <a href="#" className="text-primary font-bold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
        {linkText} <ChevronRight size={18} />
      </a>
    </div>
  );
};