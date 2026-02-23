import { ShieldCheck, Clock, GraduationCap, BadgeDollarSign } from 'lucide-react';

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Validez Oficial",
    description: "Programas incorporados a la UPAV con reconocimiento de validez oficial de estudios (RVOE).",
  },
  {
    icon: Clock,
    title: "Flexibilidad",
    description: "Horarios diseñados para personas que trabajan, permitiendo equilibrar vida personal y profesional.",
  },
  {
    icon: GraduationCap,
    title: "Excelencia Docente",
    description: "Contamos con catedráticos con amplia experiencia profesional en sus respectivas áreas.",
  },
  {
    icon: BadgeDollarSign,
    title: "Costos Accesibles",
    description: "Educación de alto nivel con planes de financiamiento y becas para nuestra comunidad.",
  },
];

export const BenefitsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de Sección */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-black text-primary leading-tight">
            ¿Por qué elegir CUG?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Nuestro compromiso es brindarte las herramientas necesarias para destacar en el mundo laboral a través de un modelo educativo flexible y de calidad.
          </p>
        </div>

        {/* Grid Responsivo: 1 col móvil, 2 col tablet, 4 col escritorio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {BENEFITS.map((benefit, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center md:items-start text-center md:text-left space-y-4 group"
            >
              {/* Icono con efecto hover */}
              <div className="p-3 rounded-2xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <benefit.icon size={40} strokeWidth={1.5} />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                  {benefit.title}
                </h4>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};