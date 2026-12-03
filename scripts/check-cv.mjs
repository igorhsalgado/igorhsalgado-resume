// Verifica, em tempo de build, quais PDFs do CV existem em public/cv/ e grava
// src/app/content/cv-availability.ts. O botão "Baixar CV" só é renderizado para
// os idiomas cujo arquivo existe, para não gerar link quebrado.
import { existsSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = { pt: 'igor-salgado-cv.pdf', en: 'igor-salgado-cv-en.pdf' };

const available = Object.fromEntries(
  Object.entries(files).map(([lang, file]) => [lang, existsSync(join(root, 'public', 'cv', file))]),
);

const out = `// Arquivo gerado por scripts/check-cv.mjs. Não edite à mão.
import { Lang } from './model';

export const CV_AVAILABLE: Record<Lang, boolean> = ${JSON.stringify(available)};
`;

writeFileSync(join(root, 'src', 'app', 'content', 'cv-availability.ts'), out);
console.log(`CV: pt=${available.pt ? 'sim' : 'não'}, en=${available.en ? 'sim' : 'não'}`);
