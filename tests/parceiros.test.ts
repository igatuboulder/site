import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { REALIZACAO, PATROCINIO, APOIOS, AREA_APOIO, alturaApoio } from '../src/data/parceiros';

describe('parceiros', () => {
  it('Bendito está entre os apoios', () => {
    expect(APOIOS.map((p) => p.nome)).toContain('Bendito');
  });

  it('toda logo listada existe em public/img/logos', () => {
    for (const p of [...REALIZACAO, ...PATROCINIO, ...APOIOS]) {
      if (p.arquivo) expect(existsSync(`public/img/logos/${p.arquivo}.png`), p.arquivo).toBe(true);
    }
  });

  it('todo parceiro tem nome (vira o texto alternativo da logo)', () => {
    for (const p of [...REALIZACAO, ...PATROCINIO, ...APOIOS]) expect(p.nome.trim()).not.toBe('');
  });
});

describe('destaque de realização e patrocínio no rodapé', () => {
  const ler = async () => (await import('node:fs')).readFileSync('src/layouts/Base.astro', 'utf8');
  const altura = (b: string, sel: string) => Number(b.match(new RegExp(`\\${sel} img \\{ height: (\\d+)px`))?.[1]);

  it('realização e patrocínio ficam bem maiores que os apoios (pelo menos 40%)', async () => {
    const b = await ler();
    expect(b).toMatch(/\['Realização', REALIZACAO, 'realizacao'\]/);
    expect(b).toMatch(/\['Patrocínio', PATROCINIO, 'patrocinio'\]/);
    const apoio = altura(b, '.grupo');
    expect(altura(b, '.realizacao') / apoio).toBeGreaterThanOrEqual(1.4);
    expect(altura(b, '.patrocinio') / apoio).toBeGreaterThanOrEqual(1.4);
  });

  it('patrocínio é o maior de todos', async () => {
    const b = await ler();
    expect(altura(b, '.patrocinio')).toBeGreaterThan(altura(b, '.realizacao'));
  });
});

describe('Km10 com ainda mais destaque e links das marcas', () => {
  it('logo da Km10 tem pelo menos 1,9× a altura dos apoios', async () => {
    const b = (await import('node:fs')).readFileSync('src/layouts/Base.astro', 'utf8');
    const apoio = Number(b.match(/\.grupo img \{ height: (\d+)px/)?.[1]);
    const pat = Number(b.match(/\.patrocinio img \{ height: (\d+)px/)?.[1]);
    expect(pat / apoio).toBeGreaterThanOrEqual(1.9);
  });

  it('link de parceiro, quando existe, é https', () => {
    for (const p of [...REALIZACAO, ...PATROCINIO, ...APOIOS]) if (p.link) expect(p.link, p.nome).toMatch(/^https:\/\//);
  });

  it('o rodapé transforma a logo em link para a marca, abrindo em outra aba', async () => {
    const b = (await import('node:fs')).readFileSync('src/layouts/Base.astro', 'utf8');
    expect(b).toMatch(/href=\{p\.link\}/);
    expect(b).toMatch(/target="_blank" rel="noopener"/);
  });
});

describe('Fullcrimp entre os apoios', () => {
  it('Fullcrimp é apoio, com logo e link para o site oficial da marca', () => {
    const f = APOIOS.find((p) => p.nome === 'Fullcrimp');
    expect(f?.arquivo).toBe('fullcrimp');
    expect(f?.link).toBe('https://www.fullcrimp.com.br/');
  });

  it('Fullcrimp fica só em Apoio', () => {
    expect([...REALIZACAO, ...PATROCINIO].map((p) => p.nome)).not.toContain('Fullcrimp');
  });
});

describe('Instagram centralizado embaixo do patrocínio', () => {
  it('a base do rodapé usa as mesmas colunas dos parceiros e centraliza o Instagram', async () => {
    const b = (await import('node:fs')).readFileSync('src/layouts/Base.astro', 'utf8');
    const cols = 'grid-template-columns: var(--col-realizacao) var(--col-patrocinio) minmax(0, 1fr)';
    expect(b.match(/\.parceiros \{[^}]*\}/)?.[0]).toContain(cols);
    expect(b.match(/\.base \{[^}]*\}/)?.[0]).toContain(cols);
    expect(b).toMatch(/\.col-ig \{ text-align: center; \}/);
  });
});

describe('IgatuBoulder Social entre os apoios', () => {
  it('Social sai de Realização e entra em Apoio', () => {
    expect(REALIZACAO.map((p) => p.nome)).not.toContain('IgatuBoulder Social');
    expect(APOIOS.map((p) => p.nome)).toContain('IgatuBoulder Social');
  });
});

describe('links das marcas', () => {
  it('todas as marcas com site levam ao site; IgatuLands e Social não têm link', async () => {
    const { REALIZACAO, PATROCINIO, APOIOS } = await import('../src/data/parceiros');
    const todos = [...REALIZACAO, ...PATROCINIO, ...APOIOS];
    const semLink = todos.filter((p) => !p.link).map((p) => p.nome).sort();
    expect(semLink).toEqual(['IgatuBoulder Social', 'IgatuLands']);
  });
});

describe('link da Gênesis', () => {
  it('vai para o Instagram (site ainda em construção)', () => {
    const todos = [...REALIZACAO, ...PATROCINIO, ...APOIOS];
    expect(todos.find((p) => p.nome === 'Gênesis')?.link).toBe('https://www.instagram.com/genesisclimb/');
  });
});

describe('4climb entre os apoios', () => {
  it('4climb é apoio, com logo e link para o site oficial da marca', () => {
    const f = APOIOS.find((p) => p.nome === '4climb');
    expect(f?.arquivo).toBe('4climb');
    expect(f?.link).toBe('https://www.4climb.com.br/');
  });

  it('4climb fica só em Apoio, depois da Fullcrimp', () => {
    expect([...REALIZACAO, ...PATROCINIO].map((p) => p.nome)).not.toContain('4climb');
    const nomes = APOIOS.map((p) => p.nome);
    expect(nomes.indexOf('4climb')).toBe(nomes.indexOf('Fullcrimp') + 1);
  });
});

describe('apoios com o mesmo peso visual (área preenchida igual)', () => {
  const dims = (arquivo: string) => {
    const b = readFileSync(`public/img/logos/${arquivo}.png`);
    return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  };

  it('todo apoio com logo tem proporção e tinta medidas', () => {
    for (const p of APOIOS.filter((p) => p.arquivo)) {
      expect(p.proporcao, p.nome).toBeGreaterThan(0);
      expect(p.tinta, p.nome).toBeGreaterThan(0);
      expect(p.tinta, p.nome).toBeLessThanOrEqual(1);
    }
  });

  it('a proporção anotada bate com o arquivo da logo', () => {
    for (const p of APOIOS.filter((p) => p.arquivo)) {
      const { w, h } = dims(p.arquivo!);
      expect(Math.abs(p.proporcao! - w / h) / (w / h), p.nome).toBeLessThan(0.01);
    }
  });

  it('cada logo de apoio ocupa a mesma área preenchida no rodapé (±6%)', () => {
    for (const p of APOIOS.filter((p) => p.arquivo)) {
      const h = alturaApoio(p);
      const area = (h * h * p.proporcao! * p.tinta!) / (p.ajuste ?? 1) ** 2;
      expect(Math.abs(area - AREA_APOIO) / AREA_APOIO, `${p.nome}: ${h}px`).toBeLessThan(0.06);
    }
  });

  it('o rodapé usa a altura calculada nas logos de apoio', () => {
    const b = readFileSync('src/layouts/Base.astro', 'utf8');
    expect(b).toMatch(/alturaApoio\(p\)/);
  });
});

describe('Hostel Igatu um pouco maior, do tamanho da Larikinha', () => {
  it('o selo do Hostel tem a altura do selo da Larikinha (±2 px)', () => {
    const h = APOIOS.find((p) => p.nome === 'Hostel Igatu')!;
    const l = APOIOS.find((p) => p.nome === 'Larikinha')!;
    expect(Math.abs(alturaApoio(h) - alturaApoio(l))).toBeLessThanOrEqual(2);
  });

  it('só o Hostel tem ajuste fino', () => {
    expect(APOIOS.filter((p) => p.ajuste).map((p) => p.nome)).toEqual(['Hostel Igatu']);
  });
});
