#!/usr/bin/env node
/**
 * Checagem de SEO do build pré-renderizado.
 *
 * Roda DEPOIS do `ng build` e inspeciona os arquivos gerados em
 * dist/portifolio-marcos-restaurador/browser. Sai com código 1 se houver erro.
 *
 * Uso:
 *   node scripts/check-seo.mjs            -> domínio placeholder gera AVISO
 *   node scripts/check-seo.mjs --strict   -> domínio placeholder gera ERRO
 *   (ou SEO_STRICT=1)
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = 'dist/portifolio-marcos-restaurador/browser';
const PLACEHOLDER = 'SEU-DOMINIO';
const STRICT = process.argv.includes('--strict') || process.env.SEO_STRICT === '1';

const erros = [];
const avisos = [];
const ok = [];

const check = (condicao, mensagem) => (condicao ? ok.push(mensagem) : erros.push(mensagem));

const ler = (arquivo) => readFileSync(join(DIST, arquivo), 'utf8');
const metaContent = (html, atributo, valor) =>
  html.match(new RegExp(`<meta[^>]*${atributo}="${valor}"[^>]*content="([^"]*)"`, 'i'))?.[1];
const isUrlAbsoluta = (url) => typeof url === 'string' && /^https:\/\/\S+$/.test(url);

// 1. index.html existe
if (!existsSync(join(DIST, 'index.html'))) {
  console.error(`✖ ${DIST}/index.html não encontrado. Rode "ng build" antes.`);
  process.exit(1);
}
const html = ler('index.html');
ok.push('index.html gerado');

// 2. Idioma
check(/<html[^>]*lang="pt-BR"/i.test(html), '<html lang="pt-BR">');

// 3. Título
const titulo = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() ?? '';
check(titulo.length >= 10 && titulo.length <= 70, `<title> entre 10 e 70 caracteres (atual: ${titulo.length})`);

// 4. Meta description
const descricao = metaContent(html, 'name', 'description') ?? '';
check(
  descricao.length >= 50 && descricao.length <= 160,
  `meta description entre 50 e 160 caracteres (atual: ${descricao.length})`,
);

// 5. Canonical e Open Graph com URLs absolutas
const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i)?.[1];
check(isUrlAbsoluta(canonical), 'link canonical com URL absoluta');
check(!!metaContent(html, 'property', 'og:title'), 'og:title presente');
check(!!metaContent(html, 'property', 'og:description'), 'og:description presente');
check(isUrlAbsoluta(metaContent(html, 'property', 'og:image')), 'og:image com URL absoluta');
check(isUrlAbsoluta(metaContent(html, 'property', 'og:url')), 'og:url com URL absoluta');

// 6. Exatamente um <h1>
const qtdH1 = (html.match(/<h1[\s>]/gi) ?? []).length;
check(qtdH1 === 1, `exatamente um <h1> (atual: ${qtdH1})`);

// 7. Conteúdo pré-renderizado (prova de que o SSG funcionou)
check(/id="servicos"/.test(html), 'seção #servicos presente no HTML (pré-renderização ok)');
check(/id="sobre"/.test(html), 'seção #sobre presente no HTML (pré-renderização ok)');

// 8. JSON-LD
const blocoLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
if (!blocoLd) {
  erros.push('JSON-LD (dados estruturados) presente');
} else {
  try {
    const ld = JSON.parse(blocoLd);
    check(!!ld['@type'] && !!ld.name && !!ld.telephone, 'JSON-LD válido com @type, name e telephone');
  } catch (e) {
    erros.push(`JSON-LD com JSON inválido: ${e.message}`);
  }
}

// 9. robots.txt
if (existsSync(join(DIST, 'robots.txt'))) {
  check(/^Sitemap:\s*https:\/\/\S+/im.test(ler('robots.txt')), 'robots.txt aponta para o sitemap');
} else {
  erros.push('robots.txt existe');
}

// 10. sitemap.xml
if (existsSync(join(DIST, 'sitemap.xml'))) {
  check(/<loc>https:\/\/[^<]+<\/loc>/i.test(ler('sitemap.xml')), 'sitemap.xml com ao menos uma <loc> absoluta');
} else {
  erros.push('sitemap.xml existe');
}

// 11. Domínio placeholder esquecido
const TEXTO = new Set(['.html', '.txt', '.xml', '.js', '.css', '.json']);
const listar = (dir) =>
  readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    return statSync(caminho).isDirectory() ? listar(caminho) : [caminho];
  });
const comPlaceholder = listar(DIST)
  .filter((f) => TEXTO.has(extname(f)) && readFileSync(f, 'utf8').includes(PLACEHOLDER))
  .map((f) => f.replaceAll('\\', '/').replace(`${DIST}/`, ''));

if (comPlaceholder.length === 0) {
  ok.push(`nenhum "${PLACEHOLDER}" esquecido`);
} else {
  const msg = `"${PLACEHOLDER}" ainda presente em: ${comPlaceholder.join(', ')}`;
  (STRICT ? erros : avisos).push(msg);
}

// Relatório
console.log('\nChecagem de SEO\n');
ok.forEach((m) => console.log(`  ✔ ${m}`));
avisos.forEach((m) => console.log(`  ⚠ ${m}`));
erros.forEach((m) => console.log(`  ✖ ${m}`));
console.log(`\n${ok.length} ok, ${avisos.length} aviso(s), ${erros.length} erro(s)\n`);

process.exit(erros.length > 0 ? 1 : 0);
