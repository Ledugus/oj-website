import en from './en.json';
import fr from './fr.json';
// To add a language: copy en.json, translate it, and add it here.
const dictionaries = { en, fr };

export type Lang = keyof typeof dictionaries;
export const defaultLang: Lang = 'fr';
export const languages = Object.keys(dictionaries) as Lang[];

export function useTranslations(lang: Lang) {
    return (key: keyof typeof en): string => dictionaries[lang][key] ?? en[key];
}

/** Internal link that works with the GitHub Pages sub-folder and the language. */
export function link(lang: Lang, path = ''): string {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    const prefix = lang === defaultLang ? '' : `/${lang}`;
    return `${base}${prefix}/${path}`;
}

/** One version of each page per language. The default language has no prefix. */
export function languagePaths() {
    return languages.map((lang) => ({
        params: { lang: lang === defaultLang ? undefined : lang },
        props: { lang },
    }));
}

export function formatDate(date: Date, lang: Lang): string {
    return new Intl.DateTimeFormat(lang, {
        weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC',
    }).format(date);
}
