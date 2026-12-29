// Logos em public/img/logos/<arquivo>.png. `nome` vira o texto alternativo da logo.
// Parceiro sem `arquivo` aparece só com o nome escrito (ainda sem logo).
// `link`: site ou Instagram da marca (https). Com link, a logo do rodapé vira link e abre em outra aba.
// Apoios: `proporcao` (largura/altura) e `tinta` (fração preenchida do desenho) saem de scripts/medir-logos.py.
// Com elas o rodapé dá a cada apoio a mesma área preenchida, para nenhuma marca parecer maior que outra.
export interface Parceiro { nome: string; arquivo?: string; link?: string; proporcao?: number; tinta?: number; ajuste?: number }

// Área preenchida (px²) que cada logo de apoio ocupa no rodapé.
// `ajuste` é a exceção pedida pelo Fellipe: o Hostel Igatu fica um pouco maior, do tamanho da Larikinha.
export const AREA_APOIO = 900;
export const alturaApoio = (p: Parceiro) => Math.round(Math.sqrt(AREA_APOIO / (p.proporcao! * p.tinta!)) * (p.ajuste ?? 1));

export const REALIZACAO: Parceiro[] = [
  { nome: 'IgatuLands', arquivo: 'igatulands' },
];

export const PATROCINIO: Parceiro[] = [{ nome: 'Km10 Sport', arquivo: 'km10', link: 'https://km10sports.com/' }];

export const APOIOS: Parceiro[] = [
  { nome: 'IgatuBoulder Social', arquivo: 'igatuboulder-social', proporcao: 2.392, tinta: 0.403 },
  { nome: 'Larikinha', arquivo: 'larikinha', link: 'https://www.instagram.com/larikinha.larikinha/', proporcao: 1.032, tinta: 0.510 },
  { nome: 'Prefeitura de Andaraí', arquivo: 'andarai', link: 'https://www.andarai.ba.gov.br/', proporcao: 1.188, tinta: 0.291 },
  { nome: 'Hostel Igatu', arquivo: 'hostel-igatu', link: 'https://www.instagram.com/hosteligatu/', proporcao: 1.000, tinta: 0.678, ajuste: 1.14 },
  { nome: 'Woodtropia', arquivo: 'woodtropia', link: 'https://www.woodtropia.com/', proporcao: 2.966, tinta: 0.252 },
  { nome: 'Gênesis', arquivo: 'genesis', link: 'https://www.instagram.com/genesisclimb/', proporcao: 1.026, tinta: 0.272 },
  { nome: 'Bendito', arquivo: 'bendito', link: 'https://www.instagram.com/benditolencois/', proporcao: 1.256, tinta: 0.185 },
  { nome: 'Fullcrimp', arquivo: 'fullcrimp', link: 'https://www.fullcrimp.com.br/', proporcao: 2.295, tinta: 0.394 },
  { nome: '4climb', arquivo: '4climb', link: 'https://www.4climb.com.br/', proporcao: 3.784, tinta: 0.392 },
];
