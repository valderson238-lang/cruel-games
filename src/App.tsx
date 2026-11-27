import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Check,
  ArrowRight,
  MapPin,
  Instagram,
  Mail,
  Phone,
  X,
} from 'lucide-react';
import {
  BRAND_LOGO,
  PRODUCTS,
  STORE_UNITS,
  BRAND_LINKS,
  Product,
  ProductCategory,
  ProductVariant,
  formatBRL,
  buildWhatsAppUrl,
} from './data/storeData';
import { Navbar } from './components/Navbar';
import { ProductImage } from './components/ProductImage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { StoreAndWorkshopSection } from './components/StoreAndWorkshopSection';

const CATEGORIES: ProductCategory[] = [
  'Todos',
  'Consoles',
  'iPhones & Celulares',
  'Acessórios',
  'Colecionáveis',
];

type ConditionFilter = 'Todas' | 'Novo Lacrado' | 'Seminovo Revisado';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todos');
  const [conditionFilter, setConditionFilter] = useState<ConditionFilter>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [heroStoreIndex, setHeroStoreIndex] = useState<0 | 1>(1);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesCondition =
        conditionFilter === 'Todas' || product.condition === conditionFilter;
      const matchesQuery =
        q === '' ||
        product.name.toLowerCase().includes(q) ||
        product.platform.toLowerCase().includes(q) ||
        product.shortDesc.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesCondition && matchesQuery;
    });
  }, [selectedCategory, conditionFilter, searchQuery]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, variant: ProductVariant) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.variant.id === variant.id
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + 1,
        };
        return next;
      }
      return [...prev, { product, variant, quantity: 1 }];
    });

    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const handleUpdateQty = (productId: string, variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.variant.id === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.variant.id === variantId)
      )
    );
  };

  const resetFilters = () => {
    setSelectedCategory('Todos');
    setConditionFilter('Todas');
    setSearchQuery('');
  };

  const activeHeroStore = STORE_UNITS[heroStoreIndex];

  return (
    <div id="topo" className="min-h-screen bg-[#111114] text-[#F4F4F6]">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        {/* SECTION 1: Storefront Hero com Identidade Amarelo Ouro + Ondas Douradas da Logo */}
        <section className="cruel-gold-canvas text-[#111114] border-b-4 border-[#C8161D]">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Brand Focal Point */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-1">
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={BRAND_LOGO}
                      alt="Logo oficial Cruel Games"
                      referrerPolicy="no-referrer"
                      className="h-20 w-20 sm:h-24 sm:w-24 rounded-full object-cover border-2 border-[#111114] shadow-md shrink-0"
                    />
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#111114]/80">
                        Boqueirão · Praia Grande - SP
                      </p>
                      <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111114]">
                        Cruel Games Oficial
                      </p>
                    </div>
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight leading-[1.02] text-[#111114] headline-balance">
                    Consoles, iPhones, colecionáveis e assistência técnica em Praia Grande.
                  </h1>

                  <p className="text-base font-medium leading-relaxed text-[#111114]/85 max-w-lg">
                    Valores especiais no Dinheiro ou Pix, compramos seu game usado na hora e atendemos em duas lojas físicas no Boqueirão.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#catalogo"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C8161D] px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#A61117] min-h-[44px] whitespace-nowrap shrink-0 shadow-sm"
                  >
                    <span>Ver Catálogo e Preços</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#unidades"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#111114] px-5 py-3 text-sm font-bold text-[#F5D027] transition-colors duration-150 hover:bg-[#222228] min-h-[44px] whitespace-nowrap shrink-0"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Endereços das 2 Lojas</span>
                  </a>
                </div>
              </div>

              {/* Right Real Storefront Showcase */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-3">
                <div className="relative flex-1 overflow-hidden rounded-lg border-2 border-[#111114] bg-[#111114] min-h-[300px] sm:min-h-[380px] shadow-xl">
                  <ProductImage
                    src={activeHeroStore.facadeImage}
                    alt={`Fachada real da ${activeHeroStore.name}`}
                    className="h-full w-full object-cover lg:h-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-5 flex flex-wrap items-end justify-between gap-4 text-white">
                    <div>
                      <p className="text-xs font-semibold text-[#F5D027]">
                        {activeHeroStore.address} · {activeHeroStore.neighborhood}
                      </p>
                      <p className="mt-0.5 font-display text-2xl font-bold text-white">
                        {activeHeroStore.name}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        activeHeroStore.whatsappDigits,
                        `Olá, Cruel Games (${activeHeroStore.shortName})! Vim pelo site e gostaria de consultar um produto.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded bg-[#F5D027] px-3.5 py-2 text-xs font-bold text-[#111114] hover:bg-[#FFE047] whitespace-nowrap"
                    >
                      WhatsApp {activeHeroStore.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Switcher entre foto real da Loja 1 e Loja 2 */}
                <div className="grid grid-cols-2 gap-2">
                  {STORE_UNITS.map((unit, idx) => {
                    const isSelected = heroStoreIndex === idx;
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => setHeroStoreIndex(idx as 0 | 1)}
                        className={`rounded-md border px-3 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap truncate min-h-[40px] ${
                          isSelected
                            ? 'border-[#111114] bg-[#111114] text-[#F5D027]'
                            : 'border-[#111114]/30 bg-black/10 text-[#111114] hover:bg-black/20'
                        }`}
                      >
                        {unit.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Black Brand Strip below Hero Split */}
          <div className="bg-[#111114] text-white border-t border-black">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#F5D027] tabular-nums">01 · Unidades</p>
                <p className="text-sm font-bold text-white">2 Lojas no Boqueirão</p>
                <p className="text-xs text-zinc-400">Galeria PG (Box 15/16) e Rua Campinas, 74</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#F5D027] tabular-nums">02 · Condições</p>
                <p className="text-sm font-bold text-white">Desconto no Dinheiro ou Pix</p>
                <p className="text-xs text-zinc-400">Preços diretos e transparentes na vitrine</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#F5D027] tabular-nums">03 · Laboratório</p>
                <p className="text-sm font-bold text-white">Assistência Especializada</p>
                <p className="text-xs text-zinc-400">Games, fontes, controles e preventivas</p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#F5D027] tabular-nums">04 · Negociação</p>
                <p className="text-sm font-bold text-white">Compramos seu Game Usado</p>
                <p className="text-xs text-zinc-400">Consoles, jogos e iPhones avaliados na hora</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Catálogo Real Cruel Games */}
        <section id="catalogo" className="cruel-dark-canvas py-16 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-10">
            {/* Section Header + Search */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F5D027]">
                  Estoque Real das Lojas
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white headline-balance">
                  Catálogo Cruel Games
                </h2>
              </div>

              {/* Search & Condition Filter */}
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <div className="relative flex-1 sm:w-72">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar PS5, iPhone, boneco, dock..."
                    aria-label="Buscar produtos no catálogo"
                    className="w-full rounded-md border border-white/[0.14] bg-[#19191F] pl-10 pr-9 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D027] focus:outline-none min-h-[44px]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Limpar busca"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <select
                  aria-label="Filtrar por condição"
                  value={conditionFilter}
                  onChange={(e) => setConditionFilter(e.target.value as ConditionFilter)}
                  className="rounded-md border border-white/[0.14] bg-[#19191F] px-3.5 py-2.5 text-sm text-zinc-200 focus:border-[#F5D027] focus:outline-none min-h-[44px]"
                >
                  <option value="Todas">Todas as condições</option>
                  <option value="Novo Lacrado">Novo Lacrado</option>
                  <option value="Seminovo Revisado">Seminovo Revisado</option>
                </select>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Categorias do catálogo"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-md px-3.5 py-2 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                        isActive
                          ? 'bg-[#F5D027] text-[#111114]'
                          : 'bg-[#19191F] text-zinc-300 border border-white/[0.10] hover:border-[#F5D027]/50 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <p className="font-mono text-xs text-zinc-400 tabular-nums">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'item encontrado' : 'itens encontrados'}
              </p>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-lg border border-white/[0.08] bg-[#16161B] p-12 text-center space-y-4">
                <p className="text-base font-semibold text-white">
                  Nenhum item corresponde à sua busca.
                </p>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Se procura um modelo específico de console, iPhone ou colecionável, fale direto com a nossa equipe no WhatsApp.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-md bg-[#F5D027] px-4 py-2.5 text-xs font-bold text-[#111114] hover:bg-[#FFE047] min-h-[40px] cursor-pointer"
                  >
                    Limpar filtros
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      STORE_UNITS[0].whatsappDigits,
                      `Olá, Cruel Games! Estou procurando por "${searchQuery || selectedCategory}" no catálogo.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-white/[0.15] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-white/35 min-h-[40px] inline-flex items-center"
                  >
                    Consultar no WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const defaultVariant = product.variants[0];
                  const isAdded = justAddedId === product.id;

                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.10] bg-[#18181E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5D027]/70"
                    >
                      {/* Uniform 4:5 Card Visual */}
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="relative aspect-[4/5] w-full overflow-hidden bg-[#101014] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5D027]"
                        aria-label={`Ver detalhes de ${product.name}`}
                      >
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                            product.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </button>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-5 space-y-5">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs text-zinc-400">
                            <span className="truncate">{product.platform}</span>
                            <span aria-hidden="true">·</span>
                            <span className="whitespace-nowrap shrink-0">
                              {product.condition}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="block text-left cursor-pointer"
                          >
                            <h3 className="text-base font-semibold text-white group-hover:text-[#F5D027] transition-colors">
                              {product.name}
                            </h3>
                          </button>

                          <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                            {product.shortDesc}
                          </p>
                        </div>

                        {/* Price + Action Row */}
                        <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                          <div>
                            <span className="block text-[11px] text-zinc-400">
                              Dinheiro ou Pix
                            </span>
                            <span className="font-mono text-lg font-bold tabular-nums text-[#F5D027]">
                              {formatBRL(product.price + defaultVariant.priceDelta)}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              className="rounded-md border border-white/[0.15] px-3 py-2 text-xs font-medium text-zinc-200 hover:border-[#F5D027] hover:text-white transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
                            >
                              Detalhes
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, defaultVariant)}
                              aria-label={`Adicionar ${product.name} à sacola`}
                              className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap min-h-[40px] cursor-pointer ${
                                isAdded
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#C8161D] text-white hover:bg-[#A61117]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5 shrink-0" />
                                  <span>Na Sacola</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5 shrink-0" />
                                  <span>Adicionar</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Assistência Técnica, Vitrine Interna & Nossas Unidades */}
        <StoreAndWorkshopSection />
      </main>

      {/* SECTION 4: Clean Brand Footer */}
      <footer className="border-t-2 border-[#F5D027]/35 bg-[#0B0B0E] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/[0.06]">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_LOGO}
                  alt="Logo Cruel Games"
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-full object-cover border border-[#F5D027]"
                />
                <span className="font-display text-2xl font-extrabold tracking-wide text-[#F5D027]">
                  Cruel Games
                </span>
              </div>
              <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                Consoles, iPhones seminovos, colecionáveis, acessórios e assistência técnica em Praia Grande - SP.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-zinc-300">
                <a
                  href={BRAND_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#F5D027] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#F5D027]" aria-hidden="true" />
                  <span>{BRAND_LINKS.instagramHandle}</span>
                </a>
                <a
                  href={`mailto:${BRAND_LINKS.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F5D027] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#F5D027]" aria-hidden="true" />
                  <span>{BRAND_LINKS.email}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-zinc-400">
                  <Phone className="h-4 w-4 text-[#F5D027]" aria-hidden="true" />
                  <span>{BRAND_LINKS.landline}</span>
                </span>
              </div>
            </div>

            {STORE_UNITS.map((unit) => (
              <div key={unit.id} className="md:col-span-3.5 lg:col-span-3 space-y-2 text-xs text-zinc-400">
                <p className="text-sm font-bold text-white">{unit.name}</p>
                <p>{unit.address}</p>
                <p>
                  {unit.neighborhood}, {unit.city}
                </p>
                <p className="font-mono tabular-nums text-[#F5D027] font-semibold">{unit.phoneDisplay}</p>
                <div className="flex gap-4 pt-1">
                  <a
                    href={unit.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-300 underline underline-offset-4 decoration-white/20 hover:decoration-[#F5D027] hover:text-[#F5D027]"
                  >
                    Google Maps
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      unit.whatsappDigits,
                      `Olá, Cruel Games (${unit.shortName})!`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-300 underline underline-offset-4 decoration-white/20 hover:decoration-[#F5D027] hover:text-[#F5D027]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© 2026 Cruel Games · Praia Grande - SP</p>
            <p className="tabular-nums">Seg–Sex 10h às 20h · Sábado 10h às 19h</p>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
