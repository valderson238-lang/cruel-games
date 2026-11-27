import { useState, FormEvent } from 'react';
import { MapPin, Phone, Clock, ExternalLink, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react';
import { STORE_UNITS, STORE_INTERIOR_PHOTOS, buildWhatsAppUrl } from '../data/storeData';
import { ProductImage } from './ProductImage';

export function StoreAndWorkshopSection() {
  const [activeStoreId, setActiveStoreId] = useState<'loja1' | 'loja2'>('loja1');
  const [device, setDevice] = useState('PlayStation 5');
  const [serviceType, setServiceType] = useState('Limpeza preventiva e troca de pasta térmica');
  const [clientName, setClientName] = useState('');
  const [quoteSentUrl, setQuoteSentUrl] = useState<string | null>(null);

  const activeStore =
    STORE_UNITS.find((unit) => unit.id === activeStoreId) ?? STORE_UNITS[0];

  const handleQuoteSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = `Olá, Cruel Games (${activeStore.shortName})! Meu nome é ${
      clientName.trim() || 'cliente'
    }. Gostaria de um orçamento/avaliação para: *${device}* — *${serviceType}*.`;
    const url = buildWhatsAppUrl(activeStore.whatsappDigits, message);
    setQuoteSentUrl(url);
  };

  return (
    <section
      id="assistencia"
      className="border-t border-[#F5D027]/25 bg-[#141418] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-16">
        {/* Part 1: Assistência Técnica & Troca de Seminovos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F5D027]">
              Assistência Técnica · Compramos seu Game Usado
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white headline-balance">
              Assistência técnica de games, fontes e controles + avaliação na hora
            </h2>
            <p className="text-base leading-relaxed text-zinc-300 max-w-xl">
              Reparamos seu videogame, fonte ou controle com peças de qualidade e garantia. Quer fazer um upgrade? Compramos seu console usado ou aceitamos como parte do pagamento na hora.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-lg border border-white/[0.08] bg-[#1A1A20] p-5 space-y-1.5">
                <p className="text-sm font-semibold text-[#F5D027]">Manutenção Completa</p>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Limpeza interna, troca de pasta/metal líquido, conector HDMI, fontes e analógicos.
                </p>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-[#1A1A20] p-5 space-y-1.5">
                <p className="text-sm font-semibold text-[#F5D027]">Compra & Troca de Usados</p>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Compramos seu PlayStation, Xbox, Nintendo, jogos ou iPhone usado com pagamento rápido.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Quote Form */}
          <div className="lg:col-span-6 rounded-lg border border-[#F5D027]/30 bg-[#19191F] p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <Wrench className="h-5 w-5 text-[#F5D027]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold text-white">
                Orçamento Rápido ou Avaliação de Usado
              </h3>
            </div>

            <form onSubmit={handleQuoteSubmit} className="space-y-4">
              <div>
                <label htmlFor="quote-device" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Console, Controle ou Celular
                </label>
                <select
                  id="quote-device"
                  value={device}
                  onChange={(e) => {
                    setDevice(e.target.value);
                    setQuoteSentUrl(null);
                  }}
                  className="w-full rounded-md border border-white/[0.12] bg-[#111114] px-3.5 py-2.5 text-sm text-white focus:border-[#F5D027] focus:outline-none min-h-[44px]"
                >
                  <option value="PlayStation 5">PlayStation 5</option>
                  <option value="PlayStation 4 (Fat / Slim / Pro)">PlayStation 4 (Fat / Slim / Pro)</option>
                  <option value="PlayStation 3 / Xbox 360">PlayStation 3 / Xbox 360</option>
                  <option value="Xbox Series S / X">Xbox Series S / X</option>
                  <option value="Nintendo Switch / OLED / Lite">Nintendo Switch / OLED / Lite</option>
                  <option value="Controle DualSense / DualShock / Xbox">Controle DualSense / DualShock / Xbox</option>
                  <option value="iPhone / Smartphone">iPhone / Smartphone</option>
                </select>
              </div>

              <div>
                <label htmlFor="quote-service" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  O que você precisa?
                </label>
                <select
                  id="quote-service"
                  value={serviceType}
                  onChange={(e) => {
                    setServiceType(e.target.value);
                    setQuoteSentUrl(null);
                  }}
                  className="w-full rounded-md border border-white/[0.12] bg-[#111114] px-3.5 py-2.5 text-sm text-white focus:border-[#F5D027] focus:outline-none min-h-[44px]"
                >
                  <option value="Limpeza preventiva e troca de pasta térmica">
                    Limpeza preventiva e pasta térmica
                  </option>
                  <option value="Reparo de porta HDMI / fonte / placa">
                    Reparo de porta HDMI, fonte ou placa
                  </option>
                  <option value="Troca de analógico (Drift) / botões">
                    Troca de analógico (Drift) ou botões
                  </option>
                  <option value="Vender ou dar meu console/celular na troca">
                    Vender ou dar meu console/celular na troca
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="quote-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Seu nome
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    setQuoteSentUrl(null);
                  }}
                  placeholder="Digite seu nome"
                  className="w-full rounded-md border border-white/[0.12] bg-[#111114] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F5D027] focus:outline-none min-h-[44px]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#C8161D] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A61117] min-h-[44px] cursor-pointer"
              >
                <span>Gerar Atendimento na {activeStore.shortName}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {quoteSentUrl && (
                <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>Resumo pronto para enviar para {activeStore.phoneDisplay}.</span>
                  </div>
                  <a
                    href={quoteSentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded bg-[#F5D027] px-3.5 py-2 text-xs font-bold text-[#111114] hover:bg-[#FFE047] whitespace-nowrap shrink-0"
                  >
                    <span>Abrir WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Real Interior Photos Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {STORE_INTERIOR_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#111114]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ProductImage
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs font-medium text-zinc-300 border-t border-white/[0.06]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Part 2: Nossas 2 Unidades em Praia Grande com Fachadas Reais */}
        <div id="unidades" className="border-t border-white/[0.08] pt-14 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F5D027]">
                Boqueirão · Praia Grande - SP
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Duas lojas físicas no Boqueirão
              </h2>
            </div>

            {/* Interactive Unit Segmented Switch */}
            <div
              className="inline-flex rounded-lg border border-white/[0.12] bg-[#1A1A20] p-1 self-start"
              role="tablist"
              aria-label="Selecionar loja física"
            >
              {STORE_UNITS.map((unit) => {
                const isActive = unit.id === activeStoreId;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStoreId(unit.id)}
                    className={`rounded-md px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                      isActive
                        ? 'bg-[#F5D027] text-[#111114]'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {unit.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STORE_UNITS.map((unit) => {
              const isHighlighted = unit.id === activeStoreId;
              return (
                <article
                  key={unit.id}
                  onClick={() => setActiveStoreId(unit.id)}
                  className={`overflow-hidden rounded-lg border transition-colors duration-150 cursor-pointer flex flex-col justify-between ${
                    isHighlighted
                      ? 'border-[#F5D027] bg-[#1A1A20]'
                      : 'border-white/[0.10] bg-[#16161B] hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#111114] border-b border-white/[0.08]">
                      <ProductImage
                        src={unit.facadeImage}
                        alt={`Fachada da ${unit.name} Cruel Games em Praia Grande`}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs text-[#F5D027] font-medium">
                            {unit.neighborhood} · {unit.city}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-bold text-white">
                            {unit.name}
                          </h3>
                        </div>
                        <span className="text-xs font-mono text-zinc-400 tabular-nums">
                          CEP {unit.cep}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                        {unit.specialty}
                      </p>

                      <div className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-4 text-sm text-zinc-300">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-4 w-4 text-[#F5D027] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>
                            {unit.address}, {unit.neighborhood}, {unit.city}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-4 w-4 text-[#F5D027] shrink-0" aria-hidden="true" />
                          <span className="font-mono tabular-nums font-semibold text-white">
                            {unit.phoneDisplay}
                          </span>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="h-4 w-4 text-[#F5D027] shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="tabular-nums">
                            {unit.hoursWeek} · {unit.hoursSaturday}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        unit.whatsappDigits,
                        `Olá! Gostaria de falar com a ${unit.name} da Cruel Games.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C8161D] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#A61117] transition-colors whitespace-nowrap min-h-[40px]"
                    >
                      <span>Chamar no WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={unit.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F5D027] px-4 py-2.5 text-xs font-bold text-[#111114] hover:bg-[#FFE047] transition-colors whitespace-nowrap min-h-[40px]"
                    >
                      <span>Ver Rota no Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
