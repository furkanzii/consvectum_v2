import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Send, CheckCircle2, ChevronRight, AlertTriangle } from 'lucide-react';

interface RFQData {
  urunAdi: string;
  urunKodu: string;
  miktar: number;
  birim: 'ton' | 'adet' | 'm2' | 'm3' | 'kg' | 'metre';
  teknikOzellikler: string;
  teslimatYeri: string;
  teslimatSuresi: string;
  tahminiButce: { min: number; max: number; para: "TL" };
  oncelik: 'dusuk' | 'orta' | 'yuksek' | 'acil';
}

const INITIAL_DATA: RFQData = {
  urunAdi: '',
  urunKodu: '',
  miktar: 0,
  birim: 'ton',
  teknikOzellikler: '',
  teslimatYeri: '',
  teslimatSuresi: '',
  tahminiButce: { min: 0, max: 0, para: "TL" },
  oncelik: 'orta'
};

export default function RFQ() {
  const [data, setData] = useState<RFQData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleUpdateField = (field: keyof RFQData, value: any) => {
    setData({ ...data, [field]: value });
  };

  const handleUpdateBudget = (field: 'min' | 'max', value: number) => {
    setData({
      ...data,
      tahminiButce: { ...data.tahminiButce, [field]: value }
    });
  };

  const submitRFQ = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto text-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-bg-secondary border border-gold/20 p-12 rounded-sm"
        >
          <div className="flex justify-center mb-8">
            <CheckCircle2 className="w-20 h-20 text-gold" strokeWidth={1} />
          </div>
          <h2 className="section-title mb-6">RFQ Başarıyla Gönderildi</h2>
          <p className="text-text-dim text-lg mb-10 max-w-lg mx-auto leading-relaxed">
            İsteğiniz sisteme kaydedildi ve uygun tedarikçilere iletildi. 
            Tekliflerinizi portal üzerinden takip edebilirsiniz.
          </p>
          <button 
            onClick={() => {
              setIsSuccess(false);
              setData(INITIAL_DATA);
            }}
            className="btn-primary px-12"
          >
            Yeni RFQ Oluştur
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto min-h-screen"
    >
      <div className="max-w-4xl mx-auto">
        <div className="section-label">RFQ Formu</div>
        <h1 className="section-title">Teklif <em className="italic text-gold not-italic">Talebi Oluştur</em></h1>
        
        <p className="text-text-dim mb-12 max-w-2xl font-light">
          İhtiyacınız olan ürün ve teslimat detaylarını eksiksiz doldurun. 
          Talebiniz doğrulanmış tedarikçi ağımıza anında iletilecektir.
        </p>

        <form onSubmit={submitRFQ} className="space-y-12">
          <div className="bg-bg-secondary border border-white/5 p-8 rounded-sm shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl pointer-events-none group-hover:bg-gold/10 transition-all duration-700" />
            
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              {/* Product Detail */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-faint uppercase tracking-widest block">Ürün Adı *</label>
                  <input 
                    required
                    type="text"
                    value={data.urunAdi}
                    onChange={(e) => handleUpdateField('urunAdi', e.target.value)}
                    placeholder="Örn: HEA 300 Çelik Profil"
                    className="w-full bg-bg border border-white/10 rounded-sm px-4 py-3 text-text-primary focus:border-gold/50 outline-none transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-text-faint uppercase tracking-widest block">Miktar *</label>
                    <input 
                      required
                      type="number"
                      value={data.miktar || ''}
                      onChange={(e) => handleUpdateField('miktar', parseFloat(e.target.value))}
                      className="w-full bg-bg border border-white/10 rounded-sm px-4 py-3 text-text-primary focus:border-gold/50 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-text-faint uppercase tracking-widest block">Birim</label>
                    <select 
                      value={data.birim}
                      onChange={(e) => handleUpdateField('birim', e.target.value)}
                      className="w-full bg-bg border border-white/10 rounded-sm px-4 py-3 text-text-primary focus:border-gold/50 outline-none transition-all cursor-pointer appearance-none"
                    >
                      {["ton", "adet", "m2", "m3", "kg", "metre"].map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Delivery Detail */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-faint uppercase tracking-widest block">Teslimat Yeri *</label>
                  <input 
                    required
                    type="text"
                    value={data.teslimatYeri}
                    onChange={(e) => handleUpdateField('teslimatYeri', e.target.value)}
                    placeholder="Şehir / İlçe"
                    className="w-full bg-bg border border-white/10 rounded-sm px-4 py-3 text-text-primary focus:border-gold/50 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-faint uppercase tracking-widest block">Teslimat Süresi</label>
                  <input 
                    type="text"
                    value={data.teslimatSuresi}
                    onChange={(e) => handleUpdateField('teslimatSuresi', e.target.value)}
                    placeholder="Örn: 15 Gün"
                    className="w-full bg-bg border border-white/10 rounded-sm px-4 py-3 text-text-primary focus:border-gold/50 outline-none transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Budget & Priority */}
          <div className="grid md:grid-cols-2 gap-8 p-8 bg-white/[0.02] border border-white/5 rounded-sm">
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-text-faint uppercase tracking-widest block">Tahmini Bütçe Aralığı (TL)</label>
              <div className="flex items-center gap-4">
                <input 
                  type="number"
                  placeholder="Min"
                  value={data.tahminiButce.min || ''}
                  onChange={(e) => handleUpdateBudget('min', parseFloat(e.target.value))}
                  className="flex-1 bg-bg border border-white/10 rounded-sm px-4 py-3 text-text-primary focus:border-gold/50 outline-none transition-all"
                />
                <span className="text-text-faint">—</span>
                <input 
                  type="number"
                  placeholder="Max"
                  value={data.tahminiButce.max || ''}
                  onChange={(e) => handleUpdateBudget('max', parseFloat(e.target.value))}
                  className="flex-1 bg-bg border border-white/10 rounded-sm px-4 py-3 text-text-primary focus:border-gold/50 outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-text-faint uppercase tracking-widest block">Öncelik</label>
              <div className="grid grid-cols-2 sm:flex gap-2">
                {(['dusuk', 'orta', 'yuksek', 'acil'] as const).map(prio => (
                  <button
                    key={prio}
                    type="button"
                    onClick={() => handleUpdateField('oncelik', prio)}
                    className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all ${data.oncelik === prio ? 'bg-gold/20 border-gold/50 text-gold' : 'bg-transparent border-white/10 text-text-faint hover:border-white/30'}`}
                  >
                    {prio === 'acil' ? 'Acil 🔥' : prio}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-text-faint uppercase tracking-widest block">Teknik Özellikler & Notlar</label>
            <textarea 
              value={data.teknikOzellikler}
              onChange={(e) => handleUpdateField('teknikOzellikler', e.target.value)}
              placeholder="Malzeme kalitesi, toleranslar, ek sertifikasyon talepleri..."
              className="w-full bg-bg-secondary border border-white/10 rounded-sm px-4 py-4 text-text-primary focus:border-gold/50 outline-none transition-all min-h-[120px] resize-none"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-12 flex justify-center border-t border-white/5">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary px-16 py-5 min-w-[300px] flex items-center justify-center gap-4 text-sm tracking-[0.2em]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Talebiniz Gönderiliyor
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  RFQ Gönder
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
