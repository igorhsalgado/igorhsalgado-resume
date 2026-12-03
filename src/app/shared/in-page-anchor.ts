/**
 * Âncoras da própria página (#sobre, #conteudo...) só rolam, sem recarregar.
 *
 * Os links são absolutos (base + página + #id) porque o <base href> faria um
 * "#id" puro apontar para a página em português. Sem JavaScript isso funciona
 * nas URLs canônicas; com JavaScript, este handler cobre também as variações
 * (/index.html, /?utm=...), em que o navegador recarregaria a página.
 */
export function handleInPageAnchor(event: MouseEvent, doc: Document): void {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = (event.target as Element | null)?.closest?.('a[href*="#"]');
  if (!(link instanceof HTMLAnchorElement) || link.target || link.hasAttribute('download')) return;

  const here = doc.location;
  const url = new URL(link.href, here.href);
  if (url.origin !== here.origin || samePage(url.pathname) !== samePage(here.pathname)) return;

  const id = decodeURIComponent(url.hash.slice(1));
  const target = id ? doc.getElementById(id) : doc.documentElement;
  if (!target) return;

  event.preventDefault();
  const view = doc.defaultView;
  view?.history.pushState(null, '', here.pathname + here.search + url.hash);
  if (id) {
    target.scrollIntoView();
    // Move o foco junto (importante para "Pular para o conteúdo").
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  } else {
    view?.scrollTo({ top: 0 });
  }
}

/** /en/index.html e /en/ são a mesma página. */
function samePage(pathname: string): string {
  return pathname.replace(/index\.html$/, '');
}
