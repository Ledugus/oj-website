// The only place that reads the content folder. Pages call these functions.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/utils';

export type Artist = CollectionEntry<'artists'>;
export type Show = Artist['data']['shows'][number] & { artist: Artist };
export type Day = { date: Date; id: string; shows: Show[] };

export async function getArtists(): Promise<Artist[]> {
    const artists = await getCollection('artists');
    return artists.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

/** All shows, grouped by day and sorted by time. */
export async function getProgram(): Promise<Day[]> {
    const shows = (await getArtists()).flatMap((artist) =>
        artist.data.shows.map((show) => ({ ...show, artist })),
    );
    shows.sort((a, b) => a.date.getTime() - b.date.getTime() || a.time.localeCompare(b.time));

    const days: Day[] = [];
    for (const show of shows) {
        const id = show.date.toISOString().slice(0, 10);
        if (days.at(-1)?.id !== id) days.push({ date: show.date, id, shows: [] });
        days.at(-1)!.shows.push(show);
    }
    return days;
}

/** Biography in the asked language, otherwise in the default one. */
export async function getBio(slug: string, lang: Lang) {
    return (await getEntry('bios', `${slug}/${lang}`)) ?? (await getEntry('bios', `${slug}/${defaultLang}`));
}

export async function getPartners() {
    const partners = await getCollection('partners');
    return partners.sort((a, b) => a.data.order - b.data.order);
}

/** Latest news first, in the asked language, otherwise in the default one. */
export async function getNews(lang: Lang, limit = 3) {
    const all = await getCollection('news');
    const inLang = all.filter((n) => n.id.startsWith(`${lang}/`));
    const list = inLang.length ? inLang : all.filter((n) => n.id.startsWith(`${defaultLang}/`));
    return list.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()).slice(0, limit);
}
/** Ordered blocks in the asked language, otherwise in the default one. */
export async function getBlocks<C extends 'about' | 'info'>(collection: C, lang: Lang) {
    const all = await getCollection(collection);
    const inLang = all.filter((b) => b.id.startsWith(`${lang}/`));
    const list = inLang.length ? inLang : all.filter((b) => b.id.startsWith(`${defaultLang}/`));
    return list.sort((a, b) => a.data.order - b.data.order);
}
