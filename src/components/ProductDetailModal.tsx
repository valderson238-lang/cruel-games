import { useState, useEffect } from 'react';
import { X, Check, AlertCircle, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  Product,
  ProductVariant,
  STORE_UNITS,
  formatBRL,
  buildWhatsAppUrl,
} from '../data/storeData';
import { ProductImage } from './ProductImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product && product.variants.length > 0) {
      setSelectedVariantId(product.variants[0].id);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const finalPrice = product.price + activeVariant.priceDelta;

  const preferredStore = product.stockByStore.loja1 ? STORE_UNITS[0] : STORE_UNITS[1];
  const waMessage = `Olá! Vi no site da Cruel Games o produto "${product.name} (${activeVariant.label})" por ${formatBRL(finalPrice)}. Gostaria de confirmar a disponibilidade.`;

  const handleAdd = () => {
    onAddToCart(product, activeVariant);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-[#F5D027]/35 bg-[#141418] text-[#F4F4F6] shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.15] bg-[#111114]/90 text-zinc-200 transition-colors hover:text-[#F5D027] hover:border-[#F5D027] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left: Product Visual */}
          <div className="md:col-span-6 bg-[#0D0D10] border-b md:border-b-0 md:border-r border-white/[0.08] flex flex-col justify-between">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#111114]">
              <ProductImage
                src={product.image}
                alt={product.name}
                className={`h-full w-full ${
                  product.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                }`}
              />
            </div>

            {/* Technical Spec Table */}
            <div className="p-5 sm:p-6 border-t border-white/[0.08] space-y-3">
              <p className="text-xs font-medium text-[#F5D027]">Informações do Produto</p>
              <dl className="divide-y divide-white/[0.06] text-sm">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-4 py-2">
                    <dt className="text-zinc-400">{spec.label}</dt>
                    <dd className="font-medium text-zinc-100 text-right tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 pr-10">
                <span>{product.platform}</span>
                <span aria-hidden="true">·</span>
                <span>{product.condition}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{product.sku}</span>
              </div>

              <div>
                <h2
                  id="pdp-title"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white headline-balance"
                >
                  {product.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {product.description}
                </p>
              </div>

              <div className="border-y border-white/[0.08] py-4 flex items-baseline justify-between gap-4">
                <div>
                  <span className="block text-xs text-zinc-400">Valor em Dinheiro ou Pix</span>
                  <span className="font-mono text-3xl font-bold text-[#F5D027] tabular-nums">
                    {formatBRL(finalPrice)}
                  </span>
                </div>
                <span className="text-xs text-zinc-300 text-right">{product.warranty}</span>
              </div>

              {/* Variant Selector */}
              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-zinc-300">
                  Escolha a opção / configuração
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    const variantPrice = product.price + variant.priceDelta;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`flex items-center justify-between gap-3 rounded-md border px-4 py-3 text-left text-sm transition-colors duration-150 cursor-pointer min-h-[44px] ${
                          isSelected
                            ? 'border-[#F5D027] bg-[#F5D027]/12 text-white'
                            : 'border-white/[0.10] bg-[#18181E] text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        <span className="font-medium">{variant.label}</span>
                        <span className="font-mono text-xs tabular-nums text-[#F5D027] whitespace-nowrap shrink-0">
                          {formatBRL(variantPrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Availability by Store */}
              <div className="space-y-2 pt-1">
                <span className="block text-xs font-medium text-zinc-400">
                  Disponibilidade nas unidades (Boqueirão, Praia Grande)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2 rounded-md border border-white/[0.08] bg-[#18181E] px-3 py-2.5">
                    {product.stockByStore.loja1 ? (
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-zinc-500 shrink-0" aria-hidden="true" />
                    )}
                    <span className="text-zinc-200">
                      Loja 1 (Galeria PG):{' '}
                      <strong>{product.stockByStore.loja1 ? 'Disponível' : 'Sob consulta'}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-md border border-white/[0.08] bg-[#18181E] px-3 py-2.5">
                    {product.stockByStore.loja2 ? (
                      <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-zinc-500 shrink-0" aria-hidden="true" />
                    )}
                    <span className="text-zinc-200">
                      Loja 2 (R. Campinas):{' '}
                      <strong>{product.stockByStore.loja2 ? 'Disponível' : 'Sob consulta'}</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#C8161D] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A61117] min-h-[44px] whitespace-nowrap cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" />
                    <span>Adicionado à Sacola</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4 shrink-0" />
                    <span>Adicionar à Sacola</span>
                  </>
                )}
              </button>

              <a
                href={buildWhatsAppUrl(preferredStore.whatsappDigits, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F5D027] px-5 py-3 text-sm font-bold text-[#111114] transition-colors duration-150 hover:bg-[#FFE047] min-h-[44px] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp da Loja</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
