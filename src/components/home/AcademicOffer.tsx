import { Award, Shell, History } from 'lucide-react'; // Equivalentes a los iconos del HTML
import Image from 'next/image';

const PROGRAMS = [
  {
    icon: <Award className="text-primary w-8 h-8" />,
    title: "Licenciaturas",
    description: "Derecho, Administración, Contaduría y más.",
  },
  {
    icon: <Shell className="text-primary w-8 h-8" />,
    title: "Posgrados",
    description: "Maestrías y especialidades para tu crecimiento profesional.",
  },
  {
    icon: <History className="text-primary w-8 h-8" />,
    title: "Educación Continua",
    description: "Diplomados, cursos y talleres de actualización constante.",
  },
];

export const AcademicOffer = () => {
  return (
    <section className="py-24 bg-white dark:bg-background-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Bloque de Texto e Información (Izquierda) */}
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl font-black text-primary leading-tight">
                Nuestra Oferta Educativa
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                En CUG ofrecemos programas que responden a la realidad actual del país. Cada plan de estudios está estructurado para maximizar el potencial de nuestros estudiantes.
              </p>
            </div>

            <div className="grid gap-6">
              {PROGRAMS.map((prog, idx) => (
                <div key={idx} className="flex gap-4 p-5 rounded-xl bg-background-light dark:bg-slate-800 border border-transparent hover:border-primary/20 transition-all shadow-sm group">
                  <div className="shrink-0 p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm group-hover:scale-110 transition-transform">
                    {prog.icon}
                  </div>
                  <div>
                    <h5 className="font-bold text-primary dark:text-blue-400 text-lg">{prog.title}</h5>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{prog.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bloque de Galería Visual (Derecha) */}
          <div className="lg:w-1/2 relative w-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                {/* Imagen 1 - Grande arriba */}
                <div className="h-64 rounded-2xl overflow-hidden shadow-lg relative group">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                       style={{ backgroundImage: "url('/images/offer1.png')" }} />
                </div>
                {/* Imagen 2 - Pequeña abajo */}
                <div className="h-40 rounded-2xl overflow-hidden shadow-lg relative group">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                       style={{ backgroundImage: "url('/images/offer2.png')" }} />
                </div>
              </div>
              
              <div className="space-y-4 pt-12">
                {/* Imagen 3 - Pequeña arriba (desfasada) */}
                <div className="h-40 rounded-2xl overflow-hidden shadow-lg relative group">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                       style={{ backgroundImage: "url('/images/offer3.png')" }} />
                </div>
                {/* Imagen 4 - Grande abajo */}
                <div className="h-64 rounded-2xl overflow-hidden shadow-lg relative group">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                       style={{ backgroundImage: "url('/images/offer4.png')" }} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};