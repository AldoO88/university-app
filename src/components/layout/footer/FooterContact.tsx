import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const FooterContact = () => (
  <div className="space-y-6">
    <h4 className="text-white font-bold text-lg">Contacto</h4>
    <ul className="space-y-4 text-sm text-slate-400">
      <li className="flex gap-3 items-start">
        <MapPin size={18} className="text-accent-red shrink-0" />
        <span>Av. Central No. 123, Col. Centro, Xalapa, Veracruz.</span>
      </li>
      <li className="flex gap-3 items-center">
        <Phone size={18} className="text-accent-red shrink-0" />
        <span>+52 (228) 123 4567</span>
      </li>
      <li className="flex gap-3 items-center">
        <Mail size={18} className="text-accent-red shrink-0" />
        <span>admisiones@cug.edu.mx</span>
      </li>
    </ul>
  </div>
);