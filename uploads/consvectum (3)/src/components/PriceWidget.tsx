import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, TrendingDown, Minus, Info, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface PriceItem {
  ad: string;
  birim: string;
  min: number;
  max: number;
  trend: 'yukselis' | 'sabit' | 'dusus';
  notlar: string;
}

const MOCK_PRICES: PriceItem[] = [
  { ad: "HEA 240 Profil", birim: "TL/ton", min: 18500, max: 19200, trend: 'yukselis', notlar: "Küresel hurda fiyatları baskısı." },
  { ad: "İnşaat Demiri Ø12", birim: "TL/ton", min: 21400, max: 22100, trend: 'sabit', notlar: "İç piyasa talebi dengeli." },
  { ad: "Galvaniz Sac 1mm", birim: "TL/ton", min: 28600, max: 29500, trend: 'dusus', notlar: "Yeni kapasite artışları fiyatları gevşetti." },
  { ad: "Bakır Boru DN15", birim: "TL/metre", min: 450, max: 520, trend: 'yukselis', notlar: "LME bakır stoklarında azalma." },
  { ad: "Alüminyum Profil", birim: "TL/kg", min: 115, max: 130, trend: 'sabit', notlar: "Enerji maliyetleri sabitlendi." }
];

export default function PriceWidget() {
  const { t, i18n } = useTranslation();
  
  const localizedData: PriceItem[] = [
    { ad: t('prices.items.p1.name'), birim: t('prices.items.p1.unit'), min: 18500, max: 19200, trend: 'yukselis', notlar: t('prices.items.p1.notes') },
    { ad: t('prices.items.p2.name'), birim: t('prices.items.p2.unit'), min: 21400, max: 22100, trend: 'sabit', notlar: t('prices.items.p2.notes') },
    { ad: t('prices.items.p3.name'), birim: t('prices.items.p3.unit'), min: 28600, max: 29500, trend: 'dusus', notlar: t('prices.items.p3.notes') },
    { ad: t('prices.items.p4.name'), birim: t('prices.items.p4.unit'), min: 450, max: 520, trend: 'yukselis', notlar: t('prices.items.p4.notes') },
    { ad: t('prices.items.p5.name'), birim: t('prices.items.p5.unit'), min: 115, max: 130, trend: 'sabit', notlar: t('prices.items.p5.notes') }
  ];

  const formatPrice = (val: number) => {
    // For English, use USD approximation or keep as is with $ sign
    const multiplier = i18n.language === 'tr' ? 1 : 0.031; // Very rough conversion for simulation
    const convertedVal = val * multiplier;
    return convertedVal.toLocaleString(i18n.language === 'tr' ? 'tr-TR' : 'en-US', {
      minimumFractionDigits: i18n.language === 'tr' ? 0 : 2,
      maximumFractionDigits: i18n.language === 'tr' ? 0 : 2
    });
  };

  return (
    <div className="py-12 bg-bg border-y border-white/5 overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <h3 className="text-gold text-[10px] font-bold uppercase tracking-[0.2em] font-mono">{t('prices.title')}</h3>
            <div className="flex items-center gap-2 text-text-faint text-[10px] font-mono uppercase tracking-widest ml-4">
              <Calendar className="w-3 h-3" />
              {t('prices.status')}
            </div>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6 cursor-grab active:cursor-grabbing no-scrollbar">
          {localizedData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[280px] bg-bg-secondary border border-white/5 p-6 rounded-sm relative group hover:border-gold/30 transition-all font-sans"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-bold text-text-faint uppercase tracking-widest">{item.ad}</span>
                <TrendIcon trend={item.trend} />
              </div>
              
              <div className="mb-4">
                <div className="text-xl font-mono text-gold tracking-tighter">
                  {i18n.language === 'tr' ? '₺' : '$'}{formatPrice(item.min)} — {i18n.language === 'tr' ? '₺' : '$'}{formatPrice(item.max)}
                </div>
                <div className="text-[10px] text-text-faint uppercase mt-1 font-mono tracking-widest">
                  / {item.birim}
                </div>
              </div>

              <p className="text-[11px] text-text-dim/80 leading-relaxed font-light line-clamp-1 group-hover:line-clamp-none transition-all">
                {item.notlar}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-2 text-[10px] text-text-faint italic justify-center">
          <Info className="w-3.5 h-3.5" />
          {t('prices.info')}
        </div>
      </div>
    </div>
  );
}

function TrendIcon({ trend }: { trend: PriceItem['trend'] }) {
  if (trend === 'yukselis') return <TrendingUp className="w-4 h-4 text-emerald-500" />;
  if (trend === 'dusus') return <TrendingDown className="w-4 h-4 text-rose-500" />;
  return <Minus className="w-4 h-4 text-gold/40" />;
}
