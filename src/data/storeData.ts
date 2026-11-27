export type ProductCategory =
  | 'Todos'
  | 'Consoles'
  | 'iPhones & Celulares'
  | 'Acessórios'
  | 'Colecionáveis';

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, 'Todos'>;
  platform: string;
  condition: 'Novo Lacrado' | 'Seminovo Revisado';
  price: number;
  shortDesc: string;
  description: string;
  image: string;
  imageFit?: 'cover' | 'contain';
  variants: ProductVariant[];
  stockByStore: {
    loja1: boolean;
    loja2: boolean;
  };
  warranty: string;
  specs: Array<{ label: string; value: string }>;
}

export interface StoreUnit {
  id: 'loja1' | 'loja2';
  name: string;
  shortName: string;
  address: string;
  neighborhood: string;
  city: string;
  cep: string;
  phoneDisplay: string;
  whatsappDigits: string;
  mapsUrl: string;
  hoursWeek: string;
  hoursSaturday: string;
  specialty: string;
  facadeImage: string;
}

export const BRAND_LOGO =
  '/assets/aistudio/454724648_521248147098224_4657918147003459309_n_626f9ae7.jpg';

export const BRAND_LINKS = {
  instagram: 'https://www.instagram.com/cruel.games?gwpx=MTBncTFpcmh0dHR4aw==',
  instagramHandle: '@cruel.games',
  email: 'cruelgamespg@gmail.com',
  landline: '(13) 3473-6045',
};

export const STORE_INTERIOR_PHOTOS = [
  {
    src: '/assets/aistudio/unnamed__1__b19751a1.webp',
    alt: 'Balcão Cruel Games com Xbox Series S, controles e vitrine de acessórios',
    caption: 'Vitrine de Consoles & Controles',
  },
  {
    src: '/assets/aistudio/unnamed__2__03f812bc.webp',
    alt: 'Prateleiras vermelhas e pretas da Cruel Games com Xbox, PS5 e itens geek',
    caption: 'Hardware & Colecionáveis',
  },
  {
    src: '/assets/aistudio/unnamed__3__93ca4c7d.webp',
    alt: 'Expositor de action figures, headsets, teclados gamer e consoles retrô',
    caption: 'Periféricos & Action Figures',
  },
];

export const STORE_UNITS: StoreUnit[] = [
  {
    id: 'loja1',
    name: 'Loja 1 — Galeria PG',
    shortName: 'Loja 1 · Galeria PG',
    address: 'Av. Pres. Costa e Silva, 501 · Box 15/16',
    neighborhood: 'Boqueirão',
    city: 'Praia Grande - SP',
    cep: '11701-000',
    phoneDisplay: '(13) 97415-7691',
    whatsappDigits: '5513974157691',
    mapsUrl: 'https://maps.app.goo.gl/DK5i97i7mG6pfBBF9?g_st=ac',
    hoursWeek: 'Seg a Sex: 10h00 às 20h00',
    hoursSaturday: 'Sábado: 10h00 às 19h00',
    specialty: 'Consoles novos e usados, celulares, capinhas, acessórios e retirada expressa no Box 15/16.',
    facadeImage: '/assets/aistudio/unnamed__4__6399d9e2.webp',
  },
  {
    id: 'loja2',
    name: 'Loja 2 — Rua Campinas',
    shortName: 'Loja 2 · Rua Campinas',
    address: 'Rua Campinas, 74',
    neighborhood: 'Boqueirão',
    city: 'Praia Grande - SP',
    cep: '11701-110',
    phoneDisplay: '(13) 97404-4240',
    whatsappDigits: '5513974044240',
    mapsUrl: 'https://maps.app.goo.gl/68NtexdRgMbAEvo49?g_st=ac',
    hoursWeek: 'Seg a Sex: 10h00 às 20h00',
    hoursSaturday: 'Sábado: 10h00 às 19h00',
    specialty: 'Assistência técnica de games, fontes e controles, compra do seu usado e loja completa de esquina.',
    facadeImage: '/assets/aistudio/unnamed_79cb1560.webp',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ps5-slim-digital-astro',
    sku: 'CG-PS5-DIG',
    name: 'PlayStation 5 Slim Digital Novo',
    category: 'Consoles',
    platform: 'Sony PlayStation',
    condition: 'Novo Lacrado',
    price: 3650,
    shortDesc: 'Bundle oficial Astro Bot + Gran Turismo 7. Valor especial em Dinheiro ou Pix.',
    description:
      'Console PlayStation 5 Slim Edição Digital novo e lacrado, acompanhado do bundle Astro Bot + Gran Turismo 7 e 1 controle sem fio DualSense. Pronta entrega nas lojas do Boqueirão.',
    image: '/assets/aistudio/Instagram_-_1795738021768_JPG__847ac1ea.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'ps5-pix', label: 'Bundle Digital (Dinheiro ou Pix)', priceDelta: 0 },
      { id: 'ps5-card', label: 'Parcelado no Cartão (consulte)', priceDelta: 250 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: '12 meses de garantia',
    specs: [
      { label: 'Pagamento Direto', value: 'R$ 3.650,00 (Dinheiro ou Pix)' },
      { label: 'Jogos Inclusos', value: 'Astro Bot + Gran Turismo 7' },
      { label: 'Armazenamento', value: '1TB SSD' },
    ],
  },
  {
    id: 'nintendo-switch-oled',
    sku: 'CG-NSW-OLED',
    name: 'Nintendo Switch OLED',
    category: 'Consoles',
    platform: 'Nintendo',
    condition: 'Novo Lacrado',
    price: 2350,
    shortDesc: 'Tela OLED de 7" edição branca com Mario Kart 8 Deluxe. Dinheiro ou Pix.',
    description:
      'Nintendo Switch modelo OLED com tela de 7 polegadas, dock branco com porta LAN e controles Joy-Con brancos. Ideal para jogar na TV ou onde estiver.',
    image: '/assets/aistudio/Instagram_-_1795738028950_JPG__7c1198e7.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'nsw-pix', label: 'Switch OLED Branco (Dinheiro ou Pix)', priceDelta: 0 },
      { id: 'nsw-pelicula', label: 'Com Película + Case Protetora', priceDelta: 110 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: '12 meses de garantia',
    specs: [
      { label: 'Pagamento Direto', value: 'R$ 2.350,00 (Dinheiro ou Pix)' },
      { label: 'Tela', value: '7.0" OLED Alto Contraste' },
      { label: 'Memória', value: '64GB Internos' },
    ],
  },
  {
    id: 'ps4-slim-seminovo',
    sku: 'CG-PS4-SEMI',
    name: 'PlayStation 4 Slim Semi-Novo',
    category: 'Consoles',
    platform: 'Sony PlayStation',
    condition: 'Seminovo Revisado',
    price: 1350,
    shortDesc: 'Acompanha 1 controle + 1 jogo. Revisado em laboratório com garantia da loja.',
    description:
      'PlayStation 4 seminovo revisado pela equipe técnica da Cruel Games. Acompanha 1 controle original testado, cabos completos e 1 jogo físico para sair jogando no mesmo dia.',
    image: '/assets/aistudio/Instagram_-_1795738036067_JPG__eafe0b13.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'ps4-1ctrl', label: '1 Controle + 1 Jogo (Dinheiro/Pix)', priceDelta: 0 },
      { id: 'ps4-2ctrl', label: '2 Controles + 1 Jogo', priceDelta: 220 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia na loja',
    specs: [
      { label: 'A partir de', value: 'R$ 1.350,00 (Dinheiro ou Pix)' },
      { label: 'Acompanha', value: '1 Controle + 1 Jogo' },
      { label: 'Troca', value: 'Aceitamos seu console usado' },
    ],
  },
  {
    id: 'ps3-tunado-16k',
    sku: 'CG-PS3-TUN',
    name: 'PS3 Tunado 16 Mil Licenças',
    category: 'Consoles',
    platform: 'PS3 · PS2 · PS1 · PSP · SNES · Mega',
    condition: 'Seminovo Revisado',
    price: 990,
    shortDesc: 'Biblioteca completa com jogos de PS1, PS2, PS3, PSP, Super Nintendo e Mega Drive.',
    description:
      'PlayStation 3 Slim / Super Slim revisado e configurado com 16 mil licenças liberadas para você baixar e jogar clássicos de PS1, PS2, PS3, PSP, Super Nintendo e Mega Drive.',
    image: '/assets/aistudio/Screenshot_20261126_210324_Instagram_b3e71858.jpg',
    imageFit: 'contain',
    variants: [
      { id: 'ps3-1ctrl', label: 'Console + 1 Controle (Dinheiro/Pix)', priceDelta: 0 },
      { id: 'ps3-2ctrl', label: 'Console + 2 Controles', priceDelta: 120 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia Cruel Games',
    specs: [
      { label: 'Sistemas', value: 'PS1, PS2, PS3, PSP, SNES e Mega Drive' },
      { label: 'Pagamento Direto', value: 'R$ 990,00 (Dinheiro ou Pix)' },
      { label: 'Revisão', value: 'Limpeza preventiva feita' },
    ],
  },
  {
    id: 'xbox-360-desbloqueado',
    sku: 'CG-X360-DES',
    name: 'Xbox 360 Desbloqueado + Kinect',
    category: 'Consoles',
    platform: 'Xbox 360',
    condition: 'Seminovo Revisado',
    price: 700,
    shortDesc: 'Xbox 360 Slim desbloqueado por R$ 700,00. Adicione o sensor Kinect 360 por +R$ 100,00.',
    description:
      'Xbox 360 Slim desbloqueado revisado, pronto para rodar seus títulos favoritos. Disponível também sensor Kinect 360 separado ou em combo na loja.',
    image: '/assets/aistudio/Screenshot_20261126_210306_Instagram_f49290fd.jpg',
    imageFit: 'contain',
    variants: [
      { id: 'x360-base', label: 'Xbox 360 Desbloqueado (Dinheiro/Pix)', priceDelta: 0 },
      { id: 'x360-kinect', label: 'Xbox 360 + Sensor Kinect 360', priceDelta: 100 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia Cruel Games',
    specs: [
      { label: 'Console', value: 'R$ 700,00 (Dinheiro ou Pix)' },
      { label: 'Kinect Avulso', value: 'R$ 100,00 (Dinheiro ou Pix)' },
      { label: 'Estado', value: 'Revisado e testado na hora' },
    ],
  },
  {
    id: 'retro-box-21k',
    sku: 'CG-RETRO-BOX',
    name: 'Retro Box Game +21 Mil Jogos & Portátil',
    category: 'Consoles',
    platform: 'Retrô · Arcade · 16-bit',
    condition: 'Novo Lacrado',
    price: 349,
    shortDesc: 'Mini console retrô estilo SNES com 2 controles e +21 mil jogos ou portátil R36S.',
    description:
      'Reviva os fliperamas e clássicos de infância com o Retro Box Game com mais de 21 mil jogos e 2 controles sem fio/cabo, ou leve no bolso com o console portátil de tela IPS.',
    image: '/assets/aistudio/Screenshot_20261126_210337_Instagram_b5bd0f9b.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'retro-box', label: 'Retro Box +21 Mil Jogos (2 Controles)', priceDelta: 0 },
      { id: 'retro-handheld', label: 'Game Console Portátil Retrô', priceDelta: 50 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia na loja',
    specs: [
      { label: 'Acervo', value: '+21.000 títulos clássicos' },
      { label: 'Saída', value: 'HDMI Plug & Play' },
      { label: 'Controles', value: '2 Controles inclusos no Box' },
    ],
  },
  {
    id: 'iphone-15-pro-256',
    sku: 'CG-IP15P-256',
    name: 'iPhone 15 Pro 256GB Semi-Novo',
    category: 'iPhones & Celulares',
    platform: 'Apple iPhone · Titânio',
    condition: 'Seminovo Revisado',
    price: 3390,
    shortDesc: '256GB de armazenamento, saúde da bateria em 84% e aparelho todo original.',
    description:
      'iPhone 15 Pro 256GB semi-novo selecionado e periciado pela equipe Cruel Games. Saúde de bateria em 84%, câmeras Pro e estrutura em titânio impecável.',
    image: '/assets/aistudio/Screenshot_20261126_210610_Instagram_634326ff.jpg',
    imageFit: 'contain',
    variants: [
      { id: 'ip15p-pix', label: '256GB · Bateria 84% (Dinheiro ou Pix)', priceDelta: 0 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia de procedência Cruel Games',
    specs: [
      { label: 'Capacidade', value: '256GB' },
      { label: 'Saúde da Bateria', value: '84%' },
      { label: 'Pagamento Direto', value: 'R$ 3.390,00 (Dinheiro ou Pix)' },
    ],
  },
  {
    id: 'iphone-15-128',
    sku: 'CG-IP15-128',
    name: 'iPhone 15 128GB Semi-Novo',
    category: 'iPhones & Celulares',
    platform: 'Apple iPhone · Preto',
    condition: 'Seminovo Revisado',
    price: 3090,
    shortDesc: '128GB, USB-C, Dynamic Island e saúde da bateria em 88%. Dinheiro ou Pix.',
    description:
      'iPhone 15 128GB semi-novo em ótimo estado de conservação, saúde de bateria em 88% e entrada USB-C. Testado completo antes da entrega.',
    image: '/assets/aistudio/Screenshot_20261126_210549_Instagram_72859002.jpg',
    imageFit: 'contain',
    variants: [
      { id: 'ip15-pix', label: '128GB · Bateria 88% (Dinheiro ou Pix)', priceDelta: 0 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia de procedência Cruel Games',
    specs: [
      { label: 'Capacidade', value: '128GB' },
      { label: 'Saúde da Bateria', value: '88%' },
      { label: 'Pagamento Direto', value: 'R$ 3.090,00 (Dinheiro ou Pix)' },
    ],
  },
  {
    id: 'iphone-14-pro-128',
    sku: 'CG-IP14P-128',
    name: 'iPhone 14 Pro 128GB Semi-Novo',
    category: 'iPhones & Celulares',
    platform: 'Apple iPhone · Prata',
    condition: 'Seminovo Revisado',
    price: 3020,
    shortDesc: '128GB, câmera tripla de 48MP e saúde da bateria em 87%. Dinheiro ou Pix.',
    description:
      'iPhone 14 Pro 128GB semi-novo, tela ProMotion 120Hz, saúde de bateria em 87% e funcionamento 100% revisado.',
    image: '/assets/aistudio/Screenshot_20261126_210525_Instagram_4562d521.jpg',
    imageFit: 'contain',
    variants: [
      { id: 'ip14p-pix', label: '128GB · Bateria 87% (Dinheiro ou Pix)', priceDelta: 0 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia de procedência Cruel Games',
    specs: [
      { label: 'Capacidade', value: '128GB' },
      { label: 'Saúde da Bateria', value: '87%' },
      { label: 'Pagamento Direto', value: 'R$ 3.020,00 (Dinheiro ou Pix)' },
    ],
  },
  {
    id: 'iphone-13-128',
    sku: 'CG-IP13-128',
    name: 'iPhone 13 128GB Semi-Novo',
    category: 'iPhones & Celulares',
    platform: 'Apple iPhone · Estelar',
    condition: 'Seminovo Revisado',
    price: 1990,
    shortDesc: '128GB, câmera dupla diagonal e saúde da bateria em 87%. Dinheiro ou Pix.',
    description:
      'iPhone 13 128GB semi-novo impecável, saúde de bateria em 87%, Face ID e câmeras 100% operacionais.',
    image: '/assets/aistudio/Screenshot_20261126_210514_Instagram_90b2ad8c.jpg',
    imageFit: 'contain',
    variants: [
      { id: 'ip13-pix', label: '128GB · Bateria 87% (Dinheiro ou Pix)', priceDelta: 0 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia de procedência Cruel Games',
    specs: [
      { label: 'Capacidade', value: '128GB' },
      { label: 'Saúde da Bateria', value: '87%' },
      { label: 'Pagamento Direto', value: 'R$ 1.990,00 (Dinheiro ou Pix)' },
    ],
  },
  {
    id: 'iphone-11-64',
    sku: 'CG-IP11-64',
    name: 'iPhone 11 64GB Semi-Novo',
    category: 'iPhones & Celulares',
    platform: 'Apple iPhone · Branco',
    condition: 'Seminovo Revisado',
    price: 1100,
    shortDesc: '64GB de armazenamento e bateria com 100% de saúde. Dinheiro ou Pix.',
    description:
      'iPhone 11 64GB semi-novo revisado, com saúde de bateria em 100%. Excelente custo-benefício com retirada na hora em Praia Grande.',
    image: '/assets/aistudio/Screenshot_20261126_210500_Instagram_713a38e1.jpg',
    imageFit: 'contain',
    variants: [
      { id: 'ip11-pix', label: '64GB · Bateria 100% (Dinheiro ou Pix)', priceDelta: 0 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Garantia de procedência Cruel Games',
    specs: [
      { label: 'Capacidade', value: '64GB' },
      { label: 'Saúde da Bateria', value: '100%' },
      { label: 'Pagamento Direto', value: 'R$ 1.100,00 (Dinheiro ou Pix)' },
    ],
  },
  {
    id: 'acessorios-ps5-dobe',
    sku: 'CG-ACC-PS5',
    name: 'Bases & Docks PS5 DOBE',
    category: 'Acessórios',
    platform: 'PlayStation 5 / PS5 Slim',
    condition: 'Novo Lacrado',
    price: 189,
    shortDesc: 'Cooling & Charging Stand RGB, base vertical Slim/Pro e dock duplo DualSense.',
    description:
      'Linha completa DOBE para PlayStation 5 e PS5 Slim: estação multifuncional de refrigeração e carregamento duplo para DualSense, base vertical estável e dock carregador.',
    image: '/assets/aistudio/Screenshot_20261126_210349_Instagram_93938217.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'dobe-ps5-cool', label: 'Multifunctional Cooling & Charging Stand', priceDelta: 0 },
      { id: 'dobe-ps5-dock', label: 'Charging Dock Duplo DualSense', priceDelta: -60 },
      { id: 'dobe-ps5-vert', label: 'Vertical Console Stand Slim/Pro', priceDelta: -90 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: '3 meses na loja',
    specs: [
      { label: 'Marca', value: 'DOBE Fomis Electronics' },
      { label: 'Compatibilidade', value: 'PS5 Padrão, Slim e Pro' },
      { label: 'Funções', value: 'Cooler + Carregador DualSense' },
    ],
  },
  {
    id: 'acessorios-xbox-dobe',
    sku: 'CG-ACC-XBX',
    name: 'Bases & Docks Xbox Series S/X DOBE',
    category: 'Acessórios',
    platform: 'Xbox Series S · Series X · One',
    condition: 'Novo Lacrado',
    price: 179,
    shortDesc: 'Cooling Stand para Xbox Series S e Charging Dock duplo com baterias recarregáveis.',
    description:
      'Mantenha seus controles sempre carregados e o Xbox Series S refrigerado com as estações originais DOBE em preto ou branco.',
    image: '/assets/aistudio/Screenshot_20261126_210400_Instagram_8478be50.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'dobe-xbx-cool', label: 'Cooling Stand Xbox Series S', priceDelta: 0 },
      { id: 'dobe-xbx-dock-b', label: 'Charging Dock Duplo Preto + Baterias', priceDelta: -30 },
      { id: 'dobe-xbx-dock-w', label: 'Charging Dock Duplo Branco + Baterias', priceDelta: -30 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: '3 meses na loja',
    specs: [
      { label: 'Baterias Inclusas', value: '2x 800mAh no Charging Dock' },
      { label: 'Cooler', value: '3 velocidades de ventilação' },
      { label: 'Cores', value: 'Preto ou Branco' },
    ],
  },
  {
    id: 'acessorios-ps4-oivo-dobe',
    sku: 'CG-ACC-PS4',
    name: 'Bases & Carregadores PS4 OIVO / DOBE',
    category: 'Acessórios',
    platform: 'PlayStation 4 (Fat · Slim · Pro)',
    condition: 'Novo Lacrado',
    price: 159,
    shortDesc: 'Base vertical refrigerada DOBE e carregador duplo OIVO para DualShock 4.',
    description:
      'Organize seu setup PS4 com a torre multifuncional DOBE com porta-jogos e coolers integrados ou o carregador duplo rápido OIVO para 2 controles DualShock 4.',
    image: '/assets/aistudio/Screenshot_20261126_210410_Instagram_8e0b5b65.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'ps4-dobe-stand', label: 'Multifunctional Cooling Stand DOBE', priceDelta: 0 },
      { id: 'ps4-oivo-dock', label: 'Controller Charging Stand OIVO', priceDelta: -40 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: '3 meses na loja',
    specs: [
      { label: 'Compatibilidade', value: 'PS4 Fat, Slim e Pro' },
      { label: 'Capacidade', value: 'Carrega 2 controles simultâneos' },
      { label: 'Extras', value: 'LED indicador de carga' },
    ],
  },
  {
    id: 'figures-one-piece',
    sku: 'CG-FIG-OP',
    name: 'Action Figures One Piece (Luffy & Zoro)',
    category: 'Colecionáveis',
    platform: 'Anime · Coleção',
    condition: 'Novo Lacrado',
    price: 149,
    shortDesc: 'Bonecos colecionáveis detalhados de Monkey D. Luffy e Roronoa Zoro com base.',
    description:
      'Action figures estilizadas dos Piratas do Chapéu de Palha com base expositora e pintura rica em detalhes para estantes e setups.',
    image: '/assets/aistudio/Screenshot_20261126_210135_Instagram_844a31a4.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'op-luffy', label: 'Monkey D. Luffy (Unidade)', priceDelta: 0 },
      { id: 'op-zoro', label: 'Roronoa Zoro (Unidade)', priceDelta: 0 },
      { id: 'op-dupla', label: 'Combo Luffy + Zoro', priceDelta: 120 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Produto conferido na entrega',
    specs: [
      { label: 'Franquia', value: 'One Piece' },
      { label: 'Material', value: 'PVC de alta densidade' },
      { label: 'Base', value: 'Inclusa' },
    ],
  },
  {
    id: 'figures-mario-classico',
    sku: 'CG-FIG-MARIO',
    name: 'Coleção Super Mario Bros & Bowser',
    category: 'Colecionáveis',
    platform: 'Nintendo · Coleção',
    condition: 'Novo Lacrado',
    price: 129,
    shortDesc: 'Mario, Luigi, Yoshi, Princesa Peach, Toad e Bowser em tamanho colecionável.',
    description:
      'Bonecos clássicos do universo Super Mario com ótimo tamanho e acabamento para decoração gamer ou presente. Consulte disponibilidade de cada personagem.',
    image: '/assets/aistudio/Screenshot_20261126_210240_Instagram_035e8c45.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'mario-unit', label: 'Personagem Individual', priceDelta: 0 },
      { id: 'mario-bowser', label: 'Dupla Mario + Bowser', priceDelta: 110 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Produto conferido na entrega',
    specs: [
      { label: 'Personagens', value: 'Mario, Luigi, Yoshi, Peach, Toad, Bowser' },
      { label: 'Acabamento', value: 'PVC colecionável' },
      { label: 'Vitrine', value: 'Disponível nas lojas' },
    ],
  },
  {
    id: 'figures-sonic-tails',
    sku: 'CG-FIG-SONIC',
    name: 'Action Figures Sonic & Tails',
    category: 'Colecionáveis',
    platform: 'SEGA · Coleção',
    condition: 'Novo Lacrado',
    price: 139,
    shortDesc: 'Dupla clássica Sonic the Hedgehog e Miles "Tails" Prower para coleção.',
    description:
      'Bonecos colecionáveis de Sonic e Tails em destaque no balcão da Cruel Games. Perfeitos para fãs da era SEGA Mega Drive e colecionadores.',
    image: '/assets/aistudio/Screenshot_20261126_210148_Instagram_8676f448.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'sonic-unit', label: 'Sonic ou Tails (Unidade)', priceDelta: 0 },
      { id: 'sonic-dupla', label: 'Dupla Sonic + Tails', priceDelta: 110 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Produto conferido na entrega',
    specs: [
      { label: 'Franquia', value: 'Sonic the Hedgehog' },
      { label: 'Material', value: 'Vinil / PVC resistente' },
      { label: 'Tamanho', value: 'Aprox. 22 cm' },
    ],
  },
  {
    id: 'figures-mario-kart',
    sku: 'CG-FIG-KART',
    name: 'Mario Kart & Luigi Kart Colecionáveis',
    category: 'Colecionáveis',
    platform: 'Nintendo · Coleção',
    condition: 'Novo Lacrado',
    price: 139,
    shortDesc: 'Karts detalhados do Mario e do Luigi com rodas livres e pintura vibrante.',
    description:
      'Miniaturas detalhadas de Mario e Luigi nos seus karts clássicos com pneus emborrachados e acabamento fiel ao game.',
    image: '/assets/aistudio/Screenshot_20261126_210123_Instagram_ebcc8047.jpg',
    imageFit: 'cover',
    variants: [
      { id: 'kart-single', label: 'Mario Kart ou Luigi Kart (Unidade)', priceDelta: 0 },
      { id: 'kart-dupla', label: 'Combo Mario + Luigi Kart', priceDelta: 110 },
    ],
    stockByStore: { loja1: true, loja2: true },
    warranty: 'Produto conferido na entrega',
    specs: [
      { label: 'Franquia', value: 'Mario Kart' },
      { label: 'Modelos', value: 'Kart Vermelho (Mario) / Verde (Luigi)' },
      { label: 'Vitrine', value: 'Pronta entrega' },
    ],
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
