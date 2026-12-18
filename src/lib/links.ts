// The same views render the live pages (/, /work, ...) and the review copies under /lab.
// L() keeps every link inside whichever set the visitor is browsing.
export function linker(url: URL) {
  const lab = url.pathname.startsWith('/lab');
  const L = (h: string) => (lab ? `/lab${h}` : h);
  const HOME = lab ? '/lab/home/?skip' : '/';
  return { lab, L, HOME };
}
