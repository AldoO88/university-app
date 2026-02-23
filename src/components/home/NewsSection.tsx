import { ArrowUpRight, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const NEWS_ITEMS = [
  {
    category: "Institucional",
    title: "CUG firma convenio de colaboración internacional para intercambios.",
    excerpt: "Nuevas oportunidades para que nuestros alumnos realicen estancias en el extranjero...",
    date: "15 Oct, 2023",
    image: "/images/new1.png", // Recuerda colocar tus imágenes en public/images/news/
  },
  {
    category: "Academia",
    title: "Exitosa Jornada de Conferencias en Innovación Tecnológica.",
    excerpt: "Expertos del sector compartieron las tendencias que están cambiando el mercado laboral...",
    date: "10 Oct, 2023",
    image: "/images/new2.png",
  },
  {
    category: "Vida Estudiantil",
    title: "Torneo Deportivo Interuniversitario: ¡Participa y representa al CUG!",
    excerpt: "Se abren las convocatorias para los equipos de fútbol, baloncesto y voleibol...",
    date: "05 Oct, 2023",
    image: "/images/new3.png",
  },
];

export const NewsSection = () => {
  return (
    <section className="py-20 bg-background-light dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera de la sección */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">
            Noticias Recientes
          </h2>
          <Link 
            href="/noticias" 
            className="text-primary font-bold flex items-center gap-1 hover:underline group"
          >
            Ver todas
            <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Grid de Noticias: 1 col móvil, 2 col tablet, 3 col escritorio */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_ITEMS.map((news, index) => (
            <article 
              key={index} 
              className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
            >
              {/* Contenedor de Imagen con Aspect Ratio */}
              <div className="relative aspect-video overflow-hidden bg-slate-200">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url(${news.image})` }}
                  aria-label={news.title}
                />
              </div>

              {/* Contenido de la Noticia */}
              <div className="p-6 flex flex-col grow">
                <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md mb-3 inline-block w-fit">
                  {news.category}
                </span>
                
                <h4 className="font-bold text-lg mb-3 leading-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2">
                  {news.title}
                </h4>
                
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-2 grow">
                  {news.excerpt}
                </p>
                
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700 mt-auto">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                    <Calendar size={14} className="text-primary" />
                    {news.date}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};