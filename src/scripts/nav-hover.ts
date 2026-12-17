// Header nav hover options for review: &nav=1..4. 0 (default) = the current stepped white block.
export function navHover(header: HTMLElement, sel: string, initBlockFx: (root?: ParentNode) => void) {
  // the pick sticks for the browser tab, so it carries across pages while browsing the lab
  const q = (location.search.match(/[?&]nav=(\d)/) || [])[1];
  if (q) sessionStorage.setItem('sy-nav', q);
  const n = q || sessionStorage.getItem('sy-nav') || '0';
  header.dataset.nav = n;
  if (n === '4') { header.querySelectorAll<HTMLElement>(sel).forEach((a) => (a.dataset.blockfx = 'sy')); initBlockFx(header); }
}
