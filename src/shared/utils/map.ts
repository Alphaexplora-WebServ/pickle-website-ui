/** Google's free embed. It needs no API key. */
export const mapEmbedUrl = (place: string) => `https://www.google.com/maps?q=${encodeURIComponent(place)}&z=16&output=embed`;

export const mapLink = (place: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
