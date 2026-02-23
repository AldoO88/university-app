// src/components/layout/Header.tsx
import Image from "next/image";

const Header = () => {
    return(
        // sm es el breakpoint para pantallas pequeñas, lg para pantallas grandes
        <header className='sticky top-0 bg-primary py-4 px-4 sm:px-6 lg:px-8 z-50'>
            {/*max-w-7xl es el ancho máximo del contenedor, mx-auto centra el contenido horizontalmente, flex para usar flexbox, justify-between para separar los elementos, items-center para alinear verticalmente */}
            <div className='max-w-7xl h-12 mx-auto flex justify-between items-center'>
                {/* flex items-center gap-4 para alinear los elementos y agregar espacio entre ellos */}
                <div className='flex items-center gap-4'>
                    {/* text-white para el color del texto, font-bold para el peso de la fuente, text-lg para el tamaño del texto, sm:text-xl para el tamaño del texto en pantallas pequeñas, tracking-tight para el espaciado entre letras */}
                    <span className="text-white font-bold text-base sm:text-lg tracking-tight">
                        Complejo Universitario GRIDESH
                    </span>
                </div>
                {/* text-white/80 para el color del texto con opacidad, text-sm para el tamaño del texto, font-medium para el peso de la fuente, hidden para ocultar el texto en pantallas pequeñas, sm:block para mostrar el texto en pantallas pequeñas */}
                <div className="w-36 h-28 relative">
                    <Image 
                        src='/logos/logoupavmenu.png'
                        alt="UPAV Logo"
                        fill // Usamos fill para que la imagen ocupe todo el contenedor y se adapte al tamaño
                        style={{ objectFit: "contain" }} // Ajustamos el tamaño del logo para que se vea bien en la barra de navegación
                        priority
                    />
                </div>
            </div>
        </header>
    )
}

export default Header;