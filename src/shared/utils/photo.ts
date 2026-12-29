/** Every brand picture exists in a small and a large copy, name-900.webp and name-1800.webp. Vite adds a hash, so browsers can keep them for good. */
const files = import.meta.glob<string>('../../assets/photos/*.webp', { eager: true, query: '?url', import: 'default' });
const urlOf = (name: string, width: number) => files[`../../assets/photos/${name}-${width}.webp`];

const sets = new Map<string, string>();

export const brandPhoto = (name: string) => {
  const large = urlOf(name, 1800);
  sets.set(large, `${urlOf(name, 900)} 900w, ${large} 1400w`);
  return large;
};

/** Lets phones download the smaller copy. Photos uploaded in Admin are already compressed and have one size. */
export const photoSrcSet = (url: string) => sets.get(url);
