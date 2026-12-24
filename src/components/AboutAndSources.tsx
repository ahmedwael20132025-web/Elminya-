import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { SOURCE_REFERENCES } from '../data/storiesAndFacts';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { FloatingEmberField, TextMaskReveal } from './MotionPrimitives';

export const AboutAndSources: React.FC = () => {
  const { lang, t } = useApp();
  const { reducedMotion } = useMotionProfile();

  const categoryLabel = (cat: string) => {
    switch (cat) {
      case 'official':
        return t('جهات رسمية', 'Official Institutions');
      case 'academic':
        return t('جامعات وبعثات بحثية', 'Academic & Missions');
      case 'museum':
        return t('متاحف دولية', 'Museums');
      default:
        return t('مراجع وموسوعات', 'Encyclopedic Records');
    }
  };

  return (
    <section
      id="sources"
      className="relative py-20 md:py-28 bg-[#12100d] border-t border-[#261f17] overflow-hidden"
    >
      <FloatingEmberField />
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 space-y-20">
        {/* About the Project */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <TextMaskReveal>
              <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
                {t('عن المشروع ومنهجية التوثيق', 'About & Methodology')}
              </p>
            </TextMaskReveal>
            <TextMaskReveal delay={0.08}>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-[#f5f0e6] leading-tight">
                {t('الدقة التاريخية أولاً', 'Historical Integrity First')}
              </h2>
            </TextMaskReveal>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[15px] md:text-base text-[#d2c8b6] leading-[1.85]">
            <p>
              {t(
                'صُمم مشروع «المنيا الخالدة — MINYA ETERNAL» ليكون موسوعة رقمية تفاعلية وبصرية تبرز القيمة العالمية لآثار محافظة المنيا عبر خمس حقب متعاقبة، بلغة عربية وإنجليزية واضحة وموجهة للسياح والباحثين والطلاب.',
                'MINYA ETERNAL is crafted as a bilingual digital encyclopedia illuminating Minya’s layered heritage across five historical eras for travelers, researchers, and students.'
              )}
            </p>
            <p>
              {t(
                'تلتزم المنصة بثلاث قواعد تحريرية صارمة: أولاً، عدم اختراع أسعار تذاكر أو مواعيد زيارة أو حقائق أثرية غير موثقة. ثانياً، إسناد الإحداثيات والمعلومات إلى مصادر رسمية أو جامعية معروفة. ثالثاً، عرض صور فوتوغرافية ميدانية حقيقية عبر Wikimedia Commons مع بديل محلي تلقائي يضمن استمرار التجربة دون اتصال.',
                'The platform follows three strict editorial commitments: zero fabricated ticket fees, hours, or unverified claims; transparent attribution to official and academic sources; and real documentary field photography via Wikimedia Commons with an automatic local fallback for offline resilience.'
              )}
            </p>
          </div>
        </div>

        {/* Categorized Sources Table */}
        <div className="pt-14 border-t border-[#2f261c]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#c8a252] mb-2">
                {t('المصادر والمراجع', 'Sources & Bibliography')}
              </p>
              <h3 className="font-display text-2xl md:text-4xl font-bold text-[#f5f0e6]">
                {t('قائمة المراجع المعتمدة', 'Verified Reference Index')}
              </h3>
            </div>
            <p className="text-xs text-[#a89b87] tabular-nums">
              {t('عدد المراجع المدرجة:', 'Listed references:')} {SOURCE_REFERENCES.length}
            </p>
          </div>

          <div className="divide-y divide-[#282018] border-y border-[#2f261c]">
            {SOURCE_REFERENCES.map((src, idx) => (
              <motion.div
                key={src.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
                whileHover={{ x: lang === 'ar' ? -4 : 4 }}
                className="py-5 px-2 -mx-2 rounded hover:bg-[#171411]/80 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline transition-colors"
              >
                <div className="md:col-span-2 text-xs text-[#c8a252]">
                  {categoryLabel(src.category)}
                </div>
                <div className="md:col-span-4">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm md:text-[15px] font-medium text-[#f5f0e6] hover:text-[#e3c47a] transition-colors"
                  >
                    <span>{src.title[lang]}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#c8a252]" aria-hidden="true" />
                  </a>
                  <p className="text-xs text-[#9c8f7b] mt-0.5">{src.organization}</p>
                </div>
                <div className="md:col-span-6 text-sm text-[#c9b48f] leading-relaxed">
                  {src.scope[lang]}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
