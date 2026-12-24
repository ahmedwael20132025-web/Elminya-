import { ArchaeologicalSite, Language } from '../types/heritage';

function setMetaTag(selector: string, attribute: string, value: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property=')) {
      const match = selector.match(/property="([^"]+)"/);
      if (match) el.setAttribute('property', match[1]);
    } else if (selector.includes('name=')) {
      const match = selector.match(/name="([^"]+)"/);
      if (match) el.setAttribute('name', match[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attribute, value);
}

export function updateDocumentSEO(lang: Language, activeSite?: ArchaeologicalSite | null) {
  if (activeSite) {
    const title =
      lang === 'ar'
        ? `${activeSite.name.ar} — المنيا الخالدة | MINYA ETERNAL`
        : `${activeSite.name.en} — MINYA ETERNAL Archaeological Archive`;
    const description = activeSite.summary[lang];
    document.title = title;
    setMetaTag('meta[name="description"]', 'content', description);
    setMetaTag('meta[property="og:title"]', 'content', title);
    setMetaTag('meta[property="og:description"]', 'content', description);
    setMetaTag('meta[name="twitter:title"]', 'content', title);
    setMetaTag('meta[name="twitter:description"]', 'content', description);
    return;
  }

  const defaultTitle =
    lang === 'ar'
      ? 'المنيا الخالدة | MINYA ETERNAL — موسوعة آثار المنيا التفاعلية'
      : 'MINYA ETERNAL — Cinematic Archaeological Archive of Minya';
  const defaultDesc =
    lang === 'ar'
      ? 'رحلة عبر الزمن لاكتشاف كنوز الحضارة المصرية في محافظة المنيا. استكشف بني حسن وتل العمارنة وتونا الجبل والأشمونين بخريطة تفاعلية ومصادر موثقة.'
      : 'A cinematic journey across five historical eras exploring Beni Hasan, Tell el-Amarna, Tuna el-Gebel, Hermopolis Magna, and El-Bahnasa with interactive maps and verified sources.';

  document.title = defaultTitle;
  setMetaTag('meta[name="description"]', 'content', defaultDesc);
  setMetaTag('meta[property="og:title"]', 'content', defaultTitle);
  setMetaTag('meta[property="og:description"]', 'content', defaultDesc);
  setMetaTag('meta[name="twitter:title"]', 'content', defaultTitle);
  setMetaTag('meta[name="twitter:description"]', 'content', defaultDesc);
}
