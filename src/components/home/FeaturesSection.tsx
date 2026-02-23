//src/components/home/FeaturesSection.tsx
import { UserPlus, Calendar, BookOpen } from 'lucide-react';
import { FeatureCard } from './FeatureCard';

export const FeaturesSection = () => {
    const features = [
        {
            icon: UserPlus,
            title: 'Inscripciones',
            description: 'Inicia tu proceso de adminsión de forma rapida y sencilla 100% en linea.',
            linkText: 'Más Información'
        },
        {
            icon: Calendar,
            title: 'Calendario',
            description: "Consulta las fechas importantes, ciclos escolares y periodos vacacionales.",
            linkText: 'Consultar'
        },
        {
            icon: BookOpen,
            title: 'Biblioteca',
            description: 'Accede a nuestro acervo digital y recursos de investigación académica.',
            linkText: 'Explorar'
        }
    ];

    return (
         //max-w-7xl para limitar el ancho del contenedor, mx-auto para centrarlo, px-4 para el padding horizontal, -mt-16 para superponerlo sobre la sección anterior, relative y z-10 para asegurarnos de que esté por encima de otros elementos*
         
        <section className='max-w-7xl mx-auto px-4 relative -mt-12 z-20'>
            {/* grid para crear una cuadrícula, grid-cols-1 para una columna en pantallas pequeñas, md:grid-cols-3 para tres columnas en pantallas medianas y grandes, gap-6 para el espacio entre las tarjetas */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {features.map((feature, index) => (
                    <FeatureCard 
                        key={index}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                        linkText={feature.linkText}
                    />
                ))}
            </div>
        </section>
    )
}