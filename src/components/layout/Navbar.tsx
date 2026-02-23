// src/components/layout/Navbar.tsx
import Link from 'next/link';
import Image from 'next/image';
import { LogIn, Menu } from 'lucide-react';


const Navbar = () => {
  return (
    <nav className="sticky top-1 bg-background-light mx-auto px-4 sm:px-6 lg:px-8 z-50">
      <div className="flex justify-around items-center h-20">
          {/* Logo UPAV (Placeholder) */}
          <div className="w-40 h-32 relative">
            <Link 
                href="/"
            >
            <Image 
                src='/logos/logoGridesh.png'
                alt="UPAV Logo"
                fill // Usamos fill para que la imagen ocupe todo el contenedor y se adapte al tamaño
                style={{ objectFit: "contain" }} // Ajustamos el tamaño del logo para que se vea bien en la barra de navegación
                priority
            />
            </Link>
          </div>

        {/* Links de Navegación */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-base font-semibold text-primary hover:text-primary/80 transition-colors">Inicio</Link>
          <Link href="#" className="text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Oferta Educativa</Link>
          <Link href="#" className="text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Nosotros</Link>
          <Link href="#" className="text-base font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Contacto</Link>
        </div>

        {/* Acciones */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-accent-red text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:brightness-110 transition-all shadow-md active:scale-95">
            <LogIn size={18} />
            <span>Iniciar Sesión</span>
          </button>
          
          {/* Botón Móvil */}
          <button className="md:hidden text-slate-600">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;