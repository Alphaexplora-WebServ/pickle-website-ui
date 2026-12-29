import { useAsync } from '../../../shared/hooks/useAsync';
import { apiService } from '../../../shared/models/apiService';
import { siteContent } from '../../../shared/models/siteContent';
import { mapEmbedUrl, mapLink } from '../../../shared/utils/map';

/** Called once by the Home page, which hands the result to its sections. */
export const useHomeViewModel = () => {
  const settings = useAsync(() => apiService.getSettings(), []);
  const courts = useAsync(() => apiService.getCourts(), []);
  const gallery = useAsync(() => apiService.getGallery(), []);
  const list = courts.data ?? [];
  const photos = (gallery.data ?? []).slice(0, 9);
  const covered = list.filter((c) => c.indoor).length;
  const address = settings.data?.address.trim() ?? '';
  const isSampleMap = !address || address === siteContent.map.placeholderAddress;
  const place = isSampleMap ? siteContent.map.samplePlace : address;
  // The name fills the width, whatever its length: on one line, or one word per line on phones.
  const name = settings.data?.businessName ?? '';
  const fit = (letters: number, gutter: number) => `min(calc((100vw - ${gutter}rem) / ${(Math.max(letters, 4) * 0.655).toFixed(2)}), 15rem)`;
  return {
    nameSizes: {
      '--name-line': fit(name.length, 12),
      '--name-stacked': fit(Math.max(...name.split(' ').map((w) => w.length)), 5.2),
    } as Record<string, string>,
    content: siteContent,
    map: { embedUrl: mapEmbedUrl(place), openUrl: settings.data?.mapUrl || mapLink(place), isSample: isSampleMap },
    settings: settings.data,
    courts: list,
    photos,
    gallerySlots: photos.length
      ? photos.map((p) => ({ key: p.id, url: p.url, caption: p.caption }))
      : siteContent.gallery.map((p) => ({ key: p.caption, ...p })),
    hasClubPhotos: photos.length > 0,
    aboutPhoto: photos[0]?.url ?? siteContent.about.photo,
    isLoading: settings.isLoading || courts.isLoading,
    error: settings.error ?? courts.error,
    lowestRate: list.length ? Math.min(...list.map((c) => c.rateDay)) : null,
    coverLabel: covered === list.length ? 'All indoor' : covered === 0 ? 'All open air' : `${covered} indoor, ${list.length - covered} open air`,
  };
};

export type HomeViewModel = ReturnType<typeof useHomeViewModel>;
