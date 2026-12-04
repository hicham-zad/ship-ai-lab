// Audits app guide pages (Affirmella, SNLE Prep, any subdomain section) on the running dev server. Playbook: docs/guide-pages-playbook.md.
//
//   npx next dev -p 3457                       (in another terminal)
//   node scripts/guide-audit.mjs http://nurseprep.localhost:3457/snle-exam http://affirmella.localhost:3457/methods/369-method ...
//
// Checks per page: HTTP 200, one <h1>, <title> length, meta description 70-155, every <img> has alt AND title, every <a> has title,
// no missing space after </strong>/</a>/</em>, word count of <main>, Article + BreadcrumbList + FAQPage JSON-LD, author "Hicham Zaidi",
// a sources list, <html lang>, hreflang alternates. Exits 1 if any page fails a hard check.

const urls = process.argv.slice(2);
if (!urls.length) {
  console.error('Usage: node scripts/guide-audit.mjs <url> [url...]');
  process.exit(2);
}

const strip = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
let failed = 0;

for (const url of urls) {
  const res = await fetch(url);
  const html = await res.text();
  const main = (html.match(/<main class="guide-article">([\s\S]*?)<\/main>/) ?? [])[1] ?? '';
  const words = strip(main).split(/\s+/).filter(Boolean).length;
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) ?? [])[1] ?? '';
  const desc = (html.match(/name="description" content="([^"]*)"/) ?? [])[1] ?? '';
  const imgs = html.match(/<img\b[^>]*>/g) ?? [];
  const badImgs = imgs.filter((i) => !/\balt="[^"]+"/.test(i) || !/\btitle="[^"]+"/.test(i));
  const links = html.match(/<a\b[^>]*>/g) ?? [];
  const untitled = links.filter((l) => !/\btitle="/.test(l));
  const noSpace = main.match(/(?:<\/strong>|<\/a>|<\/em>)[A-Za-z(][^<]{0,12}/g) ?? [];
  const h1 = (html.match(/<h1\b/g) ?? []).length;
  const ld = (html.match(/application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g) ?? []).join(' ');
  const hreflang = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)"/g)].map((m) => m[1]);
  const lang = (html.match(/<html[^>]*lang="([^"]+)"/) ?? [])[1];

  const hard = [];
  const soft = [];
  if (res.status !== 200) hard.push(`HTTP ${res.status}`);
  if (h1 !== 1) hard.push(`${h1} h1`);
  if (badImgs.length) hard.push(`${badImgs.length} img without alt+title`);
  if (untitled.length) hard.push(`${untitled.length} links without title`);
  if (noSpace.length) hard.push(`missing space: ${noSpace.slice(0, 2).join(' | ')}`);
  if (!/"Article"/.test(ld)) hard.push('no Article schema');
  if (!/"BreadcrumbList"/.test(ld)) hard.push('no BreadcrumbList schema');
  if (!/"FAQPage"/.test(ld)) hard.push('no FAQPage schema');
  if (!/Hicham Zaidi/.test(html)) hard.push('no author');
  if (!/[Ss]ources|المصادر/.test(main)) hard.push('no sources');
  if (desc.length < 70 || desc.length > 155) hard.push(`description ${desc.length} chars`);
  if (lang === 'en' && title.length > 60) soft.push(`title ${title.length} chars`);
  if (words < 1200) soft.push(`only ${words} words`);

  if (hard.length) failed++;
  console.log(`${hard.length ? 'FAIL' : 'ok  '} ${url}`);
  console.log(`     ${words} words · ${imgs.length} img · ${links.length} links · lang ${lang} · hreflang [${hreflang.join(',')}] · title ${title.length} · desc ${desc.length}`);
  for (const h of hard) console.log(`     ✗ ${h}`);
  for (const s of soft) console.log(`     ~ ${s}`);
}
process.exit(failed ? 1 : 0);
