import settings from '../content/settings/site.json';

const s = settings as { bunnyLibraryId?: string; showreelBunnyId?: string; showreelVimeoId?: string };
export const BUNNY_LIBRARY_ID = s.bunnyLibraryId || '';

export interface VideoRef { bunnyVideoId?: string; vimeoId?: string }

/** Embed URL for the modal player. Bunny Stream first, Vimeo only as a fallback while migrating. */
export function embedUrl(v: VideoRef | undefined): string {
  if (!v) return '';
  if (v.bunnyVideoId && BUNNY_LIBRARY_ID) {
    return `https://iframe.mediadelivery.net/embed/${BUNNY_LIBRARY_ID}/${v.bunnyVideoId}?autoplay=true&preload=true&responsive=true`;
  }
  if (v.vimeoId) {
    const [id, hash] = v.vimeoId.split('/');
    return `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0${hash ? `&h=${hash}` : ''}`;
  }
  return '';
}

export const showreel: VideoRef = { bunnyVideoId: s.showreelBunnyId, vimeoId: s.showreelVimeoId };
