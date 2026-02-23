import { FooterBrand } from './footer/FooterBrand';
import { FooterLinks } from './footer/FooterLinks';
import { FooterContact } from './footer/FooterContact';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Principal Responsivo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <FooterBrand />
          
          <FooterLinks 
            title="Oferta Educativa" 
            links={[
              { label: "Licenciaturas", href: "#" },
              { label: "Posgrados", href: "#" },
              { label: "Educación Continua", href: "#" },
              { label: "Becas", href: "#" }
            ]} 
          />

          <FooterLinks 
            title="Institución" 
            links={[
              { label: "Nosotros", href: "#" },
              { label: "Convenio UPAV", href: "#" },
              { label: "Bolsa de Trabajo", href: "#" },
              { label: "Privacidad", href: "#" }
            ]} 
          />

          <FooterContact />
        </div>

        {/* Barra Inferior (Copyright) */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <p>© {currentYear} Complejo Universitario GRIDEHS. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};