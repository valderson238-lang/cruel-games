import { useState, useEffect, FormEvent } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  Product,
  ProductVariant,
  STORE_UNITS,
  formatBRL,
  buildWhatsAppUrl,
} from '../data/storeData';
import { ProductImage } from './ProductImage';

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
}

type PickupMode = 'loja1' | 'loja2' | 'entrega';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [pickupMode, setPickupMode] = useState<PickupMode>('loja1');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderCode: string;
    total: number;
    pickupLabel: string;
    whatsappHref: string;
    itemsSnapshot: CartItem[];
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price + item.variant.priceDelta) * item.quantity,
    0
  );

  const selectedStore = pickupMode === 'loja2' ? STORE_UNITS[1] : STORE_UNITS[0];
  const pickupLabel =
    pickupMode === 'loja1'
      ? 'Retirar na Loja 1 (Galeria PG)'
      : pickupMode === 'loja2'
        ? 'Retirar na Loja 2 (Rua Campinas)'
        : 'Entrega na Baixada Santista';

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderCode = `CG-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = items.map((item) => {
      const unit = item.product.price + item.variant.priceDelta;
      return `• ${item.quantity}x ${item.product.name} (${item.variant.label}) — ${formatBRL(unit * item.quantity)}`;
    });

    const msg = [
      `Olá, Cruel Games! Gostaria de confirmar a reserva *#${orderCode}*:`,
      '',
      ...lines,
      '',
      `*Total (Dinheiro/Pix):* ${formatBRL(subtotal)}`,
      `*Modalidade:* ${pickupLabel}`,
      `*Cliente:* ${customerName.trim()} (${customerPhone.trim()})`,
      notes.trim() ? `*Observações / Troca:* ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappHref = buildWhatsAppUrl(selectedStore.whatsappDigits, msg);

    setConfirmedOrder({
      orderCode,
      total: subtotal,
      pickupLabel,
      whatsappHref,
      itemsSnapshot: [...items],
    });
    onClearCart();
  };

  const resetReceipt = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#F5D027]/30 bg-[#121216] text-[#F4F4F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F5D027]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-white">
              Sua Sacola
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/[0.12] text-zinc-400 hover:text-[#F5D027] hover:border-[#F5D027] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="space-y-5 py-4">
              <div className="flex items-start gap-3 rounded-md border border-emerald-500/30 bg-emerald-500/10 p-4">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    Reserva #{confirmedOrder.orderCode} registrada
                  </p>
                  <p className="mt-1 text-xs text-zinc-300 leading-relaxed">
                    Envie o resumo no WhatsApp da unidade escolhida para separarmos seu pedido na hora.
                  </p>
                </div>
              </div>

              <div className="rounded-md border border-white/[0.08] bg-[#18181E] p-4 space-y-3">
                <p className="text-xs font-medium text-[#F5D027]">Resumo da Reserva</p>
                <ul className="divide-y divide-white/[0.06] text-sm">
                  {confirmedOrder.itemsSnapshot.map((item) => (
                    <li
                      key={`${item.product.id}-${item.variant.id}`}
                      className="flex items-center justify-between gap-3 py-2"
                    >
                      <span className="text-zinc-200">
                        {item.quantity}x {item.product.name} ({item.variant.label})
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#F5D027] shrink-0">
                        {formatBRL(
                          (item.product.price + item.variant.priceDelta) * item.quantity
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-white/[0.08] pt-3 flex items-center justify-between text-sm font-semibold">
                  <span className="text-zinc-300">{confirmedOrder.pickupLabel}</span>
                  <span className="font-mono text-base tabular-nums text-[#F5D027]">
                    {formatBRL(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={confirmedOrder.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F5D027] px-5 py-3 text-sm font-bold text-[#111114] transition-colors hover:bg-[#FFE047] min-h-[44px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar Pedido no WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={resetReceipt}
                  className="inline-flex items-center justify-center rounded-md border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-zinc-300 hover:text-white min-h-[44px] cursor-pointer"
                >
                  Voltar ao Catálogo
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-10 w-10 text-zinc-600 mb-3" strokeWidth={1.5} />
              <p className="text-base font-medium text-zinc-200">
                Sua sacola está vazia
              </p>
              <p className="mt-1.5 text-sm text-zinc-400 max-w-xs">
                Escolha consoles, iPhones, acessórios ou colecionáveis no catálogo para reservar na loja.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Item List */}
              <ul className="divide-y divide-white/[0.08]">
                {items.map((item) => {
                  const unitPrice = item.product.price + item.variant.priceDelta;
                  return (
                    <li
                      key={`${item.product.id}-${item.variant.id}`}
                      className="flex gap-4 py-4 first:pt-0"
                    >
                      <div className="h-24 w-20 shrink-0 overflow-hidden rounded border border-white/[0.10] bg-[#18181E]">
                        <ProductImage
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-white truncate">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-zinc-400 truncate">
                              {item.variant.label}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.variant.id)}
                            aria-label={`Remover ${item.product.name}`}
                            className="text-zinc-500 hover:text-[#EF4444] p-1 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center rounded border border-white/[0.12] bg-[#18181E]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(item.product.id, item.variant.id, -1)
                              }
                              aria-label="Diminuir quantidade"
                              className="inline-flex h-8 w-8 items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-2.5 font-mono text-xs tabular-nums text-white">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(item.product.id, item.variant.id, 1)
                              }
                              aria-label="Aumentar quantidade"
                              className="inline-flex h-8 w-8 items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-bold tabular-nums text-[#F5D027]">
                            {formatBRL(unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Reservation / Checkout Form */}
              <form id="cart-checkout-form" onSubmit={handleCheckout} className="space-y-4 border-t border-white/[0.08] pt-5">
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-zinc-300">
                    Unidade de Retirada ou Entrega
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      {
                        id: 'loja1' as const,
                        label: 'Retirar na Loja 1 — Galeria PG (Box 15/16)',
                      },
                      {
                        id: 'loja2' as const,
                        label: 'Retirar na Loja 2 — Rua Campinas, 74',
                      },
                      {
                        id: 'entrega' as const,
                        label: 'Entrega na Baixada Santista (a combinar)',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPickupMode(opt.id)}
                        className={`rounded-md border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer min-h-[40px] ${
                          pickupMode === opt.id
                            ? 'border-[#F5D027] bg-[#F5D027]/12 text-white'
                            : 'border-white/[0.10] bg-[#18181E] text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label htmlFor="checkout-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Seu nome
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex: Lucas Oliveira"
                      className="w-full rounded-md border border-white/[0.12] bg-[#18181E] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D027] focus:outline-none min-h-[42px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-medium text-zinc-300 mb-1.5">
                      WhatsApp para contato
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(13) 99999-9999"
                      className="w-full rounded-md border border-white/[0.12] bg-[#18181E] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D027] focus:outline-none min-h-[42px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-notes" className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Tem jogo ou console para dar na troca? (Opcional)
                    </label>
                    <input
                      id="checkout-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex: Quero dar PS4 Slim na troca"
                      className="w-full rounded-md border border-white/[0.12] bg-[#18181E] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D027] focus:outline-none min-h-[42px]"
                    />
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {!confirmedOrder && items.length > 0 && (
          <div className="border-t border-white/[0.08] bg-[#141418] px-6 py-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Total (Dinheiro ou Pix)</span>
              <span className="font-mono text-xl font-bold tabular-nums text-[#F5D027]">
                {formatBRL(subtotal)}
              </span>
            </div>
            <button
              type="submit"
              form="cart-checkout-form"
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#F5D027] px-5 py-3 text-sm font-bold text-[#111114] transition-colors hover:bg-[#FFE047] min-h-[44px] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Finalizar Reserva no WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
