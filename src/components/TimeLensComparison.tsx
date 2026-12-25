import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { REAL_WIKIMEDIA_PHOTOS } from '../data/assets';
import { useApp } from '../utils/i18n';
import { SafeImage } from './SafeImage';

const COMPARISON_PAIRS = [
  {
    id: 'pharaonic-greco',
    title: { ar: 'مصر القديمة ↔ العصر اليوناني الروماني', en: 'Ancient Egypt ↔ Greco-Roman' },
    leftImg: REAL_WIKIMEDIA_PHOTOS.amarnaTemple,
    leftLabel: { ar: 'معبد آتون الصغير · تل العمارنة', en: 'Small Aten Temple · Tell el-Amarna' },
    rightImg: REAL_WIKIMEDIA_PHOTOS.tunaPetosiris,
    rightLabel: { ar: 'مقبرة بيتوزيريس · تونا الجبل', en: 'Tomb of Petosiris · Tuna el-Gebel' },
    note: {
      ar: 'اسحب الفاصل لمقارنة أطلال عمارة آتون في تل العمارنة مع واجهة مقبرة بيتوزيريس في تونا الجبل.',
      en: 'Drag the lens to compare the ruins of the Small Aten Temple at Amarna with the Tomb of Petosiris at Tuna el-Gebel.',
    },
  },
  {
    id: 'coptic-islamic',
    title: { ar: 'التراث القبطي ↔ تراث البهنسا', en: 'Coptic Heritage ↔ El-Bahnasa' },
    leftImg: REAL_WIKIMEDIA_PHOTOS.deirAdraChurch,
    leftLabel: { ar: 'كنيسة السيدة العذراء · جبل الطير', en: 'Church of the Virgin Mary · Gabal el-Teir' },
    rightImg: REAL_WIKIMEDIA_PHOTOS.bahnasaOsireion,
    rightLabel: { ar: 'أطلال البهنسا · أوكسيرينخوس', en: 'El-Bahnasa Ruins · Oxyrhynchus' },
    note: {
      ar: 'قارن بين العمارة الديرية التاريخية في شرق النيل وآثار البهنسا الممتدة على حافة الصحراء الغربية.',
      en: 'Contrast historic east-bank monastic architecture with the ancient western desert site of El-Bahnasa.',
    },
  },
  {
    id: 'ancient-modern',
    title: { ar: 'المقابر الصخرية ↔ المتاحف المعاصرة', en: 'Rock-Cut Tombs ↔ Modern Museums' },
    leftImg: REAL_WIKIMEDIA_PHOTOS.beniHasan,
    leftLabel: { ar: 'مقابر بني حسن · الدولة الوسطى', en: 'Beni Hasan · Middle Kingdom' },
    rightImg: REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum,
    rightLabel: { ar: 'متحف إخناتون (آتون) · على النيل', en: 'Akhenaten (Aten) Museum · On the Nile' },
    note: {
      ar: 'من نحت الجبل قبل آلاف السنين إلى العمارة المتحفية المعاصرة لحفظ الذاكرة الأثرية في المنيا.',
      en: 'From limestone cliffs carved millennia ago to contemporary museum preservation along the Nile.',
    },
  },
];

export const TimeLensComparison: React.FC = () => {
  const { lang, t } = useApp();
  const [pairId, setPairId] = useState(COMPARISON_PAIRS[0].id);
  const [percent, setPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const pair = COMPARISON_PAIRS.find((p) => p.id === pairId) ?? COMPARISON_PAIRS[0];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(96, Math.max(4, raw)));
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-10 pt-16 border-t border-[#261f17]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-2">
            {t('عدسة الزمن التفاعلية', 'Interactive Time Lens')}
          </p>
          <h3 className="font-display text-2xl md:text-4xl font-bold text-[#f5f0e6]">
            {t('قارن بين العصور بسحبة واحدة', 'Compare Eras with One Swipe')}
          </h3>
          <p className="mt-2 text-sm text-[#c9b48f]">{pair.note[lang]}</p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {COMPARISON_PAIRS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setPairId(item.id);
                setPercent(50);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                pairId === item.id
                  ? 'bg-[#c8a252] text-[#0e0d0b]'
                  : 'bg-[#171411] text-[#c9b48f] border border-[#2f261c] hover:text-[#f5f0e6]'
              }`}
            >
              {item.title[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Draggable Split-Screen Curtain (explicit LTR coordinates so drag direction stays natural) */}
      <div
        ref={containerRef}
        dir="ltr"
        role="slider"
        aria-label={t('شريط مقارنة العصور', 'Era comparison slider')}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(percent)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPercent((p) => Math.max(4, p - 4));
          if (e.key === 'ArrowRight') setPercent((p) => Math.min(96, p + 4));
        }}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-[16/9] md:aspect-[21/9] min-h-[220px] w-full overflow-hidden rounded border border-[#3a2f22] bg-[#15120f] select-none touch-none cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a252]"
      >
        {/* Base Layer (Right image) */}
        <SafeImage
          src={pair.rightImg}
          alt={pair.rightLabel[lang]}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Clipped Layer (Left image) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <SafeImage
            src={pair.leftImg}
            alt={pair.leftLabel[lang]}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        </div>

        {/* Contrast gradient strips for legible labels */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#0e0d0b]/85 to-transparent" />

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#e3c47a]"
          style={{ left: `${percent}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0e0d0b]/90 border border-[#e3c47a] text-[#e3c47a] flex items-center justify-center shadow-2xl">
            <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>

        {/* Unboxed Corner Captions */}
        <div className="pointer-events-none absolute bottom-3 left-4 text-xs md:text-sm text-[#f5f0e6] font-medium">
          {pair.leftLabel[lang]}
        </div>
        <div className="pointer-events-none absolute bottom-3 right-4 text-xs md:text-sm text-[#f5f0e6] font-medium">
          {pair.rightLabel[lang]}
        </div>
      </div>

      <p className="mt-2.5 text-[11px] text-[#9c8f7b]">
        {t(
          'تصوير ميداني حقيقي من Wikimedia Commons، مع بديل محلي تلقائي في حالة عدم توفر الاتصال.',
          'Real documentary photography via Wikimedia Commons, with automatic local fallback when offline.'
        )}
      </p>
    </div>
  );
};
