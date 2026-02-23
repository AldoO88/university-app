//src/components/home/FeaturesSection.tsx
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        // relative para posicionar los elementos dentro de la sección, w-full para que ocupe todo el ancho, h-150 para darle una altura específica, overflow-hidden para ocultar cualquier contenido que se salga de la sección, bg-primary para el fondo azul oscuro y text-white para el texto blanco
        <section className='relative w-full h-155 overflow-hidden bg-primary text-white'>
            {/* Imagen de fondo, absolute para posicionarla detrás del contenido, inset-0 para que ocupe toda la sección, z-0 para asegurarnos de que esté por debajo del contenido, object-cover para que la imagen cubra toda el área sin distorsionarse, opacity-50 para darle un efecto de transparencia y object-right para alinear la imagen a la derecha */}
            <div className="absolute inset-0 z-0">
                <Image 
                src='/images/hero.png' 
                alt="Hero Background"
                fill
                className="object-cover opacity-50 object-right"
                priority
                />
            </div>
            {/* Capa de degradado para mejorar la legibilidad del texto sobre la imagen de fondo, absolute para posicionarla sobre la imagen, inset-0 para que ocupe toda la sección, bg-linear-to-r para crear un degradado lineal de izquierda a derecha, from-primary para empezar con el color primario, via-primary/60 para un color intermedio con opacidad y to-transparent para terminar con transparencia */}
            <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/60 to-transparent" />
            {/* relative para posicionar el contenido por encima del fondo y el overlay, max-w-7xl para limitar el ancho del contenedor, mx-auto para centrarlo horizontalmente, px-4 para el padding horizontal, h-full para que ocupe toda la altura de la sección, flex para usar flexbox, flex-col para organizar los elementos en columna, justify-center para centrar verticalmente y space-y-6 para agregar espacio entre los elementos */}
            <div className='relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center space-y-6'>
                {/* text-4xl para el tamaño del texto, font-bold para el peso de la fuente, sm:text-5xl para el tamaño del texto en pantallas pequeñas, md:text-6xl para el tamaño del texto en pantallas medianas, tracking-tight para el espaciado entre letras */}
                <span className='inline-block w-fit px-3 py-1 bg-accent-red rounded text-xs font-bold uppercase tracking-wider'>
                    Inscripciones Abiertas 2026
                </span>
                {/* text-4xl para el tamaño del texto, md:text-6xl para el tamaño del texto en pantallas medianas, font-black para el peso de la fuente, max-w-2xl para limitar el ancho del texto y leading-tight para ajustar el interlineado */}
                <h1 className='text-4xl md:text-6xl font-black max-w-2xl leading-tight'>
                    Transforma tu futuro con Excelencia Académica
                </h1>
                {/* text-lg para el tamaño del texto, text-slate-100 para el color del texto, max-w-xl para limitar el ancho del texto */}
                <p className='text-lg text-slate-100 max-w-xl'>
                    Programas educativos de vanguardia con validez oficial, deseñados para formar lideres profesionales con sentido humano
                </p>
                {/* flex para usar flexbox, gap-4 para agregar espacio entre los botones */}
                <div className='flex gap-4'>
                    {/* bg-accent-red para el fondo rojo, px-8 para el padding horizontal, py-3 para el padding vertical, rounded-lg para bordes redondeados, font-bold para el peso de la fuente, hover:brightness-110 para aumentar el brillo al pasar el mouse, flex para usar flexbox, items-center para alinear los elementos verticalmente, gap-2 para agregar espacio entre los elementos y shadow-lg para agregar una sombra */}
                    <button className='bg-accent-red px-8 py-3 rounded-lg font-bold hover:brightness-110 flex items-center gap-2 shadow-lg'>
                        Ver Licenciaturas <span className='material-symbols-outlined'><ArrowRight/></span>
                    </button>
                    <button className='border-2 rounded-lg px-6 font-bold hover:bg-white/10'>
                        Posgrados
                    </button>
                </div>
            </div>

        </section>
    )
}

export default Hero;