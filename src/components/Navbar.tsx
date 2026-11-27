import { ShoppingBag } from 'lucide-react';
import { BRAND_LINKS, BRAND_LOGO } from '../data/storeData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F5D027]/30 bg-[#111114]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 h-16">
        {/* Zone 1: Official Logo + Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5D027] rounded"
        >
          <img
            src={BRAND_LOGO}
            alt="Logo Cruel Games"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full object-cover border border-[#F5D027] shrink-0"
          />
          <span className="font-display text-2xl font-extrabold tracking-wide text-[#F5D027] whitespace-nowrap shrink-0">
            Cruel Games
          </span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          <a
            href="#catalogo"
            className="hover:text-[#F5D027] hover:underline underline-offset-8 decoration-[#F5D027] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Catálogo
          </a>
          <a
            href="#assistencia"
            className="hover:text-[#F5D027] hover:underline underline-offset-8 decoration-[#F5D027] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Assistência
          </a>
          <a
            href="#unidades"
            className="hover:text-[#F5D027] hover:underline underline-offset-8 decoration-[#F5D027] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Nossas Lojas
          </a>
          <a
            href={BRAND_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5D027] hover:underline underline-offset-8 decoration-[#F5D027] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Instagram
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-md bg-[#F5D027] px-4 py-2 text-sm font-bold text-[#111114] transition-colors duration-150 hover:bg-[#FFE047] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Sacola</span>
            <span className="font-mono tabular-nums text-xs bg-[#111114] text-[#F5D027] px-1.5 py-0.5 rounded font-semibold">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
