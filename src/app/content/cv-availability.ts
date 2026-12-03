import { Lang } from './model';

/** Preenchido no build por scripts/check-cv.mjs (--define); ausente em `ng build` direto. */
declare const ngCvAvailable: Record<Lang, boolean> | undefined;

/** Quais idiomas têm o PDF do CV em public/cv/. Padrão: nenhum. */
export const CV_AVAILABLE: Record<Lang, boolean> =
  typeof ngCvAvailable !== 'undefined' ? ngCvAvailable : { pt: false, en: false };
