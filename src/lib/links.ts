// Links in site.json still holding a placeholder (YOUR_HANDLE, VIDEO_ID…) are left off the
// site and out of the schema, so Google never sees a broken profile link. Fill them in and
// they appear automatically.
import site from '../data/site.json';

export const isReal = (url?: string) => !!url && !/YOUR_|VIDEO_ID|SHOW_ID/.test(url);
export const socials = site.socials.filter((s) => isReal(s.url));
export const listen = site.listen.filter((l) => isReal(l.url));

/** True once enquiries have somewhere to go (a Formspree form or an email in site.json). */
export const canBook = isReal(site.formEndpoint) || !!site.email;
