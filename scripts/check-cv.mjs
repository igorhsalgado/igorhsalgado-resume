// Verifica quais PDFs do CV existem em public/cv/ e roda o Angular CLI com
// --define ngCvAvailable={...}. O botão "Baixar CV" só aparece no idioma cujo
// arquivo existe, para não gerar link quebrado.
//
// Uso: node scripts/check-cv.mjs build|serve [outros argumentos do ng]
// Rodando `ng build`/`ng serve` direto, vale o padrão de
// src/app/content/cv-availability.ts (nenhum CV).
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = { pt: 'igor-salgado-cv.pdf', en: 'igor-salgado-cv-en.pdf' };

const available = Object.fromEntries(
  Object.entries(files).map(([lang, file]) => [lang, existsSync(join(root, 'public', 'cv', file))]),
);
console.log(`CV: pt=${available.pt ? 'sim' : 'não'}, en=${available.en ? 'sim' : 'não'}`);

const ng = join(root, 'node_modules', '@angular', 'cli', 'bin', 'ng.js');
const args = [ng, ...process.argv.slice(2), '--define', `ngCvAvailable=${JSON.stringify(available)}`];
const result = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
process.exit(result.status ?? 1);
