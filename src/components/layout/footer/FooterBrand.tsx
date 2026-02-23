import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export const FooterBrand = () => (
  <div className="space-y-6">
    <div className="text-4xl font-black font-oswald text-white tracking-tighter">C U G</div>
    <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
      Formando líderes con excelencia académica y valores humanos. Incorporados a la UPAV para garantizar tu futuro profesional.
    </p>
    <div className="flex gap-4">
      {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
        <a key={i} href="#" className="p-2 rounded-full bg-white/5 text-slate-400 hover:bg-primary hover:text-white transition-all">
          <Icon size={18} />
        </a>
      ))}
    </div>
  </div>
);